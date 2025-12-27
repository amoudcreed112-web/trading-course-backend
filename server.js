const express = require('express');
const cors = require('cors');

const app = express();

// Allow your website to connect (replace with your actual site URL in production)
app.use(cors({
  origin: '*' // For testing — change to your Vercel URL later
}));
app.use(express.json());

// Store payments (in memory — will reset when server restarts on free plans)
let payments = [];

// Homepage
app.get('/', (req, res) => {
  res.send(`
    <h1>Master Trading Course Backend</h1>
    <p>Server is running!</p>
    <p><a href="/payments">View all payments (${payments.length})</a></p>
  `);
});

// Receive payment from frontend
app.post('/save-payment', (req, res) => {
  const payment = {
    email: req.body.email || 'no email',
    name: req.body.name || 'no name',
    amount: req.body.amount || 49.99,
    timestamp: new Date().toISOString()
  };

  payments.push(payment);
  console.log('New payment saved:', payment);

  res.json({ success: true, message: 'Payment recorded!' });
});

// View all saved payments (for you only!)
app.get('/payments', (req, res) => {
  if (payments.length === 0) {
    res.send('<h1>No payments yet</h1><p>Waiting for first enrollment...</p>');
    return;
  }

  let html = `
    <h1>Payments Received (${payments.length})</h1>
    <table style="width:100%; border-collapse:collapse; margin-top:20px;">
      <tr style="background:#333; color:white;">
        <th style="padding:12px; text-align:left;">Email</th>
        <th style="padding:12px; text-align:left;">Name</th>
        <th style="padding:12px; text-align:left;">Amount</th>
        <th style="padding:12px; text-align:left;">Date</th>
      </tr>
  `;

  payments.forEach(p => {
    const date = new Date(p.timestamp).toLocaleString();
    html += `
      <tr style="border-bottom:1px solid #ddd;">
        <td style="padding:12px;">${p.email}</td>
        <td style="padding:12px;">${p.name}</td>
        <td style="padding:12px;">$${p.amount}</td>
        <td style="padding:12px;">${date}</td>
      </tr>
    `;
  });

  html += `</table><p><a href="/">← Back</a></p>`;
  res.send(html);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
  console.log(`View payments: http://localhost:${PORT}/payments`);
});