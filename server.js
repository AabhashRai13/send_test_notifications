require('./config/loadEnv')();

const path = require('path');
const express = require('express');
const apiRoutes = require('./routes/api');
const requireLocalApiKey = require('./middleware/localApiKey');
const { sendTestNotification } = require('./controllers/notificationController');

const app = express();
const port = process.env.PORT || 3000;
const host = process.env.HOST || '127.0.0.1';

app.use(express.json());
app.use(express.static(path.join(__dirname, 'views')));

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.post('/send-notification', requireLocalApiKey, sendTestNotification);
app.use('/api', requireLocalApiKey, apiRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

app.use((error, req, res, next) => {
  if (res.headersSent) {
    return next(error);
  }

  return res.status(400).json({
    success: false,
    message: error.message || 'Invalid request.',
  });
});

const server = app.listen(port, host, () => {
  console.log(`Server is running locally at http://${host}:${port}`);
});

server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${port} is already in use on ${host}.`);
    console.error(`Stop the existing process or start this app with another port, for example: PORT=3001 npm run staging`);
    process.exit(1);
  }

  throw error;
});

module.exports = app;
