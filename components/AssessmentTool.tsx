import React, { useState } from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Tooltip } from 'recharts';
import { Button } from './Button';

const CATEGORIES = [
  "Identity",
  "Device",
  "Network",
  "App Workload",
  "Data"
];

const LEVELS = [
  "Traditional",
  "Initial",
  "Advanced",
  "Optimal"
];

export const AssessmentTool: React.FC = () => {
  const [scores, setScores] = useState<number[]>([1, 1, 1, 1, 1]);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const handleScoreChange = (score: number) => {
    const newScores = [...scores];
    newScores[activeCategoryIndex] = score;
    setScores(newScores);
  };

  const chartData = CATEGORIES.map((cat, i) => ({
    subject: cat,
    A: scores[i],
    fullMark: 4,
  }));

  const getRecommendation = () => {
    const avg = scores.reduce((a, b) => a + b, 0) / 5;
    if (avg < 2) return "Focus on foundational Identity (MFA) and basic Network Segmentation.";
    if (avg < 3) return "Implement dynamic policies, automate response, and encrypt data at rest/transit.";
    return "Enhance with continuous validation, AI-driven threat hunting, and full orchestration.";
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="bg-cyber-800 border border-cyber-700 rounded-lg p-6">
        <h2 className="text-2xl font-bold text-white mb-2">CISA Maturity Model Assessment</h2>
        <p className="text-cyber-300 mb-6">Rate your current organizational maturity across the five pillars of Zero Trust.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <div className="flex space-x-2 overflow-x-auto pb-2">
              {CATEGORIES.map((cat, idx) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategoryIndex(idx)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all
                    ${activeCategoryIndex === idx 
                      ? 'bg-cyber-accent text-cyber-900' 
                      : 'bg-cyber-700 text-cyber-300 hover:bg-cyber-600'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="bg-cyber-900 p-4 rounded border border-cyber-700">
              <h3 className="text-lg font-semibold text-cyber-100 mb-4">
                Rate {CATEGORIES[activeCategoryIndex]} Maturity
              </h3>
              <div className="space-y-3">
                {LEVELS.map((level, idx) => {
                  const scoreValue = idx + 1;
                  return (
                    <button
                      key={level}
                      onClick={() => handleScoreChange(scoreValue)}
                      className={`w-full text-left p-3 rounded flex items-center justify-between border transition-all
                        ${scores[activeCategoryIndex] === scoreValue
                          ? 'border-cyber-accent bg-cyber-accent/10 text-white'
                          : 'border-cyber-700 bg-cyber-800 text-cyber-400 hover:border-cyber-500'
                        }
                      `}
                    >
                      <span className="font-medium">{level}</span>
                      {scores[activeCategoryIndex] === scoreValue && <span className="text-cyber-accent">Selected</span>}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="bg-cyber-700/30 p-4 rounded border-l-4 border-cyber-accent">
              <h4 className="text-cyber-accent font-bold text-sm uppercase mb-1">AI Recommendation</h4>
              <p className="text-sm text-cyber-200">{getRecommendation()}</p>
            </div>
          </div>

          {/* Chart Section */}
          <div className="h-[400px] w-full bg-cyber-900 rounded border border-cyber-700 flex items-center justify-center relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={chartData}>
                <PolarGrid stroke="#3e3e5e" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#a3a3cc', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 4]} tick={false} axisLine={false} />
                <Radar
                  name="Maturity"
                  dataKey="A"
                  stroke="#00f0ff"
                  strokeWidth={2}
                  fill="#00f0ff"
                  fillOpacity={0.3}
                />
                <Tooltip 
                    contentStyle={{ backgroundColor: '#13131f', borderColor: '#3e3e5e', color: '#fff' }}
                    itemStyle={{ color: '#00f0ff' }}
                />
              </RadarChart>
            </ResponsiveContainer>
            <div className="absolute bottom-2 right-4 text-xs text-cyber-500">
                Score: {scores.reduce((a,b)=>a+b,0)} / 20
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
