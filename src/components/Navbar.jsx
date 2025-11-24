import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, Upload, History, LayoutDashboard, Settings } from 'lucide-react';

export default function Navbar() {
    const { user, logout } = useAuth();

    if (!user) return null;

    return (
        <nav className="bg-white shadow-sm border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                            RRR App
                        </Link>
                        <div className="hidden md:flex ml-10 space-x-8">
                            <Link to="/dashboard" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                                <LayoutDashboard className="w-4 h-4 mr-2" />
                                Dashboard
                            </Link>
                            <Link to="/upload" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                                <Upload className="w-4 h-4 mr-2" />
                                New Operation
                            </Link>
                            <Link to="/history" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                                <History className="w-4 h-4 mr-2" />
                                History
                            </Link>
                            {user.role === 'ADMIN' && (
                                <Link to="/admin" className="flex items-center text-gray-600 hover:text-blue-600 transition-colors">
                                    <Settings className="w-4 h-4 mr-2" />
                                    Admin
                                </Link>
                            )}
                        </div>
                    </div>
                    <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-500">Welcome, {user.name}</span>
                        <button
                            onClick={logout}
                            className="flex items-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors"
                        >
                            <LogOut className="w-4 h-4 mr-2" />
                            Logout
                        </button>
                    </div>
                </div>
            </div>
        </nav>
    );
}
