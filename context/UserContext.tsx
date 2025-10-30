
import React, { createContext, useState, useContext, ReactNode, useCallback } from 'react';
import { User } from '../types';

interface UserContextType {
  user: User;
  updateUser: (updates: Partial<User>) => void;
  calculateBmi: (height: number, weight: number) => number | null;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const initialUser: User = {
  name: null,
  height: null,
  weight: null,
  bmi: null,
  goals: {
    steps: 10000,
    calories: 2000,
  },
};

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User>(initialUser);

  const calculateBmi = useCallback((height: number, weight: number): number | null => {
      if (height > 0 && weight > 0) {
        const heightInMeters = height / 100;
        const bmi = weight / (heightInMeters * heightInMeters);
        return parseFloat(bmi.toFixed(1));
      }
      return null;
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    setUser(prevUser => {
        const newUser = { ...prevUser, ...updates };
        if (updates.height || updates.weight) {
            const newBmi = calculateBmi(newUser.height ?? 0, newUser.weight ?? 0);
            newUser.bmi = newBmi;
        }
        return newUser;
    });
  }, [calculateBmi]);

  return (
    <UserContext.Provider value={{ user, updateUser, calculateBmi }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = (): UserContextType => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
