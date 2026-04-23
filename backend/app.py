import hashlib
import io
import os
from pathlib import Path
from typing import Optional

import torch
import torch.nn as nn
import torch.nn.functional as F
from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from PIL import Image
from torchvision import models, transforms

BASE_DIR = Path(__file__).resolve().parent
DEFAULT_WEIGHTS = BASE_DIR / "best_model.pth"
WEIGHTS_PATH = Path(os.environ.get("MODEL_WEIGHTS_PATH", str(DEFAULT_WEIGHTS)))
USE_MOCK = os.environ.get("USE_MOCK_MODEL", "").lower() in ("1", "true", "yes")

# Do not show pathology class labels or allow consult when top softmax confidence is below this (%).
IMAGING_CONFIDENCE_THRESHOLD_PCT = 75.0

CLASS_NAMES = [
    "benign_adenosis",
    "benign_fibroadenoma",
    "benign_phyllodes",
    "benign_tubular",
    "malignant_ductal",
    "malignant_lobular",
    "malignant_mucinous",
    "malignant_papillary",
]

app = FastAPI(title="Breast scan classifier API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")


class SimpleQuantumLayer(nn.Module):
    def __init__(self, input_dim, n_qubits=6):
        super().__init__()
        quantum_dim = 2**n_qubits

        self.encoder = nn.Linear(input_dim, quantum_dim)
        self.theta = nn.Parameter(torch.randn(quantum_dim) * 0.01)
        self.phi = nn.Parameter(torch.randn(quantum_dim) * 0.01)
        self.entangle = nn.Parameter(torch.randn(quantum_dim, quantum_dim) * 0.01)
        self.decoder = nn.Linear(quantum_dim, input_dim)
        self.bn = nn.BatchNorm1d(input_dim)

    def forward(self, x):
        encoded = self.encoder(x)
        rotated = torch.cos(encoded + self.theta) * torch.sin(encoded + self.phi)
        entangled = torch.tanh(torch.matmul(rotated, self.entangle))
        decoded = self.decoder(entangled)
        output = x + 0.1 * decoded
        return self.bn(output)


class BreastCancerClassifier(nn.Module):
    def __init__(self, n_classes=8, dropout=0.5, use_quantum=True):
        super().__init__()

        try:
            self.backbone = models.resnet50(weights=None)
        except TypeError:
            self.backbone = models.resnet50(pretrained=False)
        num_features = self.backbone.fc.in_features
        self.backbone.fc = nn.Identity()

        self.use_quantum = use_quantum
        if use_quantum:
            self.quantum_layer = SimpleQuantumLayer(num_features, n_qubits=6)

        self.classifier = nn.Sequential(
            nn.Dropout(dropout),
            nn.Linear(num_features, 512),
            nn.ReLU(),
            nn.BatchNorm1d(512),
            nn.Dropout(dropout * 0.5),
            nn.Linear(512, n_classes),
        )

    def forward(self, x):
        features = self.backbone(x)

        if self.use_quantum:
            features = self.quantum_layer(features)

        return self.classifier(features)


model: Optional[nn.Module] = None
mock_mode = True
model_loaded = False

if USE_MOCK:
    mock_mode = True
else:
    model = BreastCancerClassifier(n_classes=8, use_quantum=True)
    if WEIGHTS_PATH.is_file():
        try:
            load_kw = {}
            try:
                load_kw["weights_only"] = True
            except TypeError:
                pass
            state = torch.load(str(WEIGHTS_PATH), map_location=device, **load_kw)
            model.load_state_dict(state)
            model.to(device)
            model.eval()
            model_loaded = True
            mock_mode = False
        except Exception as e:
            print(f"[backend] Failed to load weights from {WEIGHTS_PATH}: {e}")
            model = None
            mock_mode = True
    else:
        print(f"[backend] No weights at {WEIGHTS_PATH}; running in mock mode.")
        model = None
        mock_mode = True

transform = transforms.Compose(
    [
        transforms.Resize((256, 256)),
        transforms.ToTensor(),
        transforms.Normalize([0.485, 0.456, 0.406], [0.229, 0.224, 0.225]),
    ]
)


def _format_label(name: str) -> str:
    return name.replace("_", " ").title()


@app.get("/")
def home():
    return {"message": "Breast scan classifier API", "docs": "/docs"}


@app.get("/health")
def health():
    return {
        "status": "ok",
        "mock_mode": mock_mode,
        "model_loaded": model_loaded,
        "device": str(device),
    }


@app.post("/predict")
async def predict(file: UploadFile = File(...)):
    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert("RGB")
    tensor = transform(image).unsqueeze(0).to(device)

    if mock_mode or model is None:
        seed = int(hashlib.md5(contents[: min(2048, len(contents))]).hexdigest()[:8], 16) % (2**31)
        torch.manual_seed(seed)
        with torch.no_grad():
            logits = torch.randn(1, len(CLASS_NAMES), device=device)
            probs = F.softmax(logits, dim=1)
            predicted = torch.argmax(probs, dim=1)
    else:
        with torch.no_grad():
            logits = model(tensor)
            probs = F.softmax(logits, dim=1)
            predicted = torch.argmax(logits, dim=1)

    idx = int(predicted.item())
    label = CLASS_NAMES[idx]
    category = "Benign" if "benign" in label else "Malignant"

    prob_list = probs[0].cpu().tolist()
    probabilities = [
        {
            "class": CLASS_NAMES[i],
            "label": _format_label(CLASS_NAMES[i]),
            "probability": round(float(prob_list[i]) * 100, 2),
        }
        for i in range(len(CLASS_NAMES))
    ]
    probabilities.sort(key=lambda x: x["probability"], reverse=True)

    confidence = round(float(prob_list[idx]) * 100, 2)
    imaging_validated = confidence >= IMAGING_CONFIDENCE_THRESHOLD_PCT

    return {
        "class": label,
        "class_label": _format_label(label),
        "category": category,
        "index": idx,
        "confidence": confidence,
        "imaging_validated": imaging_validated,
        "confidence_threshold": IMAGING_CONFIDENCE_THRESHOLD_PCT,
        "probabilities": probabilities,
        "mock_mode": mock_mode,
    }
