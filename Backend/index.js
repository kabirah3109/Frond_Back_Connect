
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.static('../frontend')); 

let messages = [];

app.get('/api/messages', (req, res) => {
  res.json(messages);
});

app.post('/api/messages', (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Text required' });
  
  const newMsg = { id: Date.now(), text, time: new Date().toISOString() };
  messages.push(newMsg);
  res.status(201).json(newMsg);
});


app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);  
});