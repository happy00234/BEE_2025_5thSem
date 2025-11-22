import mongoose from 'mongoose';

const contributorSchema = new mongoose.Schema({
  repoId: { type: mongoose.Schema.Types.ObjectId, ref: 'Repo', required: true },
  fullName: { type: String, required: true },
  username: String,
  avatarUrl: String,
  contributions: Number,
  profileUrl: String,
  lastUpdated: { type: Date, default: Date.now }
});

contributorSchema.index({ repoId: 1, contributions: -1 });

export default mongoose.model('Contributor', contributorSchema);
