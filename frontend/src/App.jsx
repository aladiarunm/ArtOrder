import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Login              from './pages/Login';
import Register           from './pages/Register';
import CustomerDashboard  from './pages/CustomerDashboard';
import ArtistDashboard    from './pages/ArtistDashboard';
import AdminDashboard     from './pages/AdminDashboard';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/"         element={<Navigate to="/login" />} />
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="/customer" element={
            <ProtectedRoute role="CUSTOMER"><CustomerDashboard /></ProtectedRoute>
          }/>
          <Route path="/artist" element={
            <ProtectedRoute role="ARTIST"><ArtistDashboard /></ProtectedRoute>
          }/>
          <Route path="/admin" element={
            <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute>
          }/>

          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}