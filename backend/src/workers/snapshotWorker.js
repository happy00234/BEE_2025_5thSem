import cron from 'node-cron';
import Repo from '../models/Repo.js';
import RepoSnapshot from '../models/RepoSnapshot.js';
import { fetchRepoDetails, fetchIssuesAndPRs, fetchContributors } from '../services/githubService.js';

export function startSnapshotWorker() {
  // Run daily at 2 AM
  cron.schedule('0 2 * * *', async () => {
    console.log('Starting daily snapshot worker...');
    
    try {
      // Get all repos that need updates
      const repos = await Repo.find({});
      
      for (const repo of repos) {
        try {
          // Fetch latest data
          const repoData = await fetchRepoDetails(repo.owner, repo.name);
          const issuesData = await fetchIssuesAndPRs(repo.owner, repo.name);
          const contributors = await fetchContributors(repo.owner, repo.name);
          
          // Create snapshot
          await RepoSnapshot.create({
            repoId: repo._id,
            fullName: repo.fullName,
            stars: repoData.stars,
            forks: repoData.forks,
            openIssues: issuesData.openIssues,
            closedIssues: issuesData.closedIssues,
            openPullRequests: issuesData.openPullRequests,
            closedPullRequests: issuesData.closedPullRequests,
            contributors: contributors.length,
            timestamp: new Date()
          });
          
          // Update repo
          Object.assign(repo, repoData);
          repo.lastFetched = new Date();
          await repo.save();
          
          console.log(`Snapshot created for ${repo.fullName}`);
        } catch (error) {
          console.error(`Failed to snapshot ${repo.fullName}:`, error.message);
        }
      }
      
      console.log('Daily snapshot completed');
    } catch (error) {
      console.error('Snapshot worker error:', error);
    }
  });

  console.log('Snapshot worker scheduled (daily at 2 AM)');
}
