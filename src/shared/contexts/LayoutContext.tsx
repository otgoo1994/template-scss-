import { createContext, useContext, useState } from 'react';

const LoaderContext = createContext({
  isScreenLoading: false,
  setScreenLoading: (loading: boolean) => {},
  title: '',
  setTitle: (title: string) => {},
  isCollapse: false,
  setIsCollapse: (state: boolean) => {},
});

export const LoaderProvider = ({ children }: { children: React.ReactNode }) => {
  const [isScreenLoading, setScreenLoading] = useState(false);
  const [isCollapse, setIsCollapse] = useState(false);
  const [title, setTitle] = useState('');

  return (
    <LoaderContext.Provider
      value={{
        isScreenLoading,
        setScreenLoading,
        title,
        setTitle,
        isCollapse,
        setIsCollapse,
      }}
    >
      {children}
    </LoaderContext.Provider>
  );
};

export const useLayout = () => useContext(LoaderContext);
