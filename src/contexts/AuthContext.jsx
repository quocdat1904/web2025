import React, { createContext, useState, useEffect, useContext } from 'react';
import { useToast } from '@/components/ui/use-toast';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    const storedUser = localStorage.getItem('ketnoivietnam-user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Failed to parse user from localStorage', error);
        localStorage.removeItem('ketnoivietnam-user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = { id: '1', email: email, name: 'Người dùng Demo' };
    localStorage.setItem('ketnoivietnam-user', JSON.stringify(mockUser));
    setUser(mockUser);
    
    toast({
      title: 'Đăng nhập thành công!',
      description: `Chào mừng trở lại, ${mockUser.name}!`,
    });
    
    setLoading(false);
    return { user: mockUser, error: null };
  };
  
  const register = async (email, password) => {
    setLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = { id: '1', email: email, name: 'Người dùng Mới' };
    localStorage.setItem('ketnoivietnam-user', JSON.stringify(mockUser));
    setUser(mockUser);
    
    toast({
      title: 'Đăng ký thành công!',
      description: `Chào mừng bạn đến với KetNoiVietnam, ${mockUser.name}!`,
    });
    
    setLoading(false);
    return { user: mockUser, error: null };
  };

  const logout = () => {
    localStorage.removeItem('ketnoivietnam-user');
    setUser(null);
    toast({
      title: 'Đã đăng xuất',
      description: 'Hẹn gặp lại bạn!',
    });
  };

  const value = {
    user,
    loading,
    login,
    logout,
    register,
  };

  return <AuthContext.Provider value={value}>{!loading && children}</AuthContext.Provider>;
};