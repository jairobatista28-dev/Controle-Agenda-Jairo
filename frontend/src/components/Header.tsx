import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { LogOut, Calendar, Users, BarChart3 } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/dashboard" className="flex items-center gap-2">
          <div className="bg-blue-600 text-white p-2 rounded-lg">
            <Calendar size={24} />
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-900">Controle Agenda</h1>
            <p className="text-xs text-gray-500">Sistema de Reuniões</p>
          </div>
        </Link>

        <nav className="flex items-center gap-6">
          <Link to="/dashboard" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
            <BarChart3 size={20} />
            <span>Dashboard</span>
          </Link>
          <Link to="/meetings" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Calendar size={20} />
            <span>Reuniões</span>
          </Link>
          <Link to="/weekly" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors">
            <Users size={20} />
            <span>Agenda Semanal</span>
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="font-medium text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-600 hover:text-red-600 transition-colors p-2 hover:bg-gray-100 rounded-lg"
            title="Sair"
          >
            <LogOut size={20} />
          </button>
        </div>
      </div>
    </header>
  );
};
