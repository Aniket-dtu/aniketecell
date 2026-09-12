'use client'; // Client-side code

import Link from 'next/link';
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
                    credentials: 'include', // Important to include cookies
                    headers: {
                        'Content-Type': 'application/json',
                    }
                });

                if (response.ok) {
                    const userData = await response.json();
                    setUser(userData); // Set the user data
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

    // // Check if the user's application is under review
    // const isUnderReview = user ? (new Date() - new Date(user.createdAt)) / (1000 * 60 * 60 * 24) < 2 : false;

    if (loading) return <p className="text-center">Loading...</p>;
    if (error) return <p className="text-red-500 text-center">{error}</p>;

    {
        return (
            <div id="profile" className='w-[100vw] h-[100vh] md:pt-[20vh] flex flex-col justify-center items-center'>
                <h1 className="text-3xl font-bold mb-6 text-center text-white ">User Dashboard</h1>
                <div className="container bg-black/20 rounded-3xl text-white pt-0 mx-auto p-6 md:w-[60vw]">
                    <div className="grid grid-cols-1 md:grid-cols-2 bg-black/20 rounded-lg shadow-md p-6">
                        <div className="space-y-4 flex flex-col md:mx-auto">
                            {user ? (
                                <>
                                    <div className='text-xl'>
                                        <h1 className='font-semibold text-gray-400'>Name:</h1>
                                        <h1 className='m-0 underline underline-offset-[1vh] w-full decoration-gray-500'>{user.username || 'N/A'}</h1>
                                    </div>
                                    <div className='text-xl'>
                                        <h1 className='font-semibold text-gray-400'>Email:</h1>
                                        <h1 className='m-0 underline underline-offset-4 w-full decoration-gray-500'>{user.email || 'N/A'}</h1>
                                    </div>
                                    <div className='text-xl'>
                                        <h1 className='font-semibold text-gray-400'>College-Year:</h1>
                                        <h1 className='m-0 w-full decoration-gray-500'>{user.year || 'N/A'}</h1>
                                    </div>
                                </>
                            ) : (
                                <p>No user data available</p>
                            )}
                        </div>

                        <div className="space-y-4 flex flex-col md:mx-auto">
                            {user ? (
                                <>
                                    <div className='text-xl'>
                                        <h1 className='font-semibold text-gray-400'>Phone:</h1>
                                        <h1 className='m-0 underline underline-offset-4 w-full decoration-gray-500'>{user.number || 'N/A'}</h1>
                                    </div>
                                    <div className='text-xl'>
                                        <h1 className='font-semibold text-gray-400'>College:</h1>
                                        <h1 className='m-0 underline underline-offset-4 w-full decoration-gray-500'>{user.college || 'N/A'}</h1>
                                    </div>
                                    <div className='text-xl'>
                                        <h1 className='font-semibold text-gray-400'>Tasks Completed:</h1>
                                        <h1 className='m-0 w-full decoration-gray-500'>{
                                        user.tasksCompleted.length || 'N/A'}</h1>
                                    </div>
                                </>
                            ) : (
                                <p>No task data available</p>
                            )}
                        </div>
                    </div>
                </div>
                <div>
                    <h1 className='text-center text-white text-xl font-medium'><span className='text-gray-300'>Total Score:</span> {score}</h1>
                </div>
                <div>
                    <a href="/ca/task" className="text-blue-600  text-xl hover:underline font-medium">
                        Go to Task Page
                    </a>
                </div>
                <div>
                    <a href="/ca/leaderboard" className="text-blue-600  text-xl hover:underline font-medium">
                        Visit Leaderboard
                    </a>
                </div>
                <div>
                    <a href="https://chat.whatsapp.com/LvcjFeQtcUUFsun2K2ZBqI" className="text-blue-600  text-xl hover:underline font-medium">
                        Contact Us
                    </a>
                </div>
            </div>
        );
    }
};

export default Profile;
