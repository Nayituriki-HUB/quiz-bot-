
import React, { createContext, useState, useEffect, useContext, ReactNode, useCallback } from 'react';
import { User } from '../types';

interface UserContextType {
  user: User | null;
  login: (email: string) => void;
  logout: () => void;
  upgradeToPro: () => void;
  isTrialActive: () => boolean;
  loading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const initialUser: User = {
  email: '',
  isLoggedIn: false,
  isPro: false,
  trialEndDate: null,
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('quizBotUser');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(initialUser);
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      setUser(initialUser);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateUserAndStorage = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('quizBotUser', JSON.stringify(updatedUser));
  };

  const login = (email: string) => {
    localStorage.removeItem('guestQuizCount'); // Clear guest data on login/signup
    
    const storedUser = localStorage.getItem('quizBotUser');
    if (storedUser) {
        const existingUser = JSON.parse(storedUser);
        if(existingUser.email === email) {
            updateUserAndStorage({ ...existingUser, isLoggedIn: true });
            return;
        }
    }

    const trialEndDate = new Date();
    trialEndDate.setDate(trialEndDate.getDate() + 7);
    const newUser: User = {
      email,
      isLoggedIn: true,
      isPro: false,
      trialEndDate: trialEndDate.toISOString(),
    };
    updateUserAndStorage(newUser);
  };

  const logout = () => {
    if (user) {
      updateUserAndStorage({ ...user, isLoggedIn: false });
    }
  };

  const upgradeToPro = () => {
    if (user) {
      updateUserAndStorage({ ...user, isPro: true, trialEndDate: null });
    }
  };

  const isTrialActive = useCallback(() => {
    if (!user || user.isPro || !user.trialEndDate) {
      return false;
    }
    return new Date() < new Date(user.trialEndDate);
  }, [user]);
  
  if (loading) {
    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-sky-500"></div>
        </div>
    );
  }

  return (
    <UserContext.Provider value={{ user, login, logout, upgradeToPro, isTrialActive, loading }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
