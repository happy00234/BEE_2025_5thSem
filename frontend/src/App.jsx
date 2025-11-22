import React, { useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import Layout from './components/Layout';
import SearchBar from './components/SearchBar';
import RepoCard from './components/RepoCard';
import StarsChart from './components/StarsChart';
import LanguagesChart from './components/LanguagesChart';
import ContributorsTable from './components/ContributorsTable';
import CompareRepos from './components/CompareRepos';
import { SEARCH_REPO, GET_REPO_SNAPSHOTS, GET_CONTRIBUTORS } from './graphql/queries';
import { FaRocket, FaGithub } from 'react-icons/fa';

export default function App() {
  const [selectedRepo, setSelectedRepo] = useState(null);
  const [error, setError] = useState(null);

  const [searchRepo, { loading: repoLoading }] = useLazyQuery(SEARCH_REPO, {
    onCompleted: (data) => {
      console.log('✅ Search completed:', data);
      setSelectedRepo(data.searchRepo);
      setError(null);
      if (data.searchRepo) {
        getSnapshots({ variables: { fullName: data.searchRepo.fullName, days: 30 } });
        getContributors({ variables: { fullName: data.searchRepo.fullName, limit: 10 } });
      }
    },
    onError: (err) => {
      console.error('❌ Search error:', err);
      setError(err.message);
    }
  });

  const [getSnapshots, { data: snapshotsData }] = useLazyQuery(GET_REPO_SNAPSHOTS, {
    onError: (err) => console.error('Snapshots error:', err)
  });
  
  const [getContributors, { data: contributorsData }] = useLazyQuery(GET_CONTRIBUTORS, {
    onError: (err) => console.error('Contributors error:', err)
  });

  const handleSearch = (owner, name) => {
    console.log('🔍 Searching for:', owner, '/', name);
    setError(null);
    searchRepo({ variables: { owner, name } });
  };

  return (
    <Layout>
      <div className="space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-6 py-12 md:py-20">
          <div className="inline-block">
            <div className="p-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl shadow-2xl animate-float">
              <FaRocket className="w-12 h-12 md:w-16 md:h-16 text-white" />
            </div>
          </div>
          
          <h2 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent leading-tight">
            Analyze Any GitHub<br />Repository
          </h2>
          
          <p className="text-gray-400 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Get deep insights on stars, forks, contributors, language distribution, and historical growth trends
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
            <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-300">Real-time Data</span>
            </div>
            <div className="flex items-center gap-2 glass-effect px-4 py-2 rounded-full">
              <FaGithub className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-300">GitHub API v4</span>
            </div>
          </div>
        </div>

        {/* Search Section */}
        <SearchBar onSearch={handleSearch} loading={repoLoading} />

        {/* Error Display */}
        {error && (
          <div className="card bg-gradient-to-r from-red-500/20 to-pink-500/20 border-red-500/50">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-red-500/20 rounded-xl">
                <FaExclamationCircle className="w-6 h-6 text-red-400" />
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-red-400 mb-2">Error Occurred</h3>
                <p className="text-white mb-4">{error}</p>
                <div className="text-sm text-gray-300 space-y-1 bg-black/20 rounded-lg p-4">
                  <p className="font-semibold mb-2">Troubleshooting checklist:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Backend running on port 4000? Check terminal</li>
                    <li>GitHub token set in backend/.env?</li>
                    <li>MongoDB running?</li>
                    <li>Repository name correct? (owner/repo format)</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Loading State */}
        {repoLoading && (
          <div className="text-center py-20">
            <div className="inline-block relative">
              <div className="w-16 h-16 border-4 border-purple-500/30 border-t-purple-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-pink-500/30 border-b-pink-500 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
            </div>
            <p className="mt-6 text-gray-400 text-lg">Loading repository data...</p>
          </div>
        )}

        {/* Results Section */}
        {selectedRepo && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <RepoCard repo={selectedRepo} />

            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {snapshotsData?.getRepoSnapshots?.length > 0 && (
                <StarsChart snapshots={snapshotsData.getRepoSnapshots} />
              )}
              
              {selectedRepo.languages?.length > 0 && (
                <LanguagesChart languages={selectedRepo.languages} />
              )}
            </div>

            {/* Contributors Table */}
            {contributorsData?.getContributors?.length > 0 && (
              <ContributorsTable contributors={contributorsData.getContributors} />
            )}

            {/* Compare Section */}
            <CompareRepos />
          </div>
        )}

        {/* Empty State */}
        {!selectedRepo && !repoLoading && !error && (
          <div className="text-center py-20">
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="text-6xl">🔍</div>
              <h3 className="text-2xl font-bold text-white">Start Exploring Repositories</h3>
              <p className="text-gray-400 text-lg">
                Search for any public GitHub repository to see detailed analytics and insights
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
                <span className="text-sm text-gray-500">Popular repositories:</span>
                {[
                  { owner: 'facebook', name: 'react' },
                  { owner: 'microsoft', name: 'vscode' },
                  { owner: 'vercel', name: 'next.js' }
                ].map((repo) => (
                  <button 
                    key={`${repo.owner}/${repo.name}`}
                    onClick={() => handleSearch(repo.owner, repo.name)}
                    className="btn-secondary text-sm"
                  >
                    {repo.owner}/{repo.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
