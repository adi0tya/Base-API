import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Database, Activity, Cpu, Plus, ArrowRight } from 'lucide-react';
import api from '../services/api';

const Dashboard = () => {
  const [stats, setStats] = useState({ totalApis: 0, activeApis: 0, totalRequests: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/configs/stats');
        setStats(data);
      } catch (error) {
        console.error('Error fetching stats', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const user = JSON.parse(localStorage.getItem('user') || '{}');

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2 tracking-tight">Overview</h1>
          <p className="text-textMuted text-sm">Welcome back, {user.name}. Here's what's happening today.</p>
        </div>
        <Link 
          to="/app/builder" 
          className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-2 shadow-sm"
        >
          <Plus size={16} /> New API
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Database size={100} />
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-dark rounded-md border border-border text-textMuted">
              <Database size={18} />
            </div>
            <p className="text-textMuted text-sm font-medium">Total Collections</p>
          </div>
          <h3 className="text-3xl font-bold text-white tracking-tight">{loading ? '-' : stats.totalApis}</h3>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Activity size={100} />
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-dark rounded-md border border-border text-primary">
              <Activity size={18} />
            </div>
            <p className="text-textMuted text-sm font-medium">Active Endpoints</p>
          </div>
          <h3 className="text-3xl font-bold text-white tracking-tight">{loading ? '-' : stats.activeApis}</h3>
        </div>
        
        <div className="bg-card p-6 rounded-xl border border-border shadow-sm flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
             <Cpu size={100} />
          </div>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-dark rounded-md border border-border text-blue-500">
              <Cpu size={18} />
            </div>
            <p className="text-textMuted text-sm font-medium">Total Requests</p>
          </div>
          <h3 className="text-3xl font-bold text-white tracking-tight">{loading ? '-' : stats.totalRequests}</h3>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-sm font-semibold text-textMuted uppercase tracking-wider mb-4">Quick Links</h2>
      <div className="grid md:grid-cols-2 gap-4">
        <Link to="/app/apis" className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all flex justify-between items-center">
          <div>
             <h3 className="font-semibold text-white mb-1 text-sm">Manage Collections</h3>
             <p className="text-textMuted text-sm">View, edit, or delete existing schemas.</p>
          </div>
          <ArrowRight className="text-textMuted group-hover:text-primary transition-colors transform group-hover:translate-x-1" size={20} />
        </Link>
        <Link to="/app/tester" className="group bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-all flex justify-between items-center">
          <div>
             <h3 className="font-semibold text-white mb-1 text-sm">API Playground</h3>
             <p className="text-textMuted text-sm">Test and debug your endpoints instantly.</p>
          </div>
          <ArrowRight className="text-textMuted group-hover:text-primary transition-colors transform group-hover:translate-x-1" size={20} />
        </Link>
      </div>
    </div>
  );
};

export default Dashboard;
