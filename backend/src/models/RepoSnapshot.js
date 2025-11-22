import mongoose from 'mongoose';

const snapshotSchema = new mongoose.Schema({
  repoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Repo', required: true },
  fullName: { type: String, required: true },
  stars: Number,
  forks: Number,
  openIssues: Number,
  closedIssues: Number,
  openPullRequests: Number,
  closedPullRequests: Number,
  contributors: Number,
  timestamp: { type: Date, default: Date.now }
});

snapshotSchema.index({ repoId: 1, timestamp: -1 });
snapshotSchema.index({ fullName: 1, timestamp: -1 });

export default mongoose.model('RepoSnapshot', snapshotSchema);
