import React, { useState } from 'react';
import { useLazyQuery } from '@apollo/client';
import { COMPARE_REPOS } from '../graphql/queries';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FaCodeCompare } from 'react-icons/fa6';

export default function CompareRepos() {
  const [repos, setRepos] = useState('');
  const [compareRepos, { data, loading }] = useLazyQuery(COMPARE_REPOS);

  const handleCompare = (e) => {
    e.preventDefault();
    const repoList = repos.split(',').map(r => r.trim()).filter(r => r);
    if (repoList.length > 0) {
      compareRepos({ variables: { repos: repoList } });
    }
  };

  const chartData = data?.compareRepos?.map(repo => ({
    name: repo.fullName.split('/')[1],
    fullName: repo.fullName,
    stars: repo.stars,
    forks: repo.forks,
    issues: repo.openIssues
  })) || [];

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-effect rounded-xl p-4 shadow-2xl border border-white/20">
          <p className="text-sm font-semibold text-white mb-2">{payload[0].payload.fullName}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {entry.value.toLocaleString()}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="card space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-lg">
          <FaCodeCompare className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white">Compare Repositories</h3>
      </div>
      
      <form onSubmit={handleCompare} className="space-y-4">
        <div className="relative">
          <input
            type="text"
            value={repos}
            onChange={(e) => setRepos(e.target.value)}
            placeholder="Enter repos separated by commas (e.g., facebook/react, vuejs/vue, angular/angular)"
            className="input-field w-full"
          />
        </div>
        <button 
          type="submit" 
          className="btn-primary w-full md:w-auto" 
          disabled={loading}
        >
          {loading ? (
            <span className="flex items-center gap-2 justify-center">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              Comparing...
            </span>
          ) : (
            'Compare Repositories'
          )}
        </button>
      </form>

      {chartData.length > 0 && (
        <div className="mt-6">
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <defs>
                <linearGradient id="starsBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fbbf24" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#fbbf24" stopOpacity={0.6}/>
                </linearGradient>
                <linearGradient id="forksBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.6}/>
                </linearGradient>
                <linearGradient id="issuesBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.6}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
              <XAxis 
                dataKey="name" 
                stroke="#9ca3af" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
                angle={-15}
                textAnchor="end"
                height={80}
              />
              <YAxis 
                stroke="#9ca3af" 
                tick={{ fill: '#9ca3af', fontSize: 12 }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend 
                wrapperStyle={{ paddingTop: '20px' }}
                iconType="circle"
              />
              <Bar dataKey="stars" fill="url(#starsBar)" radius={[8, 8, 0, 0]} name="Stars" />
              <Bar dataKey="forks" fill="url(#forksBar)" radius={[8, 8, 0, 0]} name="Forks" />
              <Bar dataKey="issues" fill="url(#issuesBar)" radius={[8, 8, 0, 0]} name="Issues" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
