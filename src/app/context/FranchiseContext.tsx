import { createContext, useContext, useState, ReactNode } from 'react';

interface FranchiseData {
  profile?: string;
  investment?: string;
  city?: string;
  name?: string;
  phone?: string;
}

interface FranchiseContextType {
  data: FranchiseData;
  updateData: (key: keyof FranchiseData, value: string) => void;
}

const FranchiseContext = createContext<FranchiseContextType | undefined>(undefined);

export function FranchiseProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<FranchiseData>({});

  const updateData = (key: keyof FranchiseData, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <FranchiseContext.Provider value={{ data, updateData }}>
      {children}
    </FranchiseContext.Provider>
  );
}

export function useFranchise() {
  const context = useContext(FranchiseContext);
  if (!context) {
    throw new Error('useFranchise must be used within FranchiseProvider');
  }
  return context;
}
