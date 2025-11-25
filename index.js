require('dotenv').config();
const express = require('express');
const fs = require('fs');
const cors = require('cors');
const path = require('path');

const suggestRoutes = require('./routes/suggest');
const uploadRoutes = require('./routes/upload');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));

// Simple request logger to help debug requests from the client
app.use((req, res, next) => {
	try {
		console.log(`${new Date().toISOString()} -> ${req.method} ${req.originalUrl} from ${req.ip}`);
		if (req.method === 'POST' && req.originalUrl.startsWith('/api')) {
			// show a trimmed body for debugging
			try { console.log('  body:', JSON.stringify(req.body).slice(0, 1000)); } catch(e) { console.log('  body: <unserializable>'); }
		}
	} catch (e) {
		// ignore logging errors
	}
	next();
});

app.use('/api/suggest', suggestRoutes);
app.use('/api/upload', uploadRoutes);

// Serve uploads as static
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/health', (req, res) => res.json({ ok: true }));

// If a built client exists, serve it as static files (single-page app)
const clientDistPath = path.join(__dirname, '..', 'client', 'dist');
if (fs.existsSync(clientDistPath)) {
	app.use(express.static(clientDistPath));
	// Return index.html for all other requests (SPA fallback)
	app.get('*', (req, res) => {
		res.sendFile(path.join(clientDistPath, 'index.html'));
	});
}

const server = app.listen(PORT, () => {
	console.log(`Server running on http://localhost:${PORT}`);
	console.log('Environment:', { PORT: process.env.PORT || '(default 4000)', NODE_ENV: process.env.NODE_ENV || 'development' });
});

server.on('error', (err) => {
	if (err && err.code === 'EADDRINUSE') {
		console.error(`Port ${PORT} is already in use. Try stopping the process using this port or set a different PORT environment variable.`);
	} else {
		console.error('Server error:', err && err.stack ? err.stack : err);
	}
	process.exit(1);
});
