import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Blocks, List, PlaySquare, LogOut, Menu, X, User } from 'lucide-react';
import { useState } from 'react';

const MainLayout = ({ setAuth }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuth(false);
    navigate('/');
  };

  const navItems = [
    { name: 'Dashboard', path: '/app', icon: <LayoutDashboard size={18} /> },
    { name: 'API Builder', path: '/app/builder', icon: <Blocks size={18} /> },
    { name: 'My APIs', path: '/app/apis', icon: <List size={18} /> },
    { name: 'Tester', path: '/app/tester', icon: <PlaySquare size={18} /> },
  ];

  return (
    <div className="flex h-screen bg-darker overflow-hidden font-sans">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 bg-card border-r border-border w-64 transform transition-transform duration-300 ease-in-out z-50 flex flex-col 
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0`}>
        
        {/* Brand */}
        <div className="flex items-center justify-between h-16 px-6 border-b border-border">
          <span className="text-lg font-bold text-white flex items-center gap-2 tracking-tight">
            <div className="bg-primary/20 p-1.5 rounded-md">
               <Blocks className="text-primary" size={20} />
            </div>
            BaseAPI
          </span>
          <button className="md:hidden text-textMuted hover:text-white transition-colors" onClick={() => setSidebarOpen(false)}>
            <X size={20} />
          </button>
        </div>
        
        {/* Nav Links */}
        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          <p className="px-4 text-xs font-semibold text-textMuted uppercase tracking-wider mb-4 mt-2">Menu</p>
          {navItems.map((item) => {
            const isActive = location.pathname === item.path || (item.path !== '/app' && location.pathname.startsWith(item.path));
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-md text-sm font-medium transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary/10 text-primary' 
                    : 'text-textMuted hover:bg-white/5 hover:text-white'
                }`}
              >
                <div className={`${isActive ? 'text-primary' : 'text-textMuted'}`}>{item.icon}</div>
                {item.name}
              </Link>
            )
          })}
        </nav>

        {/* User Profile & Logout */}
        <div className="p-4 border-t border-border bg-darker/50">
          <div className="flex items-center gap-3 px-2 mb-4">
             <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                {user?.name?.charAt(0)?.toUpperCase() || 'U'}
             </div>
             <div className="flex flex-col truncate">
                <span className="text-sm font-semibold text-white truncate">{user.name}</span>
                <span className="text-xs text-textMuted truncate">{user.email}</span>
             </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 w-full text-left text-sm font-medium text-textMuted hover:bg-red-500/10 hover:text-red-400 rounded-md transition-colors"
          >
            <LogOut size={16} />
            Sign out
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col h-full min-w-0 bg-dark">
        {/* Mobile Header */}
        <header className="h-16 flex items-center justify-between px-6 border-b border-border bg-card md:hidden sticky top-0 z-30">
          <button className="text-textMuted hover:text-white" onClick={() => setSidebarOpen(true)}>
            <Menu size={20} />
          </button>
          <span className="font-semibold text-sm tracking-tight text-white flex items-center gap-2">
            <Blocks className="text-primary" size={16}/> BaseAPI
          </span>
          <div className="w-5" />
        </header>
        
        {/* Page Content */}
        <div className="flex-1 overflow-auto relative">
          <div className="p-4 md:p-8 max-w-7xl mx-auto w-full pb-24">
             <Outlet />
          </div>
        </div>
      </main>
    </div>
  );
};

export default MainLayout;
