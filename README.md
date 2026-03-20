# FactoryIQ Excellence Portal

FactoryIQ is a high-precision manufacturing oversight terminal designed for global production coordination. It features real-time telemetry, AI-powered anomaly detection, and structural visibility across multi-site nodes.

## 🚀 Getting Started

### 1. Local Development
```bash
npm install
npm run dev
```
The application will be available at `http://localhost:9002`.

### 2. Add to GitHub
To push this project to your GitHub account:

1. Create a new, empty repository on [GitHub](https://github.com/new).
2. Run the following commands in your terminal:

```bash
# Initialize git repository
git init

# Add all files to staging
git add .

# Create initial commit
git commit -m "Initial commit: FactoryIQ Portal Setup"

# Link to your GitHub repository
# Replace <URL> with your actual repo link (e.g., https://github.com/username/factory-iq.git)
git remote add origin <URL>

# Rename branch to main and push
git branch -M main
git push -u origin main
```

## 🛠 Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS & Shadcn/UI
- **Icons**: Lucide React
- **Charts**: Recharts & Shadcn Charts
- **AI**: Genkit with Gemini 2.5 Flash
- **Database**: Firebase Firestore

## 📂 Project Structure
- `src/app`: Application routes and main portal logic.
- `src/components`: UI components (Dashboard, Analytics, UI primitives).
- `src/ai`: Genkit flows for anomaly detection and risk analysis.
- `src/lib`: Mock data generators and utility functions.

---
© 2024 NEXGILE FACTORYIQ v5.4.2-PRECISION
