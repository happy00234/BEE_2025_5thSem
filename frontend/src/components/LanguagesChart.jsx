import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { FaCode } from 'react-icons/fa';

export default function LanguagesChart({ languages }) {
  const data = languages.map(lang => ({
    name: lang.name,
    value: parseFloat(lang.percentage),
    color: lang.color
  }));

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-effect rounded-xl p-4 shadow-2xl border border-white/20">
          <p className="text-sm font-semibold text-white">{payload[0].name}</p>
          <p className="text-sm text-gray-300">{payload[0].value.toFixed(2)}%</p>
        </div>
      );
    }
    return null;
  };

  const renderLabel = ({ name, value }) => {
    if (value > 5) {
      return `${name}: ${value.toFixed(1)}%`;
    }
    return null;
  };

  return (
    <div className="card space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg">
          <FaCode className="w-5 h-5 text-white" />
        </div>
        <h3 className="text-2xl font-bold text-white">Language Distribution</h3>
      </div>
      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={renderLabel}
            outerRadius={120}
            innerRadius={60}
            fill="#8884d8"
            dataKey="value"
            paddingAngle={2}
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="#1e293b" strokeWidth={2} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend 
            verticalAlign="bottom" 
            height={36}
            iconType="circle"
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
