// ═══════════════════════════════════════════════════════════════════
// PRESTIGE MEDIA — Backend Server
// Simple Express server that saves form submissions to inquiries.json
// ═══════════════════════════════════════════════════════════════════

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const INQUIRIES_FILE = path.join(__dirname, 'inquiries.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS)
app.use(express.static(__dirname));

// Initialize inquiries file if it doesn't exist
if (!fs.existsSync(INQUIRIES_FILE)) {
  fs.writeFileSync(INQUIRIES_FILE, JSON.stringify([], null, 2));
}

// ── API: Submit inquiry ─────────────────────────────────────────────
app.post('/api/inquiry', (req, res) => {
  try {
    const { name, email, service, message } = req.body;

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json({ 
        success: false, 
        error: 'Name and email are required' 
      });
    }

    // Read existing inquiries
    const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'));

    // Create new inquiry object
    const newInquiry = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      service: service || 'Not specified',
      message: message || '',
      timestamp: new Date().toISOString(),
      date: new Date().toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    };

    // Add to array
    inquiries.unshift(newInquiry); // Add to beginning for newest first

    // Save back to file
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(inquiries, null, 2));

    console.log(`✓ New inquiry from: ${name} (${email})`);

    res.json({ 
      success: true, 
      message: 'Inquiry submitted successfully',
      id: newInquiry.id
    });

  } catch (error) {
    console.error('Error saving inquiry:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to save inquiry' 
    });
  }
});

// ── API: Get all inquiries (for admin page) ────────────────────────
app.get('/api/inquiries', (req, res) => {
  try {
    const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'));
    res.json({ 
      success: true, 
      count: inquiries.length,
      inquiries 
    });
  } catch (error) {
    console.error('Error reading inquiries:', error);
    res.status(500).json({ 
      success: false, 
      error: 'Failed to load inquiries' 
    });
  }
});

// ── API: Delete an inquiry ──────────────────────────────────────────
app.delete('/api/inquiry/:id', (req, res) => {
  try {
    const inquiries = JSON.parse(fs.readFileSync(INQUIRIES_FILE, 'utf-8'));
    const filtered = inquiries.filter(inq => inq.id !== parseInt(req.params.id));
    
    fs.writeFileSync(INQUIRIES_FILE, JSON.stringify(filtered, null, 2));
    
    res.json({ success: true, message: 'Inquiry deleted' });
  } catch (error) {
    console.error('Error deleting inquiry:', error);
    res.status(500).json({ success: false, error: 'Failed to delete' });
  }
});

// ── Admin page route ────────────────────────────────────────────────
app.get('/admin', (req, res) => {
  res.sendFile(path.join(__dirname, 'admin.html'));
});

// Start server
app.listen(PORT, () => {
  console.log('\n╔════════════════════════════════════════════════════════╗');
  console.log('║   PRESTIGE MEDIA SERVER RUNNING                        ║');
  console.log('╠════════════════════════════════════════════════════════╣');
  console.log(`║   Website:  http://localhost:${PORT}                       ║`);
  console.log(`║   Admin:    http://localhost:${PORT}/admin                 ║`);
  console.log('╚════════════════════════════════════════════════════════╝\n');
});
