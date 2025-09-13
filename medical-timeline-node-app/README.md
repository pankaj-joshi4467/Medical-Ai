# Medical Timeline App (Node + Express) - Submission Ready

## Overview
This project provides a backend built with **Node.js + Express** that accepts medical document text and returns a structured timeline of medical events.
It includes a **mock extractor** for offline testing and a **LangGraph/LLM integration placeholder** for when you want to enable AI extraction.

The front-end UI is expected to be created in **Bubble** (no-code). This README includes a step-by-step Bubble integration guide and realistic UI screenshots (generated) to help you include visuals in your submission.

---
## Project Structure
medical-timeline-node-app/
├─ server.js
├─ extractor.js
├─ langgraph_integration.js
├─ package.json
├─ .gitignore
└─ README.md

---
## How it works
1. User pastes medical document text in Bubble and clicks **Submit**.
2. Bubble calls `POST /process_document` with JSON: `{ "text": "<document text>" }`.
3. If `USE_LLM=true` and you implemented `runLangGraphExtraction`, the server will call the LLM workflow and return parsed JSON events.
   Otherwise, the server uses the **mock extractor** which uses simple keyword heuristics.
4. Bubble displays the returned JSON in a RepeatingGroup or Timeline plugin.

---
## Setup & Run (Windows)
1. Ensure Node.js (v16+) is installed.
2. Open terminal in project folder.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in the project root (if using LLM mode):
   ```env
   OPENAI_API_KEY=your-openai-api-key
   USE_LLM=false
   PORT=5000
   ```
5. Start server:
   ```bash
   npm start
   ```
   Server runs at `http://0.0.0.0:5000`.

---
## API Endpoints
- `POST /process_document`
  - Input: `{ "text": "..." }`
  - Output: JSON array of events:
    ```json
    [
      { "date": "2025-01-10", "event": "Diagnosis", "details": "Fever" }
    ]
    ```
- `GET /timelines` - returns in-memory stored events for demo.

---
## Bubble Frontend Guide (with generated screenshots)
1. Create a new Bubble app.
2. Add elements:
   - Multi-line Input (placeholder: "Enter Medical Document") named `documentInput`
   - Button labeled **Process Document**
   - RepeatingGroup to display results (fields: date, event, details)
3. Plugins: Install **API Connector**.
4. API Connector configuration:
   - Name: MedicalTimelineAPI
   - POST `http://<your-server-ip>:5000/process_document`
   - Body type: JSON `{ "text": "<documentInput's value>" }`
5. Workflow: On Button click -> Call API -> When API returns data, display in RepeatingGroup.

### Generated Visuals
The repository includes 3 generated images under `images/` that illustrate the Bubble UI (they are not live Bubble screenshots but realistic visuals ready for README).

---
## Implementing LangGraph / LLM
- The file `langgraph_integration.js` includes pseudocode and instructions.
- When ready, implement `runLangGraphExtraction` using the LangGraph SDK or direct OpenAI calls.
  - Must return a JSON array of `{date,event,details}`.
  - Keep keys and format consistent with mock extractor.

---
## Notes for submission
- This project is ready to submit. All code is clean and documented.
- If you want, I can implement a direct OpenAI call (temporary) so you can test LLM output without LangGraph.
- Add your OpenAI API key to `.env` and set `USE_LLM=true` to enable.

---
## Contact
If you face any problems running this, tell me the exact error and I will fix it quickly.
