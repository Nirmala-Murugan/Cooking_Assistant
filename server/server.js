const express = require('express');
app.post('/api/auth/login', (req, res) => {
const { email, password } = req.body;
db.get('SELECT * FROM users WHERE email = ?', [email], async (err, row) => {
if (err || !row) return res.status(400).json({ error: 'invalid credentials' });
const ok = await bcrypt.compare(password, row.password_hash);
if (!ok) return res.status(400).json({ error: 'invalid credentials' });
const user = { id: row.id, email: row.email, name: row.name };
const token = jwt.sign(user, JWT_SECRET, { expiresIn: '7d' });
res.json({ token, user });
});
});


// Protected endpoint example
function authMiddleware(req, res, next) {
const header = req.headers.authorization;
if (!header) return res.status(401).json({ error: 'no token' });
const token = header.split(' ')[1];
jwt.verify(token, JWT_SECRET, (err, decoded) => {
if (err) return res.status(401).json({ error: 'invalid token' });
req.user = decoded;
next();
});
}


// Recipe proxy & helpers
app.get('/api/recipes/by-ingredient', async (req, res) => {
const ingredient = req.query.i;
if (!ingredient) return res.status(400).json({ error: 'missing ingredient' });
try {
const url = `${MEALDB_BASE}/filter.php?i=${encodeURIComponent(ingredient)}`;
const r = await fetch(url);
const json = await r.json();
res.json(json);
} catch (e) {
res.status(500).json({ error: 'failed to fetch' });
}
});


app.get('/api/recipes/random', async (req, res) => {
const r = await fetch(`${MEALDB_BASE}/random.php`);
const json = await r.json();
res.json(json);
});


app.get('/api/recipes/lookup', async (req, res) => {
const id = req.query.id;
if (!id) return res.status(400).json({ error: 'missing id' });
const r = await fetch(`${MEALDB_BASE}/lookup.php?i=${encodeURIComponent(id)}`);
const json = await r.json();
res.json(json);
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
import cors from "cors";
app.use(cors({ origin: "http://localhost:3000", credentials: true }));
