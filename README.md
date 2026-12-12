# AI Webpage Summarizer

Full-stack web application that accepts a webpage URL, scrapes readable text using LangChain (`CheerioWebBaseLoader`), chunks long content, and generates a summary using the Google GenAI SDK (`@google/genai`).

## Preview

![AI Webpage Summarizer Screenshot](./assets/screenshot.png)

## Tech Stack

- Frontend: React (Vite), Axios, Tailwind CSS
- Backend: Node.js, Express (ES Modules), `@langchain/community`, `cheerio`, `@google/genai`

## Notes & Challenges

- Processing time: Summarizing can take some time—especially on longer pages or on free-tier hosting where the server may need to wake up on the first request.
- Chunks: To summarize entire pages rather than cutting text short, the backend splits scraped content into chunks, summarizes each part, and combines them into one response. While this covers full pages, each extra chunk adds another model call and increases wait time.
- Daily limit: Because a single long webpage can trigger multiple requests (one per chunk plus the final combine call), free-tier daily request limits can get used up quickly during testing and demos.

## Local Setup

### 1. Backend

cd backend
npm install --legacy-peer-deps

Create `backend/.env`:

PORT=3000
FRONTEND_URL=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key_here

Start the backend server:

node server.js

### 2. Frontend

cd frontend
npm install --legacy-peer-deps

Create `frontend/.env`:

VITE_BACKEND_URL=http://localhost:3000

Start the Vite dev server:

npm run dev
