'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const response = await axios.get('https://ecell-orcin.vercel.app/user/leaderboard');
        setLeaderboard(response.data);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchLeaderboard();
  }, []);

  if (loading) return <p className="text-center py-24 text-[#BFE8F2] font-space">Loading leaderboard...</p>;

  return (
    <div className="leaderboard min-h-[82vh] w-full flex flex-col justify-center items-center px-4 py-10 text-[#F4F8FB]">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#153B67]/60 border border-[#6DD6E8]/25 text-[11px] font-space uppercase tracking-widest text-[#BFE8F2] mb-3">
          Campus Ambassador
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-space">Leaderboard</h1>
      </div>

      <div className="summit-glass-deep rounded-3xl p-4 sm:p-6 w-full max-w-4xl max-h-[67vh] overflow-y-auto">
        <ul className="space-y-3">
          {leaderboard.map((user, index) => (
            <li
              key={user._id}
              className={`flex items-center justify-between gap-4 p-4 rounded-2xl border transition-colors ${
                index === 0
                  ? 'bg-[#F4BD43]/20 border-[#F4BD43]/60 text-[#F4F8FB]'
                  : 'bg-[#071426]/65 border-[#BFE8F2]/12 text-[#F4F8FB]'
              }`}
            >
              <span className={`font-space font-bold text-lg w-12 ${index === 0 ? 'text-[#F4BD43]' : 'text-[#6DD6E8]'}`}>
                #{index + 1}
              </span>
              <span className="font-semibold text-base sm:text-lg flex-1 truncate">{user.username}</span>
              <span className="text-sm sm:text-base text-[#DCE5EC]/75 hidden sm:block flex-1 truncate">{user.collegeCity}</span>
              <span className="font-bold font-space text-base sm:text-lg text-[#F4BD43] shrink-0">
                {user.totalScore} pts
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Leaderboard;
