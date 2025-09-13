🩺 Medical Document Timeline Extractor (Node.js + Express + LangGraph)
📖 Overview

This project is a full-stack application that extracts important events (diagnoses, prescriptions, lab results, etc.) from a medical document and displays them as a chronological timeline.

It demonstrates how to:

Combine a no-code front-end (Bubble) with a custom back-end API (Node.js + Express).

Use LangGraph + LLMs (OpenAI) to process raw medical text and structure it into clean JSON.

Show how startups can rapidly prototype AI-powered solutions by mixing no-code tools with custom logic.

📝 Problem Description

Users can paste or upload a medical document (e.g., prescription, lab report, discharge summary).

The system extracts key information:

📅 Dates

🏥 Diagnoses

💊 Prescriptions / Treatments

🧪 Procedures / Tests

The extracted data is displayed as a timeline for better readability.

Example:
Input → "On 15th Jan 2023, the patient was diagnosed with Diabetes. On 20th Feb 2023, Insulin was prescribed."

Output JSON →

[
  { "date": "2023-01-15", "event": "Diagnosis", "details": "Diabetes" },
  { "date": "2023-02-20", "event": "Prescription", "details": "Insulin" }
]

🎨 Front-End (Bubble)
🔹 UI Layout

Large text input area → for entering medical document text.

Submit button → sends text to backend API.

Loading indicator → shows while processing.

Timeline display → visualizes structured results.

🔹 Workflow

User pastes medical document.

On Submit:

Bubble workflow sends input text → backend API (/api/extract).

API processes with LangGraph + LLM.

Response (JSON timeline) → displayed dynamically.

🔹 Timeline Visualization

Use Bubble’s RepeatingGroup or a Timeline plugin.

Each row shows:

Date

Event Type (Diagnosis, Prescription, etc.)

Details

⚙️ Back-End (Node.js + Express)
🔹 API Endpoint

POST /api/extract

Input: { "document": "medical text here..." }

Output: JSON array of medical events

🔹 LangGraph + LLM Flow

Input medical document text

LLM extracts dates, diagnoses, prescriptions, procedures

Structure output into JSON

Return JSON response to front-end

🔹 Example Response
[
  { "date": "2022-05-10", "event": "Lab Test", "details": "Blood test - Normal" },
  { "date": "2022-06-15", "event": "Diagnosis", "details": "Hypertension" },
  { "date": "2022-06-16", "event": "Prescription", "details": "Blood pressure medication" }
]

🗄️ Data Handling

Uses in-memory storage (JavaScript object/array) to keep processed timelines for the session.

No database required.

▶️ Running the Project
1. Clone Repo
git clone https://github.com/your-username/medical-timeline-app.git
cd medical-timeline-app

2. Install Dependencies
npm install

3. Add API Key

Create a .env file in root:

OPENAI_API_KEY=your_api_key_here

4. Run Server
node server.js


Server will start at:

http://localhost:5000

🧠 LLM Prompt Example
You are an AI assistant.  
Task: Extract medical events from the given document and return them as a JSON array.  
Each object must have:  
- "date" (YYYY-MM-DD)  
- "event" (Diagnosis, Prescription, Procedure, Lab Test, Treatment Started)  
- "details" (short description).  
Return ONLY valid JSON.  

✅ Evaluation Criteria

Clarity & Structure → README is clear and professional.

Back-End Functionality → Express API works correctly.

Code Quality → Clean, modular, well-documented.

Problem-Solving → Handles malformed input and inconsistent LLM responses.

Integration Mindset → Bubble front-end correctly integrates with custom API.

📌 Next Steps

Add real file upload support (PDF, DOCX parsing).

Deploy backend to Heroku/Render/Vercel.

Add authentication for user data security.

Improve timeline visualization with charts or interactive UI.

✨ This project shows how a startup can quickly build an AI-powered healthcare app using no-code + custom backend integration.
