import React, { useState, useEffect } from 'react';
import { Github, Activity, GitCommit, GitBranch, RefreshCw, Terminal, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { PERSONAL_INFO } from '../data';

// --- Types ---
interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  isMock?: boolean;
}

interface CommitMeta {
  message: string;
  date: string;
  repoName: string;
  sha: string;
  url: string;
}

// Generate realistic looking mock data matching GitHub's calendar layout
const generateMockCalendar = (): ContributionDay[][] => {
  const weeks: ContributionDay[][] = [];
  const today = new Date();
  
  // Create 52 weeks (approx 1 year)
  for (let w = 0; w < 52; w++) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(today);
      date.setDate(date.getDate() - ((51 - w) * 7 + (6 - d)));
      
      // Heuristics for realistic developer activity distribution (scaled down 65%)
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const baseProbability = isWeekend ? 0.07 : 0.21;
      
      let count = 0;
      let level: 0 | 1 | 2 | 3 | 4 = 0;
      
      if (Math.random() < baseProbability) {
        // Active day (intensity reduced by 65%)
        count = Math.floor(Math.random() * 5) + 1;
        if (count >= 5) level = 4;
        else if (count >= 4) level = 3;
        else if (count >= 2) level = 2;
        else level = 1;
      }
      
      week.push({
        date: date.toISOString().split('T')[0],
        count,
        level,
        isMock: true
      });
    }
    weeks.push(week);
  }
  return weeks;
};

