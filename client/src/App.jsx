import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import ApiBuilder from './pages/ApiBuilder';
import ApiList from './pages/ApiList';
import ApiTester from './pages/ApiTester';
import ApiDocs from './pages/ApiDocs';
import MainLayout from './layouts/MainLayout';
import { useState, useEffect } from 'react';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
    }
    setLoading(false);
  }, []);

  if (loading) return null;

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login setAuth={setIsAuthenticated} />} />
        <Route path="/register" element={<Register setAuth={setIsAuthenticated} />} />
        
        {/* Protected Routes inside MainLayout */}
        <Route path="/app" element={isAuthenticated ? <MainLayout setAuth={setIsAuthenticated} /> : <Navigate to="/login" />}>
          <Route index element={<Dashboard />} />
          <Route path="builder" element={<ApiBuilder />} />
          <Route path="apis" element={<ApiList />} />
          <Route path="tester" element={<ApiTester />} />
          <Route path="docs/:id" element={<ApiDocs />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
