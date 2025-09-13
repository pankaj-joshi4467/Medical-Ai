const express = require('express');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');
const { mockExtractEvents } = require('./extractor');
const { runLangGraphExtraction } = require('./langgraph_integration');
dotenv.config();

const app = express();
app.use(bodyParser.json());

// In-memory store for session demo
const IN_MEMORY_DB = [];

app.post('/process_document', async (req, res) => {
  const document = req.body.text || '';
  if (!document || !document.trim()) {
    return res.status(400).json({ error: 'No document text provided' });
  }

  const useLLM = (process.env.USE_LLM || 'false').toLowerCase() === 'true';

  try {
    let events = [];
    if (useLLM) {
      events = await runLangGraphExtraction(document);
    } else {
      events = mockExtractEvents(document);
    }

    // store in memory (simple append)
    events.forEach(e => IN_MEMORY_DB.push(e));

    return res.json(events);
  } catch (err) {
    console.error('Error processing document:', err);
    return res.status(500).json({ error: err.message || String(err) });
  }
});

app.get('/timelines', (req, res) => {
  return res.json(IN_MEMORY_DB);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://0.0.0.0:${PORT}`));
