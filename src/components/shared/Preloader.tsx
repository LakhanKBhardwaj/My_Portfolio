import React, { FC, useEffect, useState } from 'react'

export const Preloader: FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    const finishTimer = setTimeout(() => {
      onFinish();
    }, 1500);

    return () => {
      clearTimeout(loadTimer);
      clearTimeout(finishTimer);
    };
  }, [onFinish]);

  return (
   <div className={`loader-wrapper ${isLoaded ? "loaded" : ""}`}>
      <div className='loader'></div>
      <div className='loader-section section-left'></div>
      <div className='loader-section section-right'></div>
   </div>
  );
}