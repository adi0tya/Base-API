import { useState, useEffect } from 'react';
import { Send, Clock, ChevronDown } from 'lucide-react';
import api from '../services/api'; 
import axios from 'axios'; 

const ApiTester = () => {
  const [method, setMethod] = useState('GET');
  const backendBaseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
  const [url, setUrl] = useState(`${backendBaseUrl}/api/live/`);
  const [reqBody, setReqBody] = useState('{\n  \n}');
  
  const [response, setResponse] = useState(null);
  const [status, setStatus] = useState(null);
  const [time, setTime] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apis, setApis] = useState([]);

  useEffect(() => {
    api.get('/configs').then(res => setApis(res.data)).catch(console.error);
  }, []);

  const handleSend = async () => {
    setLoading(true);
    setResponse(null);
    const start = Date.now();
    try {
      let parsedBody = undefined;
      if (['POST', 'PUT'].includes(method) && reqBody.trim()) {
        try {
          parsedBody = JSON.parse(reqBody);
        } catch (e) {
          setResponse('Error: Invalid JSON syntax');
          setStatus(400);
          setLoading(false);
          return;
        }
      }

      const res = await axios({
        method,
        url,
        data: parsedBody,
        headers: { 'Content-Type': 'application/json' }
      });

      setStatus(res.status);
      setResponse(JSON.stringify(res.data, null, 2));
    } catch (err) {
      setStatus(err.response?.status || 500);
      setResponse(JSON.stringify(err.response?.data || { error: err.message }, null, 2));
    } finally {
      setTime(Date.now() - start);
      setLoading(false);
    }
  };

  const methodColors = {
     GET: 'text-blue-400',
     POST: 'text-green-400',
     PUT: 'text-yellow-400',
     DELETE: 'text-red-400'
  };

  return (
    <div className="w-full h-[calc(100vh-6rem)] md:h-[calc(100vh-8rem)] flex flex-col font-sans">
      <div className="mb-6">
         <h1 className="text-2xl font-bold text-white tracking-tight">API Playground</h1>
         <p className="text-sm text-textMuted">Test your dynamic endpoints in real-time.</p>
      </div>
      
      {/* URL Bar */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="flex flex-1 rounded-lg border border-border bg-card overflow-hidden focus-within:ring-1 focus-within:ring-primary/50 focus-within:border-primary transition-all">
           <select 
             className={`bg-dark border-r border-border px-4 py-3 text-sm font-bold tracking-wider outline-none cursor-pointer ${methodColors[method]}`}
             value={method}
             onChange={(e) => setMethod(e.target.value)}
           >
             <option className="text-blue-400 font-bold" value="GET">GET</option>
             <option className="text-green-400 font-bold" value="POST">POST</option>
             <option className="text-yellow-400 font-bold" value="PUT">PUT</option>
             <option className="text-red-400 font-bold" value="DELETE">DELETE</option>
           </select>
           
           <input 
             type="text"
             className="flex-1 bg-transparent px-4 py-3 text-sm font-mono text-white outline-none w-full border-0 focus:ring-0"
             value={url}
             onChange={(e) => setUrl(e.target.value)}
             placeholder={`${backendBaseUrl}/api/live/endpoint`}
           />
        </div>
        
        <button 
          onClick={handleSend}
          disabled={loading}
          className="bg-white text-black hover:bg-gray-200 px-8 py-3 rounded-lg text-sm font-bold transition-colors flex items-center justify-center gap-2 disabled:opacity-50 shadow-sm shrink-0"
        >
          <Send size={16} /> {loading ? 'Sending...' : 'Send'}
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-6 flex-1 min-h-0">
        {/* Request Panel */}
        <div className="flex flex-col border border-border rounded-xl bg-card overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-dark/80 flex justify-between items-center h-12">
            <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">Request Body</span>
            {apis.length > 0 && (
               <div className="relative">
                 <select className="appearance-none bg-dark text-xs text-white border border-border rounded-md pl-3 pr-8 py-1.5 cursor-pointer outline-none focus:border-primary"
                   onChange={(e) => {
                     if(e.target.value) setUrl(`${backendBaseUrl}/api/live/${e.target.value}`);
                   }}
                 >
                   <option value="">Presets...</option>
                   {apis.map(a => <option key={a._id} value={a.collectionName}>/{a.collectionName}</option>)}
                 </select>
                 <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-textMuted pointer-events-none" />
               </div>
            )}
          </div>
          <textarea
            className="flex-1 w-full bg-transparent text-gray-300 font-mono text-sm p-4 resize-none outline-none border-0 focus:ring-0"
            value={reqBody}
            onChange={(e) => setReqBody(e.target.value)}
            disabled={!['POST', 'PUT'].includes(method)}
            spellCheck={false}
          />
        </div>

        {/* Response Panel */}
        <div className="flex flex-col border border-border rounded-xl bg-card overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-dark/80 flex justify-between items-center h-12">
            <span className="text-xs font-semibold text-textMuted uppercase tracking-wider">Response</span>
            <div className="flex gap-4 text-xs font-mono">
              {status && (
                 <span className={`px-2 py-0.5 rounded font-bold ${status >= 200 && status < 300 ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                   {status}
                 </span>
              )}
              {time !== null && (
                 <span className="text-textMuted flex items-center gap-1">
                   <Clock size={12}/> {time}ms
                 </span>
              )}
            </div>
          </div>
          <div className="flex-1 overflow-auto bg-[#0a0a0a] p-4 text-sm font-mono whitespace-pre-wrap text-[#a5d6ff]">
            {response || <span className="text-gray-600 italic">Hit send to view response...</span>}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ApiTester;
