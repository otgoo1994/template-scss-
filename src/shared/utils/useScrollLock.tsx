import { useEffect } from 'react';

const useScrollLock = (isLocked: boolean) => {
  useEffect(() => {
    const { body } = document;
    const html = document.documentElement;
    if (isLocked) {
      body.style.overflow = 'hidden';
      html.style.overflow = 'hidden';
    }

    return () => {
      body.style.overflow = 'hidden auto';
      html.style.overflow = 'scroll';
    };
  }, [isLocked]);
};

export default useScrollLock;
