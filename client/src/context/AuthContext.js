import React, { createContext, useState, useEffect } from 'react';
import * as api from '../api'; // Your API functions

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // Handle initial load

  useEffect(() => {
    // Check local storage for user info on initial load
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
          setUser(JSON.parse(storedUser));
      } catch(e) {
          console.error("Error parsing stored user data", e);
          localStorage.removeItem('user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    try {
      const { data } = await api.login({ email, password });
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      return data; // Return user data on success
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      throw error; // Re-throw error to be caught in component
    }
  };

  const register = async (formData) => {
    try {
      const { data } = await api.register(formData);
      localStorage.setItem('user', JSON.stringify(data));
      setUser(data);
      return data;
    } catch (error) {
      console.error('Registration failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    // Maybe redirect here or let component handle redirect
  };

  return (
    <AuthContext.Provider value={{ user, setUser, login, register, logout, loading }}>
      {!loading && children} {/* Render children only when loading is false */}
    </AuthContext.Provider>
  );
};

export default AuthContext;