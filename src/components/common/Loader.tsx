import React, { useEffect, useState } from 'react';
import { useRPP } from '../../context/RPPContext';

export const Loader: React.FC = () => {
  const { loadingMessage } = useRPP();
  const [displayedMessage, setDisplayedMessage] = useState('');

  useEffect(() => {
    if (loadingMessage) {
      setDisplayedMessage('');
      let i = 0;
      const interval = setInterval(() => {
        setDisplayedMessage(prev => prev + loadingMessage[i++]);
        if (i >= loadingMessage.length) clearInterval(interval);
      }, 12000 / loadingMessage.length); // 12000ms duration per the original script
      
      return () => clearInterval(interval);
    } else {
      setDisplayedMessage('');
    }
  }, [loadingMessage]);

  if (!loadingMessage) return null;

  return (
    <div id="fullscreen-loader" className="fixed inset-0 bg-white bg-opacity-95 z-[1000] flex flex-col items-center justify-center text-center">
      <div className="loader-spinner"></div>
      <div id="loader-text-container" className="text-xl font-semibold text-primary-color min-h-[2rem] max-w-[80%]">
        {displayedMessage}
      </div>
    </div>
  );
};
