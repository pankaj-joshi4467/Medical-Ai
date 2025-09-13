// Simple mock extractor for Node.js
// Very basic heuristics - split lines and detect keywords
function mockExtractEvents(document) {
  const lines = document.split(/\r?\n/);
  const events = [];
  const today = new Date().toISOString().slice(0,10);

  lines.forEach(line => {
    const s = line.trim();
    if (!s) return;
    const l = s.toLowerCase();
    let date = today;
    // Try to find yyyy-mm-dd
    const dateMatch = s.match(/(\d{4}-\d{2}-\d{2})/);
    if (dateMatch) date = dateMatch[1];
    if (l.includes('diagnos') || l.includes('diagnosed')) {
      events.push({ date, event: 'Diagnosis', details: s });
    } else if (l.includes('prescrib') || l.includes('tablet') || l.includes('mg') || l.includes('medicine')) {
      events.push({ date, event: 'Prescription', details: s });
    } else if (l.includes('surgery') || l.includes('procedure') || l.includes('operat')) {
      events.push({ date, event: 'Procedure', details: s });
    } else if (l.includes('lab') || l.includes('test') || l.includes('blood') || l.includes('x-ray') || l.includes('ct') || l.includes('mri')) {
      events.push({ date, event: 'Investigation', details: s });
    } else {
      events.push({ date, event: 'Note', details: s });
    }
  });

  // sort by date (simple string sort)
  events.sort((a,b) => a.date.localeCompare(b.date));
  return events;
}

module.exports = { mockExtractEvents };
