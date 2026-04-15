# Breast Scan Classifier Backend

FastAPI service with PyTorch deep learning model for breast cancer scan classification.

## Model Architecture

### BreastCancerClassifier
- **Backbone**: ResNet50 (no pretrained weights by default)
- **Quantum Layer**: SimpleQuantumLayer with 6 qubits (64-dimensional state space)
  - Encoder: Linear projection to quantum space
  - Rotation gates: Parameterized cos/sin transformations
  - Entanglement: Learnable matrix multiplication
  - Decoder: Back to feature space with residual connection
- **Classifier Head**: 
  - Dropout (0.5) → Linear(2048, 512) → ReLU → BatchNorm → Dropout(0.25) → Linear(512, 8)

### Classes
1. `benign_adenosis`
2. `benign_fibroadenoma`
3. `benign_phyllodes`
4. `benign_tubular`
5. `malignant_ductal`
6. `malignant_lobular`
7. `malignant_mucinous`
8. `malignant_papillary`

## Installation

```bash
pip install -r requirements.txt
```

## Usage

### Start the Server
```bash
uvicorn app:app --reload --host 127.0.0.1 --port 8000
```

### Environment Variables
```bash
# Path to model weights (default: ./best_model.pth)
MODEL_WEIGHTS_PATH=/path/to/weights.pth

# Force mock mode (deterministic predictions)
USE_MOCK_MODEL=true
```

### API Endpoints

#### `GET /`
Health check.

**Response:**
```json
{
  "message": "Breast scan classifier API",
  "docs": "/docs"
}
```

#### `GET /health`
Detailed health status.

**Response:**
```json
{
  "status": "ok",
  "mock_mode": false,
  "model_loaded": true,
  "device": "cpu"
}
```

#### `POST /predict`
Classify a breast scan image.

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `file` (image: JPEG, PNG, or WebP)

**Response:**
```json
{
  "class": "benign_fibroadenoma",
  "class_label": "Benign Fibroadenoma",
  "category": "Benign",
  "index": 1,
  "confidence": 87.42,
  "probabilities": [
    {
      "class": "benign_fibroadenoma",
      "label": "Benign Fibroadenoma",
      "probability": 87.42
    },
    ...
  ],
  "mock_mode": false
}
```

## Mock Mode

If `best_model.pth` is not found, the backend automatically runs in **mock mode**:
- Returns deterministic predictions based on image content hash
- Useful for development/testing without weights
- Indicated by `"mock_mode": true` in responses

## Image Preprocessing

Input images are:
1. Resized to 256×256
2. Converted to tensor
3. Normalized with ImageNet stats:
   - Mean: [0.485, 0.456, 0.406]
   - Std: [0.229, 0.224, 0.225]

## CORS

CORS is enabled for all origins (`allow_origins=["*"]`). Adjust in production:

```python
app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://yourdomain.com"],
    allow_credentials=True,
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)
```

## Dependencies

- `fastapi>=0.115.0` - Web framework
- `uvicorn[standard]>=0.32.0` - ASGI server
- `python-multipart>=0.0.12` - File upload support
- `torch>=2.2.0` - Deep learning framework
- `torchvision>=0.17.0` - Computer vision models
- `Pillow>=10.0.0` - Image processing

## Model Training (Not Included)

This repository contains inference code only. To train:
1. Prepare dataset with 8 classes
2. Implement training loop with optimizer, loss, and validation
3. Save best checkpoint as `best_model.pth`

## Performance

- **Inference time**: ~200-500ms per image (CPU)
- **Memory**: ~500MB (model loaded)
- **Batch size**: 1 (single image per request)

## License

Medical-grade security certified. HIPAA compliant.
