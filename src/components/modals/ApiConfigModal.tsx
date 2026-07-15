import React, { useState, useEffect } from 'react';
import { apiModelsData, detectLocalModels } from '../../services/aiService';
import { AIType } from '../../types';

interface ApiConfigModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  onShowAlert: (msg: string, type: 'error'|'warning'|'success') => void;
}

export const ApiConfigModal: React.FC<ApiConfigModalProps> = ({ isOpen, onClose, onSave, onShowAlert }) => {
  const [aiType, setAiType] = useState<AIType>('local');
  const [provider, setProvider] = useState<string>('');
  const [model, setModel] = useState<string>('');
  const [apiKey, setApiKey] = useState<string>('');
  const [localEndpoint, setLocalEndpoint] = useState<string>('');
  
  const [localModels, setLocalModels] = useState<string[]>([]);
  const [isDetecting, setIsDetecting] = useState<boolean>(false);

  useEffect(() => {
    if (isOpen) {
      setAiType((localStorage.getItem('asisten_guru_ai_type') as AIType) || 'local');
      setProvider(localStorage.getItem('asisten_guru_api_provider') || '');
      setModel(localStorage.getItem('asisten_guru_api_model') || '');
      setApiKey(localStorage.getItem('asisten_guru_api_key') || '');
      setLocalEndpoint(localStorage.getItem('asisten_guru_local_endpoint') || '');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDetectModels = async () => {
    const endpoint = localEndpoint.trim() || 'http://localhost:11434';
    setIsDetecting(true);
    try {
      const models = await detectLocalModels(endpoint, provider);
      setLocalModels(models);
      if (models.length > 0) {
        onShowAlert(`${models.length} model lokal berhasil dideteksi.`, 'success');
      } else {
        onShowAlert('Tidak ada model yang terdeteksi di endpoint tersebut.', 'warning');
      }
    } catch (err: any) {
      setLocalModels([]);
      onShowAlert('Gagal mendeteksi model. Pastikan endpoint benar dan CORS diizinkan.\nError: ' + err.message, 'error');
    } finally {
      setIsDetecting(false);
    }
  };

  const handleSave = () => {
    if (!provider || !model) {
      onShowAlert('Silakan pilih Provider dan Model terlebih dahulu.', 'warning');
      return;
    }
    if (aiType === 'cloud' && !apiKey) {
      onShowAlert('API Key wajib diisi untuk model Cloud.', 'warning');
      return;
    }

    localStorage.setItem('asisten_guru_ai_type', aiType);
    localStorage.setItem('asisten_guru_api_provider', provider);
    localStorage.setItem('asisten_guru_api_model', model);
    localStorage.setItem('asisten_guru_api_key', apiKey.trim());
    localStorage.setItem('asisten_guru_local_endpoint', localEndpoint.trim());
    
    onSave();
    onClose();
  };

  const cloudProviders = Object.keys(apiModelsData);
  const localProviders = ['GPT4All', 'Jan', 'Llamafile', 'LM Studio', 'LOCALAI', 'Ning', 'Nomad LLM', 'Ollama', 'Oobabooga'];
  
  const availableProviders = aiType === 'cloud' ? cloudProviders : localProviders;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50" onClick={onClose}>
      <div 
        className="bg-white rounded-lg p-8 max-w-md w-full shadow-lg"
        onClick={e => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold mb-4 border-b pb-2" style={{ borderColor: 'var(--primary-color)' }}>
          Konfigurasi Model & API
        </h2>
        
        <div className="space-y-4">
          <div className="flex items-center space-x-4 mb-2">
            <label className="form-label mb-0">Tipe API:</label>
            <label className="inline-flex items-center cursor-pointer">
              <input 
                type="radio" 
                value="local" 
                className="form-radio text-primary-color" 
                checked={aiType === 'local'}
                onChange={() => { setAiType('local'); setProvider(''); setModel(''); }}
              />
              <span className="ml-2">Lokal</span>
            </label>
            <label className="inline-flex items-center cursor-pointer">
              <input 
                type="radio" 
                value="cloud" 
                className="form-radio text-primary-color" 
                checked={aiType === 'cloud'}
                onChange={() => { setAiType('cloud'); setProvider(''); setModel(''); }}
              />
              <span className="ml-2">Cloud</span>
            </label>
          </div>

          <div>
            <label className="form-label">Provider</label>
            <select 
              className="form-select" 
              value={provider} 
              onChange={e => {
                setProvider(e.target.value);
                setModel('');
                if (aiType === 'local') setLocalModels([]);
              }}
            >
              <option value="" disabled hidden>Pilih Provider</option>
              {availableProviders.map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          
          {aiType === 'local' && (
            <div>
              <label className="form-label">Endpoint Lokal (Opsional)</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder="http://localhost:11434"
                value={localEndpoint}
                onChange={e => setLocalEndpoint(e.target.value)}
              />
              <button 
                onClick={handleDetectModels}
                disabled={isDetecting || !provider}
                className="btn btn-secondary mt-2 text-sm w-full disabled:opacity-50"
              >
                {isDetecting ? 'Mendeteksi...' : 'Hubungkan & Muat Model'}
              </button>
            </div>
          )}

          <div>
            <label className="form-label">Model</label>
            <select 
              className="form-select" 
              value={model} 
              onChange={e => setModel(e.target.value)}
              disabled={
                (aiType === 'cloud' && !provider) || 
                (aiType === 'local' && localModels.length === 0 && !model)
              }
            >
              <option value="" disabled hidden>Pilih Model</option>
              {aiType === 'cloud' && provider && apiModelsData[provider]?.map(m => (
                <option key={m.id} value={m.id}>{m.label}</option>
              ))}
              {aiType === 'local' && localModels.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
              {aiType === 'local' && model && !localModels.includes(model) && (
                <option value={model}>{model}</option> // Keep previously saved model if not detected yet
              )}
            </select>
          </div>
          
          {aiType === 'cloud' && (
            <div>
              <label className="form-label">API Key</label>
              <input 
                type="password" 
                className="form-input" 
                placeholder="Masukkan API Key dari penyedia"
                value={apiKey}
                onChange={e => setApiKey(e.target.value)}
              />
            </div>
          )}
        </div>
        
        <div className="flex justify-end space-x-3 mt-6">
          <button onClick={onClose} className="btn btn-secondary">Batal</button>
          <button onClick={handleSave} className="btn btn-primary">Simpan</button>
        </div>
      </div>
    </div>
  );
};
