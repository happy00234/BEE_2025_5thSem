import Repo from '../models/Repo.js';
import RepoSnapshot from '../models/RepoSnapshot.js';
import Contributor from '../models/Contributor.js';
import {
  fetchRepoDetails,
  fetchContributors,
  fetchIssuesAndPRs
} from '../services/githubService.js';

export const resolvers = {
  Query: {
    searchRepo: async (_, { owner, name }) => {
      try {
        // Check if repo exists in DB
        let repo = await Repo.findOne({ owner, name });
        
        // If not found or older than 1 hour, fetch from GitHub
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        
        if (!repo || repo.lastFetched < oneHourAgo) {
          const repoData = await fetchRepoDetails(owner, name);
          
          if (repo) {
            // Update existing
            Object.assign(repo, repoData);
            repo.lastFetched = new Date();
            await repo.save();
          } else {
            // Create new
            repo = await Repo.create(repoData);
          }
          
          // Fetch contributors
          const contributors = await fetchContributors(owner, name);
          await Contributor.deleteMany({ repoId: repo._id });
          await Contributor.insertMany(
            contributors.map(c => ({
              repoId: repo._id,
              fullName: `${owner}/${name}`,
              ...c
            }))
          );
        }
        
        return repo;
      } catch (error) {
        throw new Error(`Failed to fetch repo: ${error.message}`);
      }
    },

    getRepo: async (_, { id }) => {
      return await Repo.findById(id);
    },

    getRepoSnapshots: async (_, { fullName, days = 30 }) => {
      const startDate = new Date();
      startDate.setDate(startDate.getDate() - days);
      
      return await RepoSnapshot.find({
        fullName,
        timestamp: { $gte: startDate }
      }).sort({ timestamp: 1 });
    },

    getContributors: async (_, { fullName, limit = 20 }) => {
      const repo = await Repo.findOne({ fullName });
      if (!repo) throw new Error('Repository not found');
      
      return await Contributor.find({ repoId: repo._id })
        .sort({ contributions: -1 })
        .limit(limit);
    },

    compareRepos: async (_, { repos }) => {
      const results = [];
      
      for (const fullName of repos) {
        const [owner, name] = fullName.split('/');
        let repo = await Repo.findOne({ owner, name });
        
        if (!repo) {
          const repoData = await fetchRepoDetails(owner, name);
          repo = await Repo.create(repoData);
        }
        
        results.push(repo);
      }
      
      return results;
    }
  },

  Mutation: {
    refreshRepo: async (_, { owner, name }) => {
      try {
        const repoData = await fetchRepoDetails(owner, name);
        
        let repo = await Repo.findOne({ owner, name });
        
        if (repo) {
          Object.assign(repo, repoData);
          repo.lastFetched = new Date();
          await repo.save();
        } else {
          repo = await Repo.create(repoData);
        }
        
        // Update contributors
        const contributors = await fetchContributors(owner, name);
        await Contributor.deleteMany({ repoId: repo._id });
        await Contributor.insertMany(
          contributors.map(c => ({
            repoId: repo._id,
            fullName: `${owner}/${name}`,
            ...c
          }))
        );
        
        return repo;
      } catch (error) {
        throw new Error(`Failed to refresh repo: ${error.message}`);
      }
    }
  }
};
