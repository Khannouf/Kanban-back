const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;

// Configuration CORS
app.use(cors({
  origin: ['https://kanban-steel-seven.vercel.app', 'http://localhost:4200'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());

//Implémentation des routes
const taskRoutes = require('./routes/task.route');
const userRoutes = require('./routes/user.route')
const StatusRoutes = require('./routes/status.route')

app.use('/api/tasks', taskRoutes);
app.use('/api/users', userRoutes);
app.use('/api/status', StatusRoutes);

app.get('/', (req, res) => {
  res.send('hello world');
});

const { MONGODB_URI } = process.env;
if (!MONGODB_URI) {
  console.error('Missing MONGODB_URI in environment.');
  process.exit(1);
}

async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to db');
    app.listen(port, () => {
      console.log(`Server is running on ${port}`);
    });
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}

startServer();