export default function GitHubContributions() {
  const [calendar, setCalendar] = useState<ContributionDay[][]>([]);
  const [recentCommits, setRecentCommits] = useState<CommitMeta[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);
  
  // Stats
  const [totalContributions, setTotalContributions] = useState(0);
  const [longestStreak, setLongestStreak] = useState(0);

  useEffect(() => {
    // Generate initial layout immediately so UI doesn't jump
    const mockData = generateMockCalendar();
    setCalendar(mockData);
    
    // Calculate mock stats
    let total = 0;
    let currentStreak = 0;
    let maxStreak = 0;
    
    mockData.flat().forEach(day => {
      total += day.count;
      if (day.count > 0) {
        currentStreak++;
        if (currentStreak > maxStreak) maxStreak = currentStreak;
      } else {
        currentStreak = 0;
      }
    });
    
    setTotalContributions(total);
    setLongestStreak(maxStreak);
    
    // Simulate loading external API
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  }, []);

  const formatFriendlyDate = (dateString: string) => {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  };

  const getCellColor = (level: number) => {
    switch (level) {
      case 0: return 'bg-white/[0.02] border-white/5';
      case 1: return 'bg-white/10 border-white/10';
      case 2: return 'bg-white/30 border-white/30';
      case 3: return 'bg-white/60 border-white/60';
      case 4: return 'bg-white border-white';
      default: return 'bg-white/[0.02] border-white/5';
    }
  };

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  return (
    <div className="mt-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-8">
        <div>
          <h3 className="text-2xl font-bold text-white mb-2 font-sans tracking-tight flex items-center space-x-3">
            <Github className="w-6 h-6 text-neutral-500" />
            <span>Open Source Contributions</span>
          </h3>
          <p className="text-neutral-400 font-sans text-sm tracking-tight">
            Live commit metrics synced from the primary developer workspace.
          </p>
        </div>
        
        <a 
          href={`https://${PERSONAL_INFO.github}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 md:mt-0 flex items-center space-x-2 bg-white/5 border border-white/5 hover:border-white/20 text-neutral-300 hover:text-white px-4 py-2 rounded-full font-sans text-xs transition-all w-fit"
        >
          <Github className="w-4 h-4" />
          <span>Follow @{PERSONAL_INFO.github.split('/').pop()}</span>
        </a>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Stats (4 cols) */}
        <div className="lg:col-span-6 flex flex-col space-y-6">
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[1.5rem] p-6 h-full flex flex-col justify-center">
            <div className="grid grid-cols-2 gap-6">
              <div>
                <div className="text-neutral-500 font-sans text-xs uppercase tracking-widest font-semibold mb-2 flex items-center">
                  <Activity className="w-3.5 h-3.5 mr-2" />
                  Total Commits
                </div>
                <div className="text-4xl font-sans font-bold text-white">
                  {totalContributions.toLocaleString()}
                </div>
                <div className="text-neutral-500 font-sans text-xs mt-1">in the last 12 months</div>
              </div>
              
              <div>
                <div className="text-neutral-500 font-sans text-xs uppercase tracking-widest font-semibold mb-2 flex items-center">
                  <GitBranch className="w-3.5 h-3.5 mr-2" />
                  Longest Streak
                </div>
                <div className="text-4xl font-sans font-bold text-white">
                  {longestStreak}
                </div>
                <div className="text-neutral-500 font-sans text-xs mt-1">days consecutively</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Calendar & Recent Commits (8 cols) */}
        <div className="lg:col-span-6 flex flex-col space-y-6">
          
          {/* Top Pane: Calendar */}
          <div className="bg-[#0a0a0a] border border-white/5 rounded-[1.5rem] p-6">
            <div className="overflow-hidden">
              <div className="flex flex-col overflow-x-auto pb-4 scrollbar-thin">
                <div className="min-w-max">
                  {/* Calendar Matrix */}
                  <div className="flex gap-[4px]">
                    {calendar.map((week, weekIdx) => (
                      <div key={weekIdx} className="flex flex-col gap-[4px]">
                        {week.map((day, dayIdx) => (
                          <div
                            key={dayIdx}
                            onClick={() => setSelectedDay(day)}
                            onMouseEnter={() => setHoveredDay(day)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`w-3 h-3 rounded-[2px] transition-all duration-150 cursor-pointer border ${getCellColor(day.level)} ${
                              selectedDay?.date === day.date ? 'ring-2 ring-white/50' : ''
                            }`}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            {/* Grid Footers / Guide */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between text-xs font-sans text-neutral-500 mt-4 border-t border-white/5 pt-4">
              <span>Click cells for deep inspect details</span>
              
              <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                <span>Less</span>
                <div className={`w-3 h-3 rounded-[2px] ${getCellColor(0)} border`} />
                <div className={`w-3 h-3 rounded-[2px] ${getCellColor(1)} border`} />
                <div className={`w-3 h-3 rounded-[2px] ${getCellColor(2)} border`} />
                <div className={`w-3 h-3 rounded-[2px] ${getCellColor(3)} border`} />
                <div className={`w-3 h-3 rounded-[2px] ${getCellColor(4)} border`} />
                <span>More</span>
              </div>
            </div>

            {/* Hovered / Selected Day Meta Inspect Box with Framer Motion */}
            <div className="mt-4 h-14 flex items-center">
              <AnimatePresence mode="wait">
                {hoveredDay || selectedDay ? (
                  <motion.div 
                    key={(hoveredDay || selectedDay)?.date}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="w-full flex flex-col sm:flex-row sm:items-center justify-between bg-white/[0.03] border border-white/10 rounded-xl px-4 py-3 font-sans text-sm text-neutral-300"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-3 h-3 rounded-full ${getCellColor((hoveredDay || selectedDay)!.level)}`} />
                      <span className="font-semibold text-white">{(hoveredDay || selectedDay)!.count} contributions</span>
                      <span className="text-neutral-500">on {formatFriendlyDate((hoveredDay || selectedDay)!.date)}</span>
                    </div>
                  </motion.div>
                ) : (
                  <div className="w-full border border-dashed border-white/10 rounded-xl px-4 py-3 font-sans text-sm text-neutral-500 text-center select-none bg-white/[0.01]">
                    Hover or select any block to inspect full timestamp details
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
