import React from 'react';
import { FaStar, FaCodeBranch, FaEye, FaExclamationCircle, FaExternalLinkAlt, FaClock, FaCode } from 'react-icons/fa';
import StatsCard from './StatsCard';

export default function RepoCard({ repo }) {
  return (
    <div className="space-y-6">
      {/* Header Section */}
      <div className="card">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1 space-y-4">
            {/* Repo Name */}
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
                {repo.fullName}
              </h2>
              {repo.language && (
                <span className="px-4 py-1.5 rounded-full bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-400/30 text-blue-300 text-sm font-medium flex items-center gap-2">
                  <FaCode className="w-3 h-3" />
                  {repo.language}
                </span>
              )}
            </div>
            
            {/* Description */}
            <p className="text-gray-300 text-lg leading-relaxed max-w-3xl">
              {repo.description || 'No description available'}
            </p>
            
            {/* Meta Info */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4 text-gray-500" />
                <span>Created: <span className="text-gray-300">{new Date(repo.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></span>
              </div>
              <div className="w-1 h-1 rounded-full bg-gray-600"></div>
              <div className="flex items-center gap-2">
                <FaClock className="w-4 h-4 text-gray-500" />
                <span>Updated: <span className="text-gray-300">{new Date(repo.updatedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span></span>
              </div>
            </div>
          </div>
          
          {/* Action Button */}
          <a 
            href={repo.url} 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-primary flex items-center gap-3 whitespace-nowrap self-start lg:self-center"
          >
            <FaExternalLinkAlt className="w-4 h-4" />
            View on GitHub
          </a>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard 
          icon={FaStar} 
          label="Stars" 
          value={repo.stars} 
          color="bg-gradient-to-br from-yellow-500 to-orange-500"
        />
        <StatsCard 
          icon={FaCodeBranch} 
          label="Forks" 
          value={repo.forks} 
          color="bg-gradient-to-br from-blue-500 to-cyan-500"
        />
        <StatsCard 
          icon={FaEye} 
          label="Watchers" 
          value={repo.watchers} 
          color="bg-gradient-to-br from-green-500 to-emerald-500"
        />
        <StatsCard 
          icon={FaExclamationCircle} 
          label="Open Issues" 
          value={repo.openIssues} 
          color="bg-gradient-to-br from-red-500 to-pink-500"
        />
      </div>
    </div>
  );
}
