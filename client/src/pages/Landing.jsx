import { Link } from 'react-router-dom';
import { Blocks, Zap, Shield, Database, ArrowRight, Code, Terminal, Layers } from 'lucide-react';

const Landing = () => {
  return (
    <div className="min-h-screen bg-darker text-white font-sans selection:bg-primary/30">
      
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 glass-panel border-b-0 border-x-0 border-t-0 bg-darker/80 backdrop-blur-md">
        <div className="flex items-center justify-between px-6 h-16 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 text-xl font-bold tracking-tight">
            <div className="bg-primary/20 p-1.5 rounded-lg">
               <Blocks className="text-primary" size={20} />
            </div>
            BaseAPI
          </div>
          <div className="flex items-center gap-6 text-sm font-medium">
            <Link to="/login" className="text-textMuted hover:text-white transition-colors">Sign In</Link>
            <Link to="/register" className="bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-lg transition-colors">
              Start Building
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="pt-32 pb-20 px-6 max-w-7xl mx-auto text-center relative">
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary text-xs font-semibold uppercase tracking-wider mb-8">
            <Zap size={14} /> The Developer Workspace
          </div>
          
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 leading-tight">
            Build REST APIs in <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
              Literal Seconds.
            </span>
          </h1>
          
          <p className="text-lg text-textMuted max-w-2xl mx-auto mb-10 leading-relaxed">
            Skip the backend setup. Define your data schema and get a production-ready CRUD endpoint immediately. Designed for modern frontend developers and rapid prototyping.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            <Link to="/register" className="w-full sm:w-auto bg-primary hover:bg-primaryHover text-white px-8 py-3.5 rounded-lg font-semibold text-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] flex items-center justify-center gap-2">
              Start For Free <ArrowRight size={16} />
            </Link>
            <Link to="/login" className="w-full sm:w-auto bg-card hover:bg-cardHover border border-border text-white px-8 py-3.5 rounded-lg font-semibold text-sm transition-colors flex items-center justify-center gap-2">
              <Terminal size={16} /> View Dashboard
            </Link>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-3 gap-6 mt-32 text-left relative z-10">
          <div className="bg-card border border-border p-8 rounded-2xl hover:border-border/80 transition-colors group">
            <div className="bg-dark p-3 w-fit rounded-lg border border-border mb-6 group-hover:border-primary/50 transition-colors">
              <Layers className="text-primary" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">Dynamic Collections</h3>
            <p className="text-sm text-textMuted leading-relaxed">Design your schema visually. Define fields, types, and required properties without writing a single Mongoose model.</p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl hover:border-border/80 transition-colors group">
            <div className="bg-dark p-3 w-fit rounded-lg border border-border mb-6 group-hover:border-blue-500/50 transition-colors">
              <Code className="text-blue-500" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">Instant CRUD Routes</h3>
            <p className="text-sm text-textMuted leading-relaxed">Fully functional GET, POST, PUT, and DELETE endpoints are generated and active immediately upon creation.</p>
          </div>

          <div className="bg-card border border-border p-8 rounded-2xl hover:border-border/80 transition-colors group">
            <div className="bg-dark p-3 w-fit rounded-lg border border-border mb-6 group-hover:border-purple-500/50 transition-colors">
              <Shield className="text-purple-500" size={24} />
            </div>
            <h3 className="text-lg font-semibold mb-2 text-white">Built-in Validation</h3>
            <p className="text-sm text-textMuted leading-relaxed">Incoming request bodies are automatically sanitized and validated against your exact specifications.</p>
          </div>
        </div>

        {/* Code Preview Section */}
        <div className="mt-24 rounded-2xl border border-border overflow-hidden bg-card text-left">
           <div className="flex items-center gap-2 px-4 py-3 bg-dark border-b border-border">
              <div className="flex gap-1.5">
                 <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                 <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
              </div>
              <span className="ml-2 text-xs font-mono text-textMuted">client.js</span>
           </div>
           <div className="p-6 overflow-x-auto text-sm font-mono leading-relaxed">
             <span className="text-blue-400">const</span> response = <span className="text-purple-400">await</span> fetch(<span className="text-green-400">'https://api.base.dev/live/movies'</span>, {'{\n'}
             {'  '}method: <span className="text-green-400">'POST'</span>,{'\n'}
             {'  '}headers: {'{'} <span className="text-green-400">'Content-Type'</span>: <span className="text-green-400">'application/json'</span> {'}'},{'\n'}
             {'  '}body: <span className="text-blue-400">JSON</span>.stringify({'{\n'}
             {'    '}title: <span className="text-green-400">"Inception"</span>,{'\n'}
             {'    '}rating: <span className="text-orange-400">9</span>{'\n'}
             {'  }'}){'\n'}
             {'}'});{'\n'}
             {'\n'}
             <span className="text-blue-400">const</span> data = <span className="text-purple-400">await</span> response.json();{'\n'}
             <span className="text-textMuted">// Instant backend magic!</span>
           </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="border-t border-border bg-card py-8 text-center text-sm text-textMuted">
         <p>© {new Date().getFullYear()} BaseAPI Generator. Designed for Modern Developers.</p>
      </footer>
    </div>
  );
};

export default Landing;
