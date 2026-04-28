import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Code2, Trash2, Power, Search, PlaySquare, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const ApiList = () => {
  const [apis, setApis] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    const fetchApis = async () => {
      try {
        const { data } = await api.get('/configs');
        setApis(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchApis();
  }, []);

  const handleToggle = async (id) => {
    try {
      await api.put(`/configs/${id}/toggle`);
      setApis(apis.map(a => a._id === id ? { ...a, isActive: !a.isActive } : a));
    } catch (error) {
      console.error(error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this collection entirely? Data will remain in database but endpoint will be destroyed.')) {
      try {
        await api.delete(`/configs/${id}`);
        setApis(apis.filter(a => a._id !== id));
      } catch (error) {
        console.error(error);
      }
    }
  };

  const copyEndpoint = (collectionName, id) => {
    const backendBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const url = `${backendBaseUrl}/api/live/${collectionName}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredApis = apis.filter(api => 
    api.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    api.collectionName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-sm text-textMuted animate-pulse">Loading schemas...</div>;

  return (
    <div className="w-full">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-border pb-6">
        <div>
           <h1 className="text-2xl font-bold text-white tracking-tight mb-1">Collections</h1>
           <p className="text-sm text-textMuted">Manage your generated schemas and REST endpoints.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-textMuted" />
          </div>
          <input
            type="text"
            className="w-full pl-9 bg-dark border-border"
            placeholder="Search collections..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {filteredApis.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-border rounded-xl bg-card/30">
          <p className="text-sm text-textMuted mb-4">No collections found matching your criteria.</p>
          <Link to="/app/builder" className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-lg text-sm font-semibold transition-colors inline-flex">
            Create Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {filteredApis.map((config) => (
            <div key={config._id} className="bg-card border border-border rounded-xl flex flex-col overflow-hidden hover:border-gray-700 transition-colors">
              <div className="p-5 flex-1">
                <div className="flex justify-between items-start mb-3">
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white tracking-tight">{config.name}</h3>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider ${config.isActive ? 'bg-primary/10 text-primary' : 'bg-red-500/10 text-red-500'}`}>
                      {config.isActive ? 'Live' : 'Paused'}
                    </span>
                  </div>
                  
                  {/* Actions Dropdown / Icons */}
                  <div className="flex items-center gap-1">
                    <button 
                      onClick={() => handleToggle(config._id)}
                      className="p-1.5 rounded-md text-textMuted hover:bg-dark hover:text-white transition-colors"
                      title={config.isActive ? "Pause Endpoint" : "Activate Endpoint"}
                    >
                      <Power size={16} className={config.isActive ? "text-primary" : ""} />
                    </button>
                    <Link 
                      to={`/app/docs/${config._id}`}
                      className="p-1.5 rounded-md text-textMuted hover:bg-dark hover:text-white transition-colors"
                      title="Documentation"
                    >
                      <Code2 size={16} />
                    </Link>
                    <button 
                      onClick={() => handleDelete(config._id)}
                      className="p-1.5 rounded-md text-textMuted hover:bg-red-500/10 hover:text-red-400 transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
                
                {/* Endpoint Bar */}
                <div className="flex items-center gap-0 mt-4 bg-dark rounded-md border border-border overflow-hidden">
                   <div className="px-3 py-2 bg-border text-xs text-textMuted font-mono select-none">GET</div>
                   <div className="flex-1 px-3 py-2 text-xs font-mono text-gray-300 truncate">
                      /api/live/{config.collectionName}
                   </div>
                   <button 
                     onClick={() => copyEndpoint(config.collectionName, config._id)}
                     className="px-3 py-2 hover:bg-white/5 transition-colors text-textMuted hover:text-white border-l border-border"
                   >
                     {copiedId === config._id ? <CheckCircle2 size={14} className="text-primary" /> : <Copy size={14} />}
                   </button>
                </div>
              </div>
              
              <div className="bg-dark/50 px-5 py-3 border-t border-border flex justify-between items-center">
                 <div className="flex items-center gap-1.5 text-xs text-textMuted">
                    <span className="font-semibold">{config.fields.length}</span> Fields
                 </div>
                 <Link to="/app/tester" className="text-xs font-medium text-white hover:text-primary transition-colors flex items-center gap-1">
                    Test <PlaySquare size={12} />
                 </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ApiList;
