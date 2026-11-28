const express = require('express');
const path = require('path');
const store = require('./lib/store');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Seed data
const SEED_USERS = [
  { name: 'Alice', email: 'alice@example.com', password: 'pass123', phone: '111-111-1111' },
  { name: 'Bob', email: 'bob@example.com', password: 'pass456', phone: '222-222-2222' },
  { name: 'Charlie', email: 'charlie@example.com', password: 'pass789', phone: '333-333-3333' }
];
const SEED_SNIPPETS = [
  { title: 'Hello World', html: '<h1>Hello</h1>', css: 'h1 { color: green; }', js: 'console.log("hello")', ownerEmail: 'alice@example.com' },
  { title: 'Button Click', html: '<button id="btn">Click</button>', css: 'button { padding: 10px; }', js: 'document.getElementById("btn").onclick=()=>alert("clicked")', ownerEmail: 'bob@example.com' },
  { title: 'Counter', html: '<div id="count">0</div><button id="inc">+</button>', css: '', js: 'let c=0; document.getElementById("inc").onclick=()=>{c++;document.getElementById("count").textContent=c}', ownerEmail: 'alice@example.com' }
];
const SEED_ENQUIRIES = [
  { name: 'Dave', phone: '444-444-4444', message: 'How do I save snippets?' },
  { name: 'Eve', phone: '555-555-5555', message: 'Can I export my code?' },
  { name: 'Frank', phone: '666-666-6666', message: 'Is there a dark theme?' }
];

async function start() {
  const users = store.collection('users');
  const snippets = store.collection('snippets');
  const enquiries = store.collection('enquiries');

  await users.init(SEED_USERS);
  await snippets.init(SEED_SNIPPETS);
  await enquiries.init(SEED_ENQUIRIES);

  // Health
  app.get('/api/health', (req, res) => {
    res.json({ ok: true });
  });

  // Users resource
  app.post('/api/users/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      const all = await users.list();
      const user = all.find(u => u.email === email && u.password === password);
      if (!user) { return res.status(401).json({ error: 'Invalid credentials' }); }
      const { password: _, ...safe } = user;
      res.json(safe);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/users', async (req, res) => {
    try {
      const all = await users.list();
      const safe = all.map(({ password, ...u }) => u);
      res.json(safe);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/users/:id', async (req, res) => {
    try {
      const user = await users.get(Number(req.params.id));
      if (!user) { return res.status(404).json({ error: 'not found' }); }
      const { password, ...safe } = user;
      res.json(safe);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/users', async (req, res) => {
    try {
      const { name, email, password, phone } = req.body;
      const created = await users.create({ name, email, password, phone });
      const { password: _, ...safe } = created;
      res.status(201).json(safe);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/users/:id', async (req, res) => {
    try {
      const removed = await users.remove(Number(req.params.id));
      if (!removed) { return res.status(404).json({ error: 'not found' }); }
      res.status(204).end();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  // Snippets resource
  app.get('/api/snippets', async (req, res) => {
    try {
      const all = await snippets.list();
      res.json(all);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.get('/api/snippets/:id', async (req, res) => {
    try {
      const snippet = await snippets.get(Number(req.params.id));
      if (!snippet) { return res.status(404).json({ error: 'not found' }); }
      res.json(snippet);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/snippets', async (req, res) => {
    try {
      const { title, html, css, js, ownerEmail } = req.body;
      const created = await snippets.create({ title, html, css, js, ownerEmail });
      res.status(201).json(created);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.put('/api/snippets/:id', async (req, res) => {
    try {
      const { title, html, css, js, ownerEmail } = req.body;
      const updated = await snippets.update(Number(req.params.id), { title, html, css, js, ownerEmail });
      if (!updated) { return res.status(404).json({ error: 'not found' }); }
      res.json(updated);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.delete('/api/snippets/:id', async (req, res) => {
    try {
      const removed = await snippets.remove(Number(req.params.id));
      if (!removed) { return res.status(404).json({ error: 'not found' }); }
      res.status(204).end();
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  // Enquiries resource
  app.get('/api/enquiries', async (req, res) => {
    try {
      const all = await enquiries.list();
      res.json(all);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  app.post('/api/enquiries', async (req, res) => {
    try {
      const { name, phone, message } = req.body;
      const created = await enquiries.create({ name, phone, message });
      res.status(201).json(created);
    } catch (e) {
      res.status(500).json({ error: 'internal error' });
    }
  });

  // Fallback for unknown API routes
  app.use('/api/*', (req, res) => {
    res.status(404).json({ error: 'not found' });
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start().catch(err => {
  console.error('Failed to start server', err);
  process.exit(1);
});

// Safety net added by Agent Bera: a throwing handler must not kill the app.
process.on('unhandledRejection', (e) => { console.error('[unhandledRejection]', e && e.message); });
