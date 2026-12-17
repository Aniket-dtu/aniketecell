'use client';
import React, { useState } from 'react';
import axios from 'axios';

const TaskForm = () => {
  const [task, setTask] = useState({
    title: '',
    description: '',
    points: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTask((prevTask) => ({
      ...prevTask,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('https://ecell-orcin.vercel.app/user/create-task', task);
      console.log('Task created:', response.data);
      alert('Task created successfully');
      setTask({ title: '', description: '', points: '' });
    } catch (error) {
      console.error('Error creating task:', error);
      alert('Error creating task');
    }
  };

  return (
    <div className="container mx-auto max-w-md px-4 py-12">
      <div className="summit-glass-deep rounded-3xl p-8">
        <h1 className="text-2xl font-bold font-space text-[#F4F8FB] mb-6 text-center">Create a New Task</h1>
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-[#BFE8F2] text-sm font-medium mb-1.5" htmlFor="title">
              Task Title
            </label>
            <input
              type="text"
              name="title"
              id="title"
              value={task.title}
              onChange={handleChange}
              placeholder="Enter task title"
              className="summit-input"
              required
            />
          </div>

          <div>
            <label className="block text-[#BFE8F2] text-sm font-medium mb-1.5" htmlFor="description">
              Task Description
            </label>
            <textarea
              name="description"
              id="description"
              value={task.description}
              onChange={handleChange}
              placeholder="Enter task description"
              className="summit-input"
              rows="4"
              required
            />
          </div>

          <div>
            <label className="block text-[#BFE8F2] text-sm font-medium mb-1.5" htmlFor="points">
              Points
            </label>
            <input
              type="number"
              name="points"
              id="points"
              value={task.points}
              onChange={handleChange}
              placeholder="Enter task points"
              className="summit-input"
              required
            />
          </div>

          <button type="submit" className="summit-btn-primary w-full py-3 text-base">
            Create Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default TaskForm;
