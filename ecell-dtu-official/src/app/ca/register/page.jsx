'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const Register = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    number: '',
    collegeCity: '',
    college: '',
    year: '',
    resume: '',
    suitability: '',
  });

  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post('https://ecell-orcin.vercel.app/user/register', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true,
      });
      if (response.status === 201) {
        alert('Registration successful!');
        router.push('/ca/login');
      }
    } catch (error) {
      console.error('Error during registration', error);
      alert('Registration failed, please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="loginpage" className="min-h-screen px-4 py-10 flex items-center justify-center">
      <div className="summit-glass-deep rounded-3xl p-7 sm:p-10 w-full max-w-4xl">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#153B67]/60 border border-[#6DD6E8]/25 text-[11px] font-space uppercase tracking-widest text-[#BFE8F2] mb-3">
            Campus Ambassador
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-space text-[#F4F8FB]">Register</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Name
            </label>
            <input
              type="text"
              name="username"
              id="username"
              placeholder="Enter your name"
              value={formData.username}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Email
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="number" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Phone Number
            </label>
            <input
              type="text"
              name="number"
              id="number"
              placeholder="Enter your phone number"
              value={formData.number}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="collegeCity" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              College City
            </label>
            <input
              type="text"
              name="collegeCity"
              id="collegeCity"
              placeholder="Enter your college city"
              value={formData.collegeCity}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="college" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              College Name
            </label>
            <input
              type="text"
              name="college"
              id="college"
              placeholder="Enter your college name"
              value={formData.college}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="year" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Year of Study
            </label>
            <input
              type="number"
              name="year"
              id="year"
              placeholder="i.e 1"
              value={formData.year}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="resume" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Resume (Optional)
            </label>
            <input
              type="text"
              name="resume"
              id="resume"
              placeholder="Enter the link to your resume"
              value={formData.resume}
              onChange={handleChange}
              className="summit-input"
            />
          </div>
          <div className="md:col-span-2">
            <label htmlFor="suitability" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              What makes you suitable for this role?
            </label>
            <textarea
              name="suitability"
              id="suitability"
              placeholder="Explain why you are suitable for this role"
              value={formData.suitability}
              onChange={handleChange}
              className="summit-input"
              rows="4"
              required
            />
          </div>
          <div className="md:col-span-2 flex justify-center pt-2">
            <button
              type="submit"
              disabled={loading}
              className="summit-btn-primary w-full sm:w-64 py-3.5 text-base"
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin h-5 w-5 text-[#080B10] mr-2"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 000 8v4a8 8 0 01-8-8z" />
                  </svg>
                  Registering...
                </div>
              ) : (
                'Register'
              )}
            </button>
          </div>
        </form>

        <div className="text-center pt-6">
          <a href="/ca/login" className="text-[#DCE5EC]/80 hover:text-[#F4BD43] text-sm sm:text-base underline underline-offset-4 transition-colors">
            Already registered? Login Now
          </a>
        </div>
      </div>
    </div>
  );
};

export default Register;
