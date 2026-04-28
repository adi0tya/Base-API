import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Blocks, ArrowRight } from 'lucide-react';

const Register = ({ setAuth }) => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await api.post('/auth/register', formData);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data));
      setAuth(true);
      navigate('/app');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to register');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-darker flex flex-col justify-center py-12 sm:px-6 lg:px-8 font-sans">
      <Link to="/" className="absolute top-6 left-6 flex items-center gap-2 text-textMuted hover:text-white transition-colors text-sm font-semibold">
         ← Back home
      </Link>
      
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex justify-center mb-6">
           <div className="bg-primary/20 p-2.5 rounded-xl border border-primary/20">
              <Blocks className="text-primary" size={32} />
           </div>
        </div>
        <h2 className="text-center text-3xl font-extrabold text-white tracking-tight">Create an account</h2>
        <p className="mt-2 text-center text-sm text-textMuted">
          Already have an account?{' '}
          <Link to="/login" className="font-semibold text-white hover:text-primary transition-colors underline underline-offset-4">
            Sign in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-card py-8 px-4 shadow-2xl sm:rounded-2xl sm:px-10 border border-border">
          <form className="space-y-5" onSubmit={handleSubmit}>
            {error && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-500 text-sm rounded-lg p-3 text-center font-medium">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-textMuted uppercase tracking-wide mb-2">Name</label>
              <input
                type="text"
                required
                className="w-full text-base"
                placeholder="Jane Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>
            
            <div>
              <label className="block text-xs font-semibold text-textMuted uppercase tracking-wide mb-2">Email address</label>
              <input
                type="email"
                required
                className="w-full text-base"
                placeholder="you@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-textMuted uppercase tracking-wide mb-2">Password</label>
              <input
                type="password"
                required
                className="w-full text-base"
                placeholder="••••••••"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              />
            </div>

            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center items-center gap-2 py-3 px-4 rounded-lg shadow-sm text-sm font-bold text-black bg-white hover:bg-gray-200 transition-all disabled:opacity-50"
              >
                {loading ? 'Creating account...' : <>Create Account <ArrowRight size={16} /></>}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
