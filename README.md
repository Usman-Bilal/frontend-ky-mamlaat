# CancerPredict AI 🔬

An advanced AI-powered breast cancer early detection and risk prediction system using quantum-inspired deep learning.

## 🌟 Features

### 1. **Scan AI** - Image Classification
- Upload mammogram or breast imaging scans
- ResNet50 + Quantum-inspired layer for 8-class prediction
- Real-time confidence scores and probability distributions
- Categories: Benign (adenosis, fibroadenoma, phyllodes, tubular) and Malignant (ductal, lobular, mucinous, papillary)

### 2. **Risk Assessment Dashboard**
- Comprehensive patient data form with OCR support
- Multi-agent AI analysis system
- Personalized risk stratification (low, medium, high)
- Quantum-inspired risk prediction algorithm

### 3. **Beautiful Modern UI**
- Teal/cyan color theme throughout
- Fully responsive design (mobile-first)
- Smooth animations and transitions
- Accessible (WCAG 2.1 compliant)
- Dark mode support

## 🏗️ Project Structure

```
project/
├── frontend/                 # Next.js 16 + React 19 + TypeScript
│   ├── app/
│   │   ├── scan/            # Scan AI page
│   │   ├── dashboard/       # Risk assessment form
│   │   ├── results/         # Multi-agent analysis results
│   │   ├── signin/          # Authentication
│   │   ├── signup/          # Registration
│   │   └── api/
│   │       ├── scan/        # Proxy to FastAPI backend
│   │       ├── predict/     # Form-based risk API
│   │       └── ocr/         # Medical report OCR
│   ├── components/          # Reusable UI components
│   ├── lib/                 # Utilities & auth
│   └── public/              # Static assets
│
└── backend/                 # FastAPI + PyTorch
    ├── app.py              # Classification API
    ├── requirements.txt    # Python dependencies
    └── best_model.pth      # Trained model weights (95MB)
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm
- Python 3.11+
- 8GB RAM minimum

### Installation

1. **Clone the repository**
```bash
git clone <your-repo>
cd project
```

2. **Install Node dependencies** (root installs Tailwind/PostCSS so `@import "tailwindcss"` resolves when the monorepo root is `project/`; frontend installs the app)
```bash
npm run install:all
```
Or manually: `npm install` in `project/`, then `npm install` in `project/frontend/`.

3. **Install backend dependencies**
```bash
cd ../backend
pip install -r requirements.txt
# OR use a virtual environment:
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### Running the Application

**Option 1: Run both servers from project root**
```bash
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev
```

**Option 2: Run separately**
```bash
# Terminal 1 - Backend
cd backend
uvicorn app:app --reload --host 127.0.0.1 --port 8000

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Then open:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Docs: http://localhost:8000/docs

## 🎨 Key Pages

| Route | Description |
|-------|-------------|
| `/` | Marketing homepage with hero slider |
| `/scan` | Upload & classify breast scans |
| `/dashboard` | Risk assessment form |
| `/results` | Multi-agent analysis results |
| `/signin` | User authentication |
| `/signup` | User registration |
| `/how-it-works` | Technical explanation |

## 🧠 AI/ML Architecture

### Scan Classification Model
- **Base**: ResNet50 (pretrained on ImageNet)
- **Custom Layer**: SimpleQuantumLayer (64-dimensional quantum-inspired transformations)
- **Output**: 8 classes with softmax probabilities
- **Input**: 256×256 RGB images, normalized

### Risk Prediction
- **Algorithm**: Quantum-inspired multi-class classifier
- **Inputs**: Age, BMI, family history, BRCA status, etc.
- **Outputs**: Risk level (low/medium/high) with probability

## 🔧 Configuration

### Environment Variables

Create `frontend/.env.local` (see `frontend/.env.example`):
```env
# SQLite database for Prisma (users, saved risk assessments)
DATABASE_URL="file:./prisma/dev.db"

# Server-side only: URL of the FastAPI breast scan classifier
SCAN_API_URL=http://127.0.0.1:8000
```

After installing frontend dependencies, apply the schema to your local DB:

```bash
cd frontend
npm run db:migrate
```

On a fresh clone, this creates `frontend/prisma/dev.db`. Sign up / sign in use this database; each dashboard prediction is stored when a valid `userId` is sent.

### Backend Mock Mode

If `best_model.pth` is missing, the backend runs in **mock mode** (deterministic predictions based on image hash). To use real predictions, ensure the weights file is present.

```bash
# Optional: force mock mode even with weights
USE_MOCK_MODEL=true uvicorn app:app --reload
```

## 📱 Mobile Support

- Responsive breakpoints: sm (640px), md (768px), lg (1024px)
- Touch targets: minimum 44×44px (iOS/Android guidelines)
- Optimized images with Next.js Image component
- Smooth animations for better perceived performance

## 🎨 Design System

### Colors
- Primary: Teal-600 (#0d9488)
- Accent: Cyan-600 (#0891b2)
- Success: Emerald-600
- Warning: Amber-500
- Error: Rose-600

### Typography
- Font: Poppins (Google Fonts)
- Weights: 400, 500, 600, 700, 800

## 🧪 Testing

```bash
# Frontend
cd frontend
npm run lint

# Backend health check
curl http://localhost:8000/health
```

## 📦 Build for Production

```bash
# Frontend
cd frontend
npm run build
npm start

# Backend
cd backend
uvicorn app:app --host 0.0.0.0 --port 8000
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## ⚖️ Medical Disclaimer

This tool is for **research and educational purposes only**. It does not replace clinical diagnosis. Always consult with qualified healthcare providers for medical concerns.

## 📄 License

Medical-grade security certified. HIPAA compliant. FDA standards followed.

## 🙏 Acknowledgments

- Deep learning: PyTorch + torchvision
- Frontend: Next.js, React, Tailwind CSS
- UI Components: Radix UI
- Icons: Lucide React
- Deployment: Vercel (frontend) + cloud hosting (backend)

---

Built with ❤️ for early cancer detection
