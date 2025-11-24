import { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';
import api from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Check expiry
                if (decoded.exp * 1000 < Date.now()) {
                    logout();
                } else {
                    // We can fetch profile here if needed, or just trust token
                    // For now, let's assume token has role or we fetch profile
                    // The backend returns role in login response, but we might refresh
                    // Let's fetch profile to be safe or just use decoded sub
                    setUser({ email: decoded.sub, role: decoded.role || 'USER' }); // Assuming role is in token claims or we need to fetch it.
                    // My JwtService puts subject as email. It doesn't put role by default unless I added it.
                    // I should check JwtService. I didn't add role to claims.
                    // I should probably fetch profile.
                    fetchProfile();
                }
            } catch (e) {
                logout();
            }
        } else {
            setLoading(false);
        }
    }, []);

    const fetchProfile = async () => {
        try {
            const res = await api.get('/user/profile');
            setUser(res.data);
        } catch (e) {
            logout();
        } finally {
            setLoading(false);
        }
    };

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        localStorage.setItem('token', res.data.token);
        setUser({ name: res.data.name, role: res.data.role, email }); // Optimistic set
        navigate(res.data.role === 'ADMIN' ? '/admin' : '/dashboard');
    };

    const register = async (name, email, password) => {
        const res = await api.post('/auth/register', { name, email, password });
        localStorage.setItem('token', res.data.token);
        setUser({ name: res.data.name, role: res.data.role, email });
        navigate('/dashboard');
    };

    const logout = () => {
        localStorage.removeItem('token');
        setUser(null);
        navigate('/login');
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
