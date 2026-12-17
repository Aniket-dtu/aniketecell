'use client';

import { useEffect, useState } from 'react';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [score, setscore] = useState('0');

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await fetch('https://ecell-orcin.vercel.app/user/getuser', {
          method: 'GET',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
        });

        if (response.ok) {
          const userData = await response.json();
          setUser(userData);
          const totalPoints = userData.tasksCompleted.reduce(
            (total, task) => total + (task.pointsEarned || 0),
            0
          );
          setscore(totalPoints);
        } else {
          setError('Failed to fetch profile');
        }
      } catch (err) {
        console.error(err);
        setError('An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  if (loading) return <p className="text-center py-24 text-[#BFE8F2] font-space">Loading...</p>;
  if (error) return <p className="text-[#F4BD43] text-center py-24 font-space">{error}</p>;

  return (
    <div id="profile" className="min-h-[82vh] px-4 py-10 flex flex-col justify-center items-center">
      <div className="w-full max-w-4xl mx-auto space-y-6">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#153B67]/60 border border-[#6DD6E8]/25 text-[11px] font-space uppercase tracking-widest text-[#BFE8F2] mb-3">
            Campus Ambassador
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-space text-[#F4F8FB]">
            User Dashboard
          </h1>
        </div>

        <div className="summit-glass-deep rounded-3xl p-6 sm:p-10 text-[#F4F8FB]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-5">
              {user ? (
                <>
                  <div>
                    <h2 className="text-xs font-space uppercase tracking-widest text-[#6DD6E8]">Name</h2>
                    <p className="text-lg sm:text-xl font-semibold mt-1">{user.username || 'N/A'}</p>
                  </div>
                  <div>
                    <h2 className="text-xs font-space uppercase tracking-widest text-[#6DD6E8]">Email</h2>
                    <p className="text-lg sm:text-xl font-semibold mt-1">{user.email || 'N/A'}</p>
                  </div>
                  <div>
                    <h2 className="text-xs font-space uppercase tracking-widest text-[#6DD6E8]">College-Year</h2>
                    <p className="text-lg sm:text-xl font-semibold mt-1">{user.year || 'N/A'}</p>
                  </div>
                </>
              ) : (
                <p>No user data available</p>
              )}
            </div>

            <div className="space-y-5">
              {user ? (
                <>
                  <div>
                    <h2 className="text-xs font-space uppercase tracking-widest text-[#6DD6E8]">Phone</h2>
                    <p className="text-lg sm:text-xl font-semibold mt-1">{user.number || 'N/A'}</p>
                  </div>
                  <div>
                    <h2 className="text-xs font-space uppercase tracking-widest text-[#6DD6E8]">College</h2>
                    <p className="text-lg sm:text-xl font-semibold mt-1">{user.college || 'N/A'}</p>
                  </div>
                  <div>
                    <h2 className="text-xs font-space uppercase tracking-widest text-[#6DD6E8]">Tasks Completed</h2>
                    <p className="text-lg sm:text-xl font-semibold mt-1">{user.tasksCompleted.length || 'N/A'}</p>
                  </div>
                </>
              ) : (
                <p>No task data available</p>
              )}
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#BFE8F2]/15 flex flex-wrap items-center justify-between gap-4">
            <div className="text-lg sm:text-xl font-space font-bold">
              <span className="text-[#DCE5EC]/80 mr-2">Total Score:</span>
              <span className="text-[#F4BD43]">{score}</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <a href="/ca/task" className="summit-btn-primary px-5 py-2.5 text-sm">
                Go to Task Page
              </a>
              <a href="/ca/leaderboard" className="summit-btn-secondary px-5 py-2.5 text-sm">
                Visit Leaderboard
              </a>
              <a
                href="https://chat.whatsapp.com/LvcjFeQtcUUFsun2K2ZBqI"
                className="summit-btn-secondary px-5 py-2.5 text-sm"
              >
                Contact Us
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
