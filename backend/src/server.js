import dotenv from 'dotenv';

// Load environment variables FIRST
dotenv.config();

console.log('🔍 Environment Check:');
console.log('- GitHub Token:', process.env.GITHUB_TOKEN ? '✅ Loaded' : '❌ Missing');
console.log('- MongoDB URI:', process.env.MONGODB_URI ? '✅ Loaded' : '❌ Missing');
console.log('- Port:', process.env.PORT || '4000');

import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import { typeDefs } from './graphql/schema.js';
import { resolvers } from './graphql/resolvers.js';
import { startSnapshotWorker } from './workers/snapshotWorker.js';

const app = express();
const PORT = process.env.PORT || 4000;

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Create Apollo Server
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

await server.start();

// CORS - Allow frontend to connect
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173'],
  credentials: true
}));

app.use(express.json());

// GraphQL endpoint
app.use('/graphql', expressMiddleware(server));

// Health check with token status
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    githubToken: process.env.GITHUB_TOKEN ? 'Set ✅' : 'Missing ❌',
    mongoConnection: mongoose.connection.readyState === 1 ? 'Connected ✅' : 'Disconnected ❌'
  });
});

// Start snapshot worker
startSnapshotWorker();

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}/graphql`);
  console.log(`🔍 Health check: http://localhost:${PORT}/health`);
});
