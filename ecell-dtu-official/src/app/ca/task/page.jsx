'use client';
import React, { useState, useEffect } from 'react';
import axios from 'axios';

const TasksList = () => {
  const [tasks, setTasks] = useState([]);
  const [submittedTasks, setSubmittedTasks] = useState([]);
  const [submissionLinks, setSubmissionLinks] = useState({});

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get('https://ecell-orcin.vercel.app/user/get-task');
        setTasks(response.data);
      } catch (error) {
        console.error('Error fetching tasks:', error);
      }
    };

    fetchTasks();
  }, []);

  useEffect(() => {
    const fetchSubmittedTasks = async () => {
      try {
        const response = await axios.get('https://ecell-orcin.vercel.app/user/usertask', {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true,
        });
        setSubmittedTasks(response.data.submittedTasks.map((task) => task.taskId._id));
      } catch (error) {
        console.error('Error fetching submitted tasks:', error);
      }
    };

    fetchSubmittedTasks();
  }, []);

  const handleInputChange = (taskId, value) => {
    setSubmissionLinks((prevLinks) => ({
      ...prevLinks,
      [taskId]: value,
    }));
  };

  const handleSubmitTask = async (taskId) => {
    try {
      const response = await axios.post(
        `https://ecell-orcin.vercel.app/user/submit-task/${taskId}`,
        { submission: submissionLinks[taskId] },
        {
          headers: {
            'Content-Type': 'application/json',
          },
          withCredentials: true,
        }
      );

      if (response.status === 200) {
        setSubmittedTasks((prevSubmittedTasks) => [...prevSubmittedTasks, taskId]);
      } else {
        console.error('Failed to submit task:', response.data);
      }
    } catch (error) {
      console.error('Error submitting task:', error);
    }
  };

  return (
    <div id="profile" className="min-h-screen px-4 py-10 max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#153B67]/60 border border-[#6DD6E8]/25 text-[11px] font-space uppercase tracking-widest text-[#BFE8F2] mb-3">
          Campus Ambassador
        </span>
        <h1 className="text-3xl sm:text-5xl font-bold font-space text-[#F4F8FB]">All Tasks</h1>
      </div>

      <div className="summit-glass-deep rounded-3xl overflow-hidden">
        <div className="overflow-x-auto max-h-[65vh]">
          <table className="min-w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#153B67]/60 border-b border-[#BFE8F2]/15 text-xs font-space uppercase tracking-widest text-[#BFE8F2]">
                <th className="py-4 px-5">Title</th>
                <th className="py-4 px-5">Description</th>
                <th className="py-4 px-5">Points</th>
                <th className="py-4 px-5">Submit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#BFE8F2]/10 font-inter">
              {tasks.map((task) => (
                <tr key={task._id} className="hover:bg-[#153B67]/30 transition-colors">
                  <td className="py-4 px-5 text-[#F4F8FB] font-semibold align-top">
                    {task.title}
                  </td>
                  <td className="py-4 px-5 text-[#DCE5EC]/85 text-sm sm:text-base max-w-xl align-top">
                    <p className="whitespace-pre-line">{task.description}</p>
                  </td>
                  <td className="py-4 px-5 text-[#F4BD43] font-bold font-space align-top">
                    {task.points}
                  </td>
                  <td className="py-4 px-5 min-w-[220px] align-top">
                    {!submittedTasks.includes(task._id) && (
                      <input
                        type="text"
                        className="summit-input mb-2 text-sm"
                        placeholder="Google Drive link"
                        value={submissionLinks[task._id] || ''}
                        onChange={(e) => handleInputChange(task._id, e.target.value)}
                      />
                    )}
                    <button
                      onClick={() => handleSubmitTask(task._id)}
                      className={`w-full px-4 py-2.5 font-space font-semibold text-sm rounded-xl transition ${
                        submittedTasks.includes(task._id)
                          ? 'bg-[#153B67]/60 text-[#BFE8F2] border border-[#6DD6E8]/30 cursor-not-allowed'
                          : 'summit-btn-primary'
                      }`}
                      disabled={submittedTasks.includes(task._id) || !submissionLinks[task._id]}
                    >
                      {submittedTasks.includes(task._id) ? 'Submitted' : 'Submit Task'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex justify-center gap-4 mt-8">
        <a href="/ca/profile" className="summit-btn-secondary px-5 py-2.5 text-sm">
          Visit Profile
        </a>
        <a href="/ca/leaderboard" className="summit-btn-secondary px-5 py-2.5 text-sm">
          Visit Leaderboard
        </a>
      </div>
    </div>
  );
};

export default TasksList;
