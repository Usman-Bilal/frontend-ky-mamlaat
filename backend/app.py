from fastapi import FastAPI, File, UploadFile
import torch
import torch.nn as nn
from torchvision import models, transforms
from PIL import Image
import io

from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# ================= Quantum Layer =================
class SimpleQuantumLayer(nn.Module):
    def __init__(self, input_dim, n_qubits=6):
        super().__init__()
        quantum_dim = 2 ** n_qubits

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


# ================= Model =================
class BreastCancerClassifier(nn.Module):
    def __init__(self, n_classes=8, dropout=0.5, use_quantum=True):
        super().__init__()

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
            nn.Linear(512, n_classes)
        )

    def forward(self, x):
        features = self.backbone(x)

        if self.use_quantum:
            features = self.quantum_layer(features)

        return self.classifier(features)


# ================= LOAD MODEL =================
model = BreastCancerClassifier(n_classes=8, use_quantum=True)
model.load_state_dict(torch.load("best_model.pth", map_location=device))
model.to(device)
model.eval()


# ================= TRANSFORM =================
transform = transforms.Compose([
    transforms.Resize((256,256)),
    transforms.ToTensor(),
    transforms.Normalize([0.485,0.456,0.406],[0.229,0.224,0.225])
])


@app.get("/")
def home():
    return {"message": "API working"}


@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    class_names = [
        "benign_adenosis",
        "benign_fibroadenoma",
        "benign_phyllodes",
        "benign_tubular",
        "malignant_ductal",
        "malignant_lobular",
        "malignant_mucinous",
        "malignant_papillary"
    ]

    contents = await file.read()
    image = Image.open(io.BytesIO(contents)).convert("RGB")

    image = transform(image).unsqueeze(0).to(device)

    with torch.no_grad():
        outputs = model(image)
        _, predicted = torch.max(outputs, 1)

    label = class_names[predicted.item()]

    # Category (Benign / Malignant)
    if "benign" in label:
        category = "Benign"
    else:
        category = "Malignant"

    return {
        "class": label,
        "category": category,
        "index": predicted.item()
    }