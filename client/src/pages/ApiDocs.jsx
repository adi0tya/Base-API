import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Check, Copy, CheckCircle2 } from 'lucide-react';
import api from '../services/api';

const ApiDocs = () => {
  const { id } = useParams();
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [copiedKey, setCopiedKey] = useState(null);

  useEffect(() => {
    const fetchApi = async () => {
      try {
         const { data } = await api.get(`/configs/${id}`);
         setConfig(data);
      } catch (error) {
         console.error(error);
      } finally {
         setLoading(false);
      }
    };
    fetchApi();
  }, [id]);

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  if (loading) return <div className="text-sm text-textMuted animate-pulse">Loading documentation...</div>;
  if (!config) return <div className="text-sm text-red-500">API not found.</div>;

  const backendBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const baseUrl = `${backendBaseUrl}/api/live/${config.collectionName}`;

  const endpoints = [
    { method: 'GET', path: '/', desc: 'Retrieve all records', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
    { method: 'GET', path: '/:id', desc: 'Retrieve a specific record', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20' },
    { method: 'POST', path: '/', desc: 'Create a new record', color: 'text-green-400 bg-green-400/10 border-green-400/20' },
    { method: 'PUT', path: '/:id', desc: 'Update an existing record', color: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20' },
    { method: 'DELETE', path: '/:id', desc: 'Delete a record permanently', color: 'text-red-400 bg-red-400/10 border-red-400/20' }
  ].filter(ep => config.methods.includes(ep.method));

  const examplePayload = {};
  config.fields.forEach(f => {
    if (f.type === 'string') examplePayload[f.name] = "example_string";
    if (f.type === 'number') examplePayload[f.name] = 0;
    if (f.type === 'boolean') examplePayload[f.name] = true;
    if (f.type === 'date') examplePayload[f.name] = new Date().toISOString();
  });

  const fetchCode = `fetch('${baseUrl}', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify(${JSON.stringify(examplePayload, null, 2)})
})
.then(res => res.json())
.then(data => console.log(data));`;

  const axiosCode = `import axios from 'axios';

axios.post('${baseUrl}', ${JSON.stringify(examplePayload, null, 2)})
  .then(res => console.log(res.data))
  .catch(err => console.error(err));`;

  return (
    <div className="w-full max-w-5xl mx-auto pb-16 font-sans">
      <Link to="/app/apis" className="inline-flex items-center gap-2 text-textMuted hover:text-white mb-8 transition-colors text-sm font-medium">
        <ArrowLeft size={16} /> Back to Collections
      </Link>
      
      <div className="mb-12 border-b border-border pb-8">
        <h1 className="text-3xl font-bold text-white mb-3 tracking-tight">{config.name} API</h1>
        <div className="flex items-center gap-3">
           <span className="text-sm font-semibold text-textMuted uppercase tracking-wider">Base URL</span>
           <div className="flex items-center bg-dark border border-border rounded-md overflow-hidden">
              <span className="font-mono text-sm text-primary px-3 py-1.5">{baseUrl}</span>
              <button 
                onClick={() => copyToClipboard(baseUrl, 'base')}
                className="px-3 py-1.5 bg-card hover:bg-white/5 border-l border-border transition-colors text-textMuted hover:text-white"
              >
                {copiedKey === 'base' ? <CheckCircle2 size={16} className="text-primary"/> : <Copy size={16} />}
              </button>
           </div>
        </div>
      </div>

      <div className="space-y-12">
         {/* Endpoints Section */}
         <section>
            <h2 className="text-xl font-bold text-white tracking-tight mb-4">Endpoints</h2>
            <div className="grid gap-4">
               {endpoints.map((ep, i) => (
                  <div key={i} className="bg-card border border-border rounded-lg p-4 flex flex-col md:flex-row gap-4 justify-between md:items-center hover:border-gray-600 transition-colors">
                     <div>
                       <div className="flex items-center gap-3 mb-2">
                          <span className={`px-2.5 py-1 text-[11px] font-bold font-mono rounded border ${ep.color}`}>
                             {ep.method}
                          </span>
                          <span className="font-mono text-sm text-gray-300 font-semibold">{ep.path}</span>
                       </div>
                       <p className="text-sm text-textMuted">{ep.desc}</p>
                     </div>
                     <button
                        onClick={() => copyToClipboard(`${baseUrl}${ep.path === '/' ? '' : ep.path}`, `ep-${i}`)}
                        className="text-textMuted hover:text-white p-2 self-start md:self-auto transition-colors"
                        title="Copy endpoint"
                     >
                        {copiedKey === `ep-${i}` ? <CheckCircle2 size={18} className="text-green-500" /> : <Copy size={18} />}
                     </button>
                  </div>
               ))}
            </div>
         </section>

         {/* Schema Section */}
         <section>
            <h2 className="text-xl font-bold text-white tracking-tight mb-4">Schema Definition</h2>
            <div className="bg-card border border-border rounded-lg overflow-hidden">
               <table className="w-full text-left text-sm text-gray-300">
                  <thead className="bg-dark/80 text-xs uppercase tracking-wider text-textMuted border-b border-border">
                     <tr>
                        <th className="px-6 py-4 font-semibold">Field Name</th>
                        <th className="px-6 py-4 font-semibold">Type</th>
                        <th className="px-6 py-4 font-semibold text-right">Required</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                     {config.fields.map((f, i) => (
                        <tr key={i} className="hover:bg-dark/30 transition-colors">
                           <td className="px-6 py-4 font-mono text-primary font-semibold">{f.name}</td>
                           <td className="px-6 py-4">
                              <span className="px-2 py-1 bg-white/5 border border-white/10 rounded text-xs font-mono">
                                 {f.type}
                              </span>
                           </td>
                           <td className="px-6 py-4 text-right">
                              {f.required ? (
                                <span className="inline-flex items-center gap-1 text-red-400 text-xs font-semibold">
                                  <div className="w-1.5 h-1.5 rounded-full bg-red-400"></div> Yes
                                </span>
                              ) : (
                                <span className="text-textMuted text-xs">No</span>
                              )}
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </section>

         {/* Integration Section */}
         {config.methods.includes('POST') && (
         <section>
            <h2 className="text-xl font-bold text-white tracking-tight mb-4">Integration Examples</h2>
            <div className="grid lg:grid-cols-2 gap-6">
              <div className="bg-card border border-border rounded-xl flex flex-col overflow-hidden">
                 <div className="bg-dark/80 px-4 py-3 border-b border-border flex justify-between items-center">
                    <span className="text-sm font-semibold text-white">JavaScript Fetch</span>
                    <button
                       onClick={() => copyToClipboard(fetchCode, 'fetch')}
                       className="text-textMuted hover:text-white flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider transition-colors"
                    >
                       {copiedKey === 'fetch' ? <><CheckCircle2 size={14} className="text-primary" /> Copied</> : <><Copy size={14} /> Copy</>}
                    </button>
                 </div>
                 <pre className="p-5 text-[13px] text-[#a5d6ff] font-mono overflow-auto bg-[#0d0d0d] flex-1">
                    <code>{fetchCode}</code>
                 </pre>
              </div>

              <div className="bg-card border border-border rounded-xl flex flex-col overflow-hidden">
                 <div className="bg-dark/80 px-4 py-3 border-b border-border flex justify-between items-center">
                    <span className="text-sm font-semibold text-white">Axios</span>
                    <button
                       onClick={() => copyToClipboard(axiosCode, 'axios')}
                       className="text-textMuted hover:text-white flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider transition-colors"
                    >
                       {copiedKey === 'axios' ? <><CheckCircle2 size={14} className="text-primary" /> Copied</> : <><Copy size={14} /> Copy</>}
                    </button>
                 </div>
                 <pre className="p-5 text-[13px] text-[#a5d6ff] font-mono overflow-auto bg-[#0d0d0d] flex-1">
                    <code>{axiosCode}</code>
                 </pre>
              </div>
            </div>
         </section>
         )}
      </div>
    </div>
  );
};

export default ApiDocs;
