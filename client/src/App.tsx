import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/useAuthStore';
import Login from './pages/Login'; // Login page
import Dashboard from './pages/Dashboard'; // Dashboard page
import Inbox from './pages/Inbox'; // Inbox page
import Sidebar from './components/Sidebar';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const token = useAuthStore((state) => state.token);
  if (!token) return <Navigate to="/login" replace />;
  return <div className="flex h-screen overflow-hidden"><Sidebar /><main className="flex-1 overflow-y-auto p-8">{children}</main></div>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/inbox" element={<ProtectedRoute><Inbox /></ProtectedRoute>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
