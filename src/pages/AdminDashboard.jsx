import { useEffect, useState } from 'react';
import api from '../services/api';
import { toast } from 'react-toastify';
import { Users, Image as ImageIcon, Trash2, Ban, CheckCircle } from 'lucide-react';

export default function AdminDashboard() {
    const [activeTab, setActiveTab] = useState('users');
    const [users, setUsers] = useState([]);
    const [images, setImages] = useState([]);

    useEffect(() => {
        if (activeTab === 'users') fetchUsers();
        if (activeTab === 'images') fetchImages();
    }, [activeTab]);

    const fetchUsers = async () => {
        try {
            const res = await api.get('/admin/users');
            setUsers(res.data);
        } catch (error) {
            toast.error('Failed to fetch users');
        }
    };

    const fetchImages = async () => {
        try {
            const res = await api.get('/admin/images');
            setImages(res.data);
        } catch (error) {
            toast.error('Failed to fetch images');
        }
    };

    const toggleBlockUser = async (id, isActive) => {
        try {
            await api.put(`/admin/users/${isActive ? 'block' : 'unblock'}/${id}`);
            setUsers(users.map(u => u.id === id ? { ...u, active: !isActive } : u));
            toast.success(`User ${isActive ? 'blocked' : 'unblocked'}`);
        } catch (error) {
            toast.error('Action failed');
        }
    };

    const deleteUser = async (id) => {
        if (!window.confirm('Delete user? This cannot be undone.')) return;
        try {
            await api.delete(`/admin/users/${id}`);
            setUsers(users.filter(u => u.id !== id));
            toast.success('User deleted');
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    const deleteImage = async (id) => {
        if (!window.confirm('Delete image?')) return;
        try {
            await api.delete(`/admin/images/${id}`);
            setImages(images.filter(i => i.id !== id));
            toast.success('Image deleted');
        } catch (error) {
            toast.error('Delete failed');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex space-x-4 border-b border-gray-200 pb-1">
                <button
                    onClick={() => setActiveTab('users')}
                    className={`pb-3 px-4 font-medium transition-colors relative ${activeTab === 'users' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <div className="flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        Users
                    </div>
                    {activeTab === 'users' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full" />
                    )}
                </button>
                <button
                    onClick={() => setActiveTab('images')}
                    className={`pb-3 px-4 font-medium transition-colors relative ${activeTab === 'images' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
                        }`}
                >
                    <div className="flex items-center">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        All Images
                    </div>
                    {activeTab === 'images' && (
                        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-600 rounded-t-full" />
                    )}
                </button>
            </div>

            {activeTab === 'users' && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600">User</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Role</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Status</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-gray-900">{user.name}</div>
                                        <div className="text-sm text-gray-500">{user.email}</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-block px-2 py-1 rounded-md text-xs font-medium ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2 py-1 rounded-md text-xs font-medium ${user.active ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                            }`}>
                                            {user.active ? 'Active' : 'Blocked'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right space-x-2">
                                        <button
                                            onClick={() => toggleBlockUser(user.id, user.active)}
                                            className={`p-2 rounded-lg transition-colors ${user.active ? 'text-orange-500 hover:bg-orange-50' : 'text-green-500 hover:bg-green-50'
                                                }`}
                                            title={user.active ? 'Block' : 'Unblock'}
                                        >
                                            {user.active ? <Ban className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                                        </button>
                                        <button
                                            onClick={() => deleteUser(user.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                            title="Delete"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {activeTab === 'images' && (
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <table className="w-full text-left">
                        <thead className="bg-gray-50 border-b border-gray-100">
                            <tr>
                                <th className="px-6 py-4 font-semibold text-gray-600">ID</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Type</th>
                                <th className="px-6 py-4 font-semibold text-gray-600">Size (Before/After)</th>
                                <th className="px-6 py-4 font-semibold text-gray-600 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {images.map((img) => (
                                <tr key={img.id} className="hover:bg-gray-50 transition-colors">
                                    <td className="px-6 py-4 text-gray-600">#{img.id}</td>
                                    <td className="px-6 py-4">
                                        <span className="inline-block px-2 py-1 rounded-md text-xs font-medium bg-gray-100 text-gray-600">
                                            {img.type || 'UPLOAD'}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-gray-600">
                                        {(img.sizeBefore / 1024).toFixed(1)}KB / {(img.sizeAfter / 1024).toFixed(1)}KB
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => deleteImage(img.id)}
                                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
