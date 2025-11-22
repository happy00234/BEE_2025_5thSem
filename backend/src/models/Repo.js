import mongoose from 'mongoose';

const repoSchema = new mongoose.Schema({
  owner: { type: String, required: true },
  name: { type: String, required: true },
  fullName: { type: String, required: true, unique: true },
  description: String,
  url: String,
  stars: Number,
  forks: Number,
  watchers: Number,
  openIssues: Number,
  language: String,
  languages: [{
    name: String,
    percentage: Number,
    color: String
  }],
  createdAt: Date,
  updatedAt: Date,
  lastFetched: { type: Date, default: Date.now }
});

repoSchema.index({ owner: 1, name: 1 });

export default mongoose.model('Repo', repoSchema);
