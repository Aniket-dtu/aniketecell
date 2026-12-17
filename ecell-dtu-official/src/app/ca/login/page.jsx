'use client';
import { Suspense, useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';

const ComponentLogin = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
      const response = await axios.post('https://ecell-orcin.vercel.app/user/', formData, {
        headers: {
          'Content-Type': 'application/json',
        },
        withCredentials: true,
      });
      if (response.status === 200) {
        router.push('/ca/profile');
      }
    } catch (error) {
      console.error('Error during login', error);
      const err = error?.response?.data?.message || 'Login failed, please try again.';
      alert(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="loginpage" className="font-inter min-h-[82vh] flex items-center justify-center px-4 py-12">
      <div className="summit-glass-deep rounded-3xl p-8 sm:p-10 w-full max-w-md">
        <div className="text-center mb-8">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#153B67]/60 border border-[#6DD6E8]/25 text-[11px] font-space uppercase tracking-widest text-[#BFE8F2] mb-3">
            Campus Ambassador
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold font-space text-[#F4F8FB]">Login</h1>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Email:
            </label>
            <input
              type="email"
              name="email"
              id="email"
              placeholder="you@college.edu"
              value={formData.email}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#BFE8F2] mb-1.5">
              Password:
            </label>
            <input
              type="password"
              name="password"
              id="password"
              placeholder="••••••••"
              value={formData.password}
              onChange={handleChange}
              className="summit-input"
              required
            />
          </div>
          <button
            type="submit"
            className="summit-btn-primary w-full py-3 text-base"
            disabled={loading}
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
                Logging in...
              </div>
            ) : (
              'Login'
            )}
          </button>
        </form>

        <div className="text-sm text-[#DCE5EC]/80 text-center pt-6">
          <a href="/ca/register" className="hover:text-[#F4BD43] underline underline-offset-4 transition-colors">
            Not registerd? register Now
          </a>
        </div>
      </div>
    </div>
  );
};

const Login = () => {
  return (
    <Suspense fallback={<div className="text-center py-20 text-[#BFE8F2]">loading ...</div>}>
      <ComponentLogin />
    </Suspense>
  );
};

export default Login;
