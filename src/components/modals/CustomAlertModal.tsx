import React from 'react';

export interface AlertData {
  isOpen: boolean;
  message: string;
  type: 'error' | 'warning' | 'success';
}

interface CustomAlertModalProps {
  alert: AlertData;
  onClose: () => void;
}

export const CustomAlertModal: React.FC<CustomAlertModalProps> = ({ alert, onClose }) => {
  if (!alert.isOpen) return null;

  let cleanMsg = alert.message;
  if (alert.message.includes('Error:')) {
    try {
      const match = alert.message.match(/Error:\s*(\{.*\})/);
      if (match) {
        const parsed = JSON.parse(match[1]);
        if (parsed.error && parsed.error.message) {
          cleanMsg = alert.message.replace(match[0], 'Error: ' + parsed.error.message);
        }
      }
    } catch (e) {}

    if (cleanMsg.length > 250) {
      cleanMsg = cleanMsg.substring(0, 250) + '... (pesan dipotong)';
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-[60]" onClick={onClose}>
      <div 
        className="bg-white rounded-lg p-6 max-w-sm w-full shadow-xl text-center flex flex-col items-center"
        onClick={e => e.stopPropagation()}
      >
        <div className="text-4xl mb-3">
          {alert.type === 'success' && <i className="fas fa-check-circle text-green-500"></i>}
          {alert.type === 'warning' && <i className="fas fa-exclamation-triangle text-yellow-500"></i>}
          {alert.type === 'error' && <i className="fas fa-times-circle text-red-500"></i>}
        </div>
        <h3 className="text-xl font-bold mb-2 text-black">Asisten Guru</h3>
        <div className="text-black mb-6 text-sm whitespace-pre-wrap w-full max-h-40 overflow-y-auto">
          {cleanMsg}
        </div>
        <button onClick={onClose} className="btn btn-primary w-full">Mengerti</button>
      </div>
    </div>
  );
};
