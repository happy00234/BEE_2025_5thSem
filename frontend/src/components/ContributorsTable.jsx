import React from 'react';
import { FaExternalLinkAlt, FaUsers, FaMedal } from 'react-icons/fa';

export default function ContributorsTable({ contributors }) {
  const getMedalColor = (index) => {
    if (index === 0) return 'text-yellow-400';
    if (index === 1) return 'text-gray-400';
    if (index === 2) return 'text-orange-400';
    return 'text-gray-600';
  };

  return (
    <div className="card space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-indigo-500 to-purple-500 rounded-lg">
          <FaUsers className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white">Top Contributors</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-white/10">
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Rank</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Contributor</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Contributions</th>
              <th className="text-left py-4 px-4 text-sm font-semibold text-gray-400 uppercase tracking-wider">Profile</th>
            </tr>
          </thead>
          <tbody>
            {contributors.map((contributor, index) => (
              <tr 
                key={contributor.id} 
                className="border-b border-white/5 hover:bg-white/5 transition-colors group"
              >
                <td className="py-4 px-4">
                  <div className="flex items-center gap-2">
                    <FaMedal className={`w-5 h-5 ${getMedalColor(index)}`} />
                    <span className="text-gray-400 font-semibold">#{index + 1}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="flex items-center gap-4">
                    <img 
                      src={contributor.avatarUrl} 
                      alt={contributor.username}
                      className="w-12 h-12 rounded-full border-2 border-white/20 group-hover:border-purple-400 transition-all shadow-lg"
                    />
                    <span className="font-semibold text-white text-lg">{contributor.username}</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-400/30 px-4 py-2 rounded-full">
                    <span className="font-bold text-white">{contributor.contributions.toLocaleString()}</span>
                    <span className="text-xs text-gray-400">commits</span>
                  </div>
                </td>
                <td className="py-4 px-4">
                  <a 
                    href={contributor.profileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors group"
                  >
                    View Profile
                    <FaExternalLinkAlt className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
