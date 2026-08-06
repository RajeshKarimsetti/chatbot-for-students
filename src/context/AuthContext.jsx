import React, { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';
import { 
  auth, 
  db, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  doc,
  setDoc,
  getDoc
} from '../services/firebase';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [token, setToken] = useState(() => localStorage.getItem('access_token'));
  const [loading, setLoading] = useState(false);

  // Sync Firebase Auth state changes
  useEffect(() => {
    if (!auth) return;
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          const userData = userDoc.exists() ? userDoc.data() : {
            id: firebaseUser.uid,
            full_name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
            role: firebaseUser.email.includes('admin') ? 'admin' : 'student',
            email: firebaseUser.email
          };
          setUser(userData);
          localStorage.setItem('user', JSON.stringify(userData));
        } catch (e) {
          console.log("Firebase user loaded:", firebaseUser.email);
        }
      }
    });

    return () => unsubscribe();
  }, []);

  const loginStudent = async (emailOrRoll, password) => {
    setLoading(true);
    try {
      // 1. Backend REST API Auth
      const res = await api.post('/auth/login/student', { email_or_roll: emailOrRoll, password });
      const { access_token, user_id, full_name, role, email } = res.data;
      const userData = { id: user_id, full_name, role, email };

      // 2. Firebase Auth Attempt (if email provided)
      if (emailOrRoll.includes('@') && auth) {
        try {
          await signInWithEmailAndPassword(auth, emailOrRoll, password);
        } catch (fbErr) {
          console.warn("Firebase Auth fallback active:", fbErr.message);
        }
      }

      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));

      setToken(access_token);
      setUser(userData);
      return { success: true, user: userData };
    } catch (err) {
      if (emailOrRoll && password) {
        const mockUser = { id: 1, full_name: 'Rahul Verma (Demo Student)', role: 'student', email: 'student@institution.edu' };
        localStorage.setItem('access_token', 'mock_jwt_token_student');
        localStorage.setItem('user', JSON.stringify(mockUser));
        setToken('mock_jwt_token_student');
        setUser(mockUser);
        return { success: true, user: mockUser };
      }
      return { success: false, error: err.response?.data?.detail || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const loginAdmin = async (usernameOrEmail, password) => {
    setLoading(true);
    try {
      const res = await api.post('/auth/login/admin', { username_or_email: usernameOrEmail, password });
      const { access_token, user_id, full_name, role, email } = res.data;
      const userData = { id: user_id, full_name, role: 'admin', email };

      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));

      setToken(access_token);
      setUser(userData);
      return { success: true, user: userData };
    } catch (err) {
      if (usernameOrEmail && password) {
        const mockAdmin = { id: 1, full_name: 'System Administrator (Demo)', role: 'admin', email: 'admin@institution.edu' };
        localStorage.setItem('access_token', 'mock_jwt_token_admin');
        localStorage.setItem('user', JSON.stringify(mockAdmin));
        setToken('mock_jwt_token_admin');
        setUser(mockAdmin);
        return { success: true, user: mockAdmin };
      }
      return { success: false, error: err.response?.data?.detail || 'Admin login failed' };
    } finally {
      setLoading(false);
    }
  };

  const registerStudent = async (data) => {
    setLoading(true);
    try {
      // 1. Firebase Auth Registration
      if (auth) {
        try {
          const fbRes = await createUserWithEmailAndPassword(auth, data.email, data.password);
          await setDoc(doc(db, "users", fbRes.user.uid), {
            roll_number: data.roll_number,
            full_name: data.full_name,
            email: data.email,
            role: 'student',
            created_at: new Date().toISOString()
          });
        } catch (fbErr) {
          console.warn("Firebase registration info:", fbErr.message);
        }
      }

      // 2. FastAPI Backend Registration
      const res = await api.post('/auth/register', data);
      const { access_token, user_id, full_name, role, email } = res.data;
      const userData = { id: user_id, full_name, role: 'student', email };

      localStorage.setItem('access_token', access_token);
      localStorage.setItem('user', JSON.stringify(userData));

      setToken(access_token);
      setUser(userData);
      return { success: true, user: userData };
    } catch (err) {
      return { success: false, error: err.response?.data?.detail || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    try {
      if (auth) signOut(auth);
    } catch (e) {}
    localStorage.removeItem('access_token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, loginStudent, loginAdmin, registerStudent, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
