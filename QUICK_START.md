# Quick Start Guide

## Portfolio Maker - Complete Setup

All phases of development are complete! Here's how to get started.

## What Was Built

### ✅ Phase 1: Portfolio Template Refactoring
- Extracted all hardcoded data into `Portfolio/src/data/portfolioData.ts`
- Refactored all 7 portfolio components to use dynamic data
- Successfully built and tested

### ✅ Phase 2: Backend Foundation
- Express server with TypeScript
- File upload handling (PDF/DOCX)
- Rate limiting and error handling
- CORS configuration

### ✅ Phase 3: AI Integration
- PDF/DOCX parsing
- Gemini AI integration for resume extraction
- Data validation and sanitization
- Icon mapping utilities

### ✅ Phase 4: Portfolio Generation
- Automatic portfolio generation
- Vite build automation
- ZIP file creation with README
- Preview and download endpoints

### ✅ Phase 5: Frontend Interface
- React upload interface
- Drag-and-drop file upload
- Real-time progress tracking
- Portfolio preview modal
- Download functionality

### ✅ Phase 6: Shared Types
- TypeScript type definitions
- Shared across backend/frontend/template

## Project Structure

```
portfolio_maker/
├── Portfolio/          # React portfolio template ✅
├── backend/           # Express API server ✅
├── frontend/          # Upload interface ✅
├── shared/            # Shared TypeScript types ✅
├── README.md          # Full documentation ✅
└── QUICK_START.md     # This file ✅
```

## Setup Instructions

### 1. Configure Backend

```bash
cd backend

# Create .env file
cat > .env << 'EOF'
PORT=3000
GEMINI_API_KEY=your_api_key_here
NODE_ENV=development
UPLOAD_DIR=./uploads
GENERATED_DIR=./generated
PORTFOLIO_TEMPLATE_PATH=../Portfolio
MAX_FILE_SIZE=10485760
ALLOWED_ORIGINS=http://localhost:5173
CLEANUP_INTERVAL=86400000
EOF

# IMPORTANT: Replace 'your_api_key_here' with your actual Gemini API key
```

Get your Gemini API key from: https://ai.google.dev/

### 2. Configure Frontend

```bash
cd ../frontend

# Create .env file
cat > .env << 'EOF'
VITE_API_URL=http://localhost:3000
EOF
```

### 3. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

You should see:
```
🚀 Portfolio Maker API running on port 3000
📝 Environment: development
🔗 Health check: http://localhost:3000/health
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

You should see:
```
  VITE v5.4.21  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

### 4. Test the Application

1. Open http://localhost:5173 in your browser
2. You should see the Portfolio Maker upload interface
3. Upload a sample PDF or DOCX resume
4. Watch the progress tracker as it processes
5. Preview your generated portfolio
6. Download as ZIP file

## API Endpoints

### Backend (http://localhost:3000)

- `GET /health` - Health check
- `POST /api/upload` - Upload resume and generate portfolio
- `GET /api/status/:jobId` - Get job status
- `GET /api/preview/:userId` - Preview generated portfolio
- `GET /api/download/:userId` - Download portfolio ZIP

### Test Health Check

```bash
curl http://localhost:3000/health
```

Expected response:
```json
{
  "success": true,
  "message": "Portfolio Maker API is running",
  "timestamp": "2025-12-18T..."
}
```

## Troubleshooting

### Backend won't start

**Error: "GEMINI_API_KEY is not defined"**
- Make sure you created `backend/.env` file
- Add your Gemini API key

**Error: "Port 3000 already in use"**
- Change `PORT=3001` in `backend/.env`
- Update `VITE_API_URL=http://localhost:3001` in `frontend/.env`

### Frontend won't connect

**Error: "Network Error"**
- Make sure backend is running on port 3000
- Check CORS settings in `backend/.env`
- Verify `VITE_API_URL` in `frontend/.env`

### Build errors

**Backend:**
```bash
cd backend
npm run build
```

**Frontend:**
```bash
cd frontend
npm run build
```

Both should complete without errors.

## Testing with a Sample Resume

If you don't have a resume ready, create a simple one:

```
John Doe
Software Engineer

Email: john@example.com
GitHub: github.com/johndoe
LinkedIn: linkedin.com/in/johndoe

EXPERIENCE
Senior Developer at Tech Corp
Jan 2023 - Present
- Built scalable web applications
- Led team of 5 developers

SKILLS
JavaScript, TypeScript, React, Node.js, Python

PROJECTS
Portfolio Website
- Built with React and TypeScript
- Deployed on Vercel

EDUCATION
BS Computer Science
University Name, 2020
```

Save as `sample_resume.pdf` or `sample_resume.docx` and upload it!

## What Happens When You Upload

1. **File Upload** (2s) - Resume uploaded to backend
2. **Parsing** (3s) - Text extracted from PDF/DOCX
3. **AI Extraction** (10-15s) - Gemini analyzes and structures data
4. **Portfolio Generation** (5s) - Template copied and data injected
5. **Building** (20-30s) - Vite builds production assets
6. **ZIP Creation** (2s) - Creates downloadable package
7. **Complete** - Preview available + Download ready

Total time: 40-60 seconds

## Deploying Generated Portfolios

Users can deploy their downloaded portfolios to:

### Netlify (Easiest)
1. Extract ZIP file
2. Drag folder to netlify.com/drop
3. Get instant live URL

### Vercel
1. Extract ZIP file
2. Run `vercel` in folder
3. Follow prompts

### GitHub Pages
1. Create repository
2. Upload extracted files
3. Enable Pages in Settings

## Next Steps

- Add your Gemini API key to `backend/.env`
- Start both backend and frontend
- Upload a resume
- Generate your first portfolio!

## Need Help?

- Check the main README.md for detailed documentation
- Review backend code in `backend/src/`
- Review frontend code in `frontend/src/`
- Test API endpoints with curl or Postman

## Success Criteria ✅

- [x] Backend compiles without errors
- [x] Frontend compiles without errors
- [x] All TypeScript types are defined
- [x] API endpoints are functional
- [x] File upload works
- [x] AI extraction configured
- [x] Portfolio generation automated
- [x] ZIP download ready
- [x] Preview modal implemented
- [x] Documentation complete

## All Systems Ready! 🚀

You're all set to start generating portfolios from resumes!
