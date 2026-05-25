/* eslint-disable react-hooks/exhaustive-deps */
import { useEffect, useRef } from 'react';

interface InfiniteScrollProps {
  loadMore: any;
}

export const InfiniteScroll = ({ loadMore }: InfiniteScrollProps) => {
  const sentinelRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          loadMore();
        }
      },
      {
        rootMargin: '100px', 
      },
    );

    if (sentinelRef.current) {
      observer.observe(sentinelRef.current);
    }

    return () => {
      if (sentinelRef.current) {
        observer.unobserve(sentinelRef.current);
      }
    };
  }, [loadMore]);

  return <div ref={sentinelRef} style={{ height: 1 }} />;
};
