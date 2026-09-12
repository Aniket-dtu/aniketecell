'use client'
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

    if (loading) return <p>Loading leaderboard...</p>;

    return (
        <div className="leaderboard bg-black h-full w-full flex flex-col justify-center items-center mt-[10vh] text-white p-6 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-[5vh]">Leaderboard</h1>
            <div className='w-full md:w-[60vw] h-[67vh] overflow-y-auto'>
            <ul className="space-y-2">
                {leaderboard.map((user, index) => (
                    <li
                        key={user._id}
                        className={`flex flex-col p-3 rounded-lg ${index == 0 ? `bg-red-600` : `bg-gray-700` } 
                            }`}
                    >
                        <div className="flex justify-between items-center">
                            <span className="font-medium text-xl w-[5vw]  md:w-[10vw]">{index + 1}</span>
                            <span className="font-medium text-xl w-[30vw] md:w-[20vw]">{user.username}</span>
                            <span className="text-xl text-gray-300 w-[30vw] md:w-[20vw]">{user.collegeCity}</span>
                            <span className="font-bold text-lg w-[10vw]">{user.totalScore} pts</span>
                        </div>
                    </li>
                ))}
            </ul>
            </div>
        </div>
    );
};

export default Leaderboard;
