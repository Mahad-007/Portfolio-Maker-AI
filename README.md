# Portfolio Maker

Transform your resume into a stunning portfolio website using AI.

## Overview

Portfolio Maker is a full-stack application that automatically generates beautiful portfolio websites from PDF or DOCX resumes. It uses Google's Gemini AI to extract structured data from resumes and creates a personalized, production-ready portfolio website.

### Features

- **AI-Powered Resume Parsing**: Gemini AI extracts and structures data from your resume
- **Beautiful Templates**: Professional, animated portfolio template built with React
- **Instant Preview**: See your portfolio in real-time before downloading
- **One-Click Download**: Get your portfolio as a ready-to-deploy ZIP file
- **Fully Customizable**: Modern design with smooth animations and responsive layout

## Project Structure

```
portfolio_maker/
├── Portfolio/          # React portfolio template (refactored with dynamic data)
├── backend/           # Node.js/Express API server
├── frontend/          # React upload interface
├── shared/            # Shared TypeScript types
└── README.md          # This file
```

## Technology Stack

### Backend
- **Node.js** + **Express** + **TypeScript**
- **Multer** - File upload handling
- **pdf-parse** - PDF parsing
- **mammoth** - DOCX parsing
- **Google Gemini AI** - Resume data extraction
- **archiver** - ZIP file creation
- **Vite** - Portfolio building

### Frontend
- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **react-dropzone** - File upload UI
- **axios** - API client

### Portfolio Template
- **React 18** + **TypeScript**
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **Lucide React** - UI icons
- **React Icons** - Technology logos

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager
- Google Gemini API key ([Get one here](https://ai.google.dev/))

### Installation

#### 1. Clone the repository

```bash
cd /home/mahad/PROJECTS/PersonalProjects/portfolio_maker
```

#### 2. Set up Backend

```bash
cd backend
npm install
```

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env` and add your Gemini API key:

```env
PORT=3000
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
UPLOAD_DIR=./uploads
GENERATED_DIR=./generated
PORTFOLIO_TEMPLATE_PATH=../Portfolio
MAX_FILE_SIZE=10485760
ALLOWED_ORIGINS=http://localhost:5173
CLEANUP_INTERVAL=86400000
```

#### 3. Set up Frontend

```bash
cd ../frontend
npm install
```

Create `.env` file:

```bash
cp .env.example .env
```

Edit `.env`:

```env
VITE_API_URL=http://localhost:3000
```

#### 4. Portfolio Template

The Portfolio template should already have its dependencies installed. If not:

```bash
cd ../Portfolio
npm install
```

### Running the Application

#### Start Backend Server

```bash
cd backend
npm run dev
```

Backend will start on http://localhost:3000

#### Start Frontend Interface

```bash
cd frontend
npm run dev
```

Frontend will start on http://localhost:5173

### Usage

1. Open http://localhost:5173 in your browser
2. Upload your resume (PDF or DOCX, max 10MB)
3. Wait for AI processing (30-60 seconds)
4. Preview your generated portfolio
5. Download as ZIP file
6. Deploy to Netlify, Vercel, or any static hosting service

## API Endpoints

### POST /api/upload
Upload resume and generate portfolio

**Request:**
- Method: `POST`
- Content-Type: `multipart/form-data`
- Body: `resume` (file field)

**Response:**
```json
{
  "success": true,
  "data": {
    "jobId": "job-1234567890-abc123",
    "userId": "user-1234567890-def456",
    "message": "Portfolio generated successfully!",
    "previewUrl": "/api/preview/user-1234567890-def456",
    "downloadUrl": "/api/download/user-1234567890-def456",
    "portfolioData": { ... },
    "summary": {
      "name": "John Doe",
      "title": "Software Engineer",
      "experienceCount": 3,
      "projectsCount": 5,
      "skillsCount": 15,
      "certificatesCount": 2
    }
  }
}
```

### GET /api/status/:jobId
Get generation status for a job

**Response:**
```json
{
  "success": true,
  "data": {
    "jobId": "job-1234567890-abc123",
    "status": "completed",
    "progress": 100,
    "message": "Processing complete"
  }
}
```

### GET /api/preview/:userId
View generated portfolio in browser

Returns HTML content

### GET /api/download/:userId
Download portfolio as ZIP file

Returns ZIP file with:
- `index.html` - Main HTML file
- `assets/` - CSS, JavaScript, and images
- `README.md` - Deployment instructions

## Data Flow

```
1. User uploads resume (PDF/DOCX)
   ↓
2. Backend parses file to extract text
   ↓
3. Gemini AI extracts structured data
   ↓
4. Data validation and sanitization
   ↓
5. Copy portfolio template to user directory
   ↓
6. Inject user data into portfolioData.ts
   ↓
7. Run npm install (if needed)
   ↓
8. Build portfolio with Vite
   ↓
9. Create ZIP file
   ↓
10. Serve preview + provide download link
```

## Error Handling

The application handles various error scenarios:

- **UPLOAD_FAILED**: Invalid file or upload error
- **PARSE_ERROR**: Failed to extract text from file
- **GEMINI_API_ERROR**: AI extraction failed
- **BUILD_FAILED**: Vite build process failed
- **INVALID_DATA**: Data validation failed
- **PORTFOLIO_NOT_FOUND**: Portfolio doesn't exist
- **ZIP_NOT_FOUND**: ZIP file doesn't exist
- **RATE_LIMIT_EXCEEDED**: Too many uploads

## Security Features

- File type validation (PDF and DOCX only)
- File size limit (10MB max)
- Rate limiting (5 uploads per hour per IP)
- Input sanitization (XSS prevention)
- CORS protection
- No data persistence (privacy-focused)
- Automatic file cleanup after 24 hours

## Deployment

### Backend (Railway/Render)

1. Push code to GitHub
2. Connect repository to Railway/Render
3. Set environment variables:
   - `GEMINI_API_KEY`
   - `NODE_ENV=production`
   - `PORT=3000`
   - Other variables from `.env.example`
4. Deploy

### Frontend (Vercel/Netlify)

1. Push code to GitHub
2. Connect repository to Vercel/Netlify
3. Set build settings:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Set environment variable:
   - `VITE_API_URL=your_backend_url`
5. Deploy

### Generated Portfolios

Users can deploy their generated portfolios to:
- **Netlify**: Drag and drop the extracted ZIP
- **Vercel**: Import the extracted folder
- **GitHub Pages**: Push to repository and enable Pages
- **Surge**: Run `surge` in extracted folder

## Development

### Backend Development

```bash
cd backend
npm run dev  # Start with nodemon (auto-reload)
```

### Frontend Development

```bash
cd frontend
npm run dev  # Start Vite dev server
```

### Portfolio Template Development

```bash
cd Portfolio
npm run dev  # Preview template
npm run build  # Build for production
```

## Project Timeline

- **Phase 1**: Portfolio template refactoring ✅
- **Phase 2**: Backend foundation ✅
- **Phase 3**: Gemini integration & resume parsing ✅
- **Phase 4**: Portfolio generation system ✅
- **Phase 5**: Frontend upload interface ✅
- **Phase 6**: Shared types module ✅

## Contributing

This is a personal project, but suggestions and feedback are welcome.

## License

MIT License

## Author

Created with Claude Code

## Acknowledgments

- Google Gemini AI for resume parsing
- React and Vite for modern web development
- Tailwind CSS for beautiful styling
- Framer Motion for smooth animations
