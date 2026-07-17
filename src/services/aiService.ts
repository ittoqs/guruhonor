import { AIType, APIModelsData } from '../types';

export const apiModelsData: APIModelsData = {
  'OpenAI': [
      { label: 'GPT-5',         id: 'gpt-5' },
      { label: 'GPT-5 Mini',    id: 'gpt-5-mini' },
      { label: 'o4',            id: 'o4' },
      { label: 'o4-mini',       id: 'o4-mini' },
      { label: 'o3-pro',        id: 'o3-pro' },
      { label: 'o3-mini',       id: 'o3-mini' },
      { label: 'o3',            id: 'o3' },
      { label: 'o1',            id: 'o1' },
      { label: 'o1-mini',       id: 'o1-mini' },
      { label: 'GPT-4.5 Preview', id: 'gpt-4.5-preview' },
      { label: 'GPT-4o',        id: 'gpt-4o' },
      { label: 'GPT-4o Mini',   id: 'gpt-4o-mini' },
  ],
  'Google AI': [
      { label: 'Gemini 3.5 Pro',        id: 'gemini-3.5-pro' },
      { label: 'Gemini 3.1 Pro',        id: 'gemini-3.1-pro' },
      { label: 'Gemini 3.1 Flash',      id: 'gemini-3.1-flash' },
      { label: 'Gemini 3.0 Pro',        id: 'gemini-3.0-pro' },
      { label: 'Gemini 2.5 Pro',        id: 'gemini-2.5-pro' },
      { label: 'Gemini 2.5 Flash',       id: 'gemini-2.5-flash' },
      { label: 'Gemini 2.0 Pro',         id: 'gemini-2.0-pro' },
      { label: 'Gemini 2.0 Flash',       id: 'gemini-2.0-flash' },
      { label: 'Gemini 2.0 Flash-Lite',  id: 'gemini-2.0-flash-lite' },
      { label: 'Gemini 1.5 Pro',         id: 'gemini-1.5-pro' },
      { label: 'Gemini 1.5 Flash',       id: 'gemini-1.5-flash' },
  ],
  'Anthropic': [
      { label: 'Claude Opus 4',      id: 'claude-opus-4' },
      { label: 'Claude Sonnet 4',    id: 'claude-sonnet-4' },
      { label: 'Claude 3.7 Sonnet',  id: 'claude-3-7-sonnet-20250219' },
      { label: 'Claude 3.5 Sonnet',  id: 'claude-3-5-sonnet-20241022' },
      { label: 'Claude 3.5 Haiku',   id: 'claude-3-5-haiku-20241022' },
      { label: 'Claude 3 Opus',      id: 'claude-3-opus-20240229' },
      { label: 'Claude 3 Haiku',     id: 'claude-3-haiku-20240307' },
  ],
  'xAI': [
      { label: 'Grok 4',      id: 'grok-4' },
      { label: 'Grok 3',      id: 'grok-3' },
      { label: 'Grok 3 Mini', id: 'grok-3-mini' },
      { label: 'Grok 2.5',    id: 'grok-2.5' },
      { label: 'Grok 2',      id: 'grok-2' },
  ],
  'Meta AI': [
      { label: 'Llama 4 Maverick 70B', id: 'meta-llama/Llama-4-Maverick-70B-Instruct' },
      { label: 'Llama 4 Scout 17B',    id: 'meta-llama/Llama-4-Scout-17B-Instruct' },
      { label: 'Llama 3.3 70B',        id: 'meta-llama/Llama-3.3-70B-Instruct' },
      { label: 'Llama 3.2 90B Vision', id: 'meta-llama/Llama-3.2-90B-Vision-Instruct' },
      { label: 'Llama 3.2 11B Vision', id: 'meta-llama/Llama-3.2-11B-Vision-Instruct' },
      { label: 'Llama 3.1 405B',       id: 'meta-llama/Llama-3.1-405B-Instruct' },
      { label: 'Llama 3.1 70B',        id: 'meta-llama/Llama-3.1-70B-Instruct' },
      { label: 'Llama 3.1 8B',         id: 'meta-llama/Llama-3.1-8B-Instruct' },
  ],
  'Mistral AI': [
      { label: 'Mistral Large 3', id: 'mistral-large-latest' },
      { label: 'Mistral Medium',  id: 'mistral-medium-latest' },
      { label: 'Mistral Small 3', id: 'mistral-small-latest' },
      { label: 'Magistral',       id: 'magistral-medium-latest' },
      { label: 'Pixtral Large',   id: 'pixtral-large-latest' },
      { label: 'Pixtral 12B',     id: 'pixtral-12b-2409' },
      { label: 'Ministral',       id: 'ministral-8b-latest' },
  ],
  'DeepSeek': [
      { label: 'DeepSeek R2',   id: 'deepseek-reasoner-v2' },
      { label: 'DeepSeek V4',   id: 'deepseek-chat-v4' },
      { label: 'DeepSeek R1',   id: 'deepseek-reasoner' },
      { label: 'DeepSeek V3',   id: 'deepseek-chat' },
  ],
  'Qwen (Alibaba Cloud)': [
      { label: 'Qwen4 Max',       id: 'qwen4-max' },
      { label: 'Qwen3',           id: 'qwen3-235b-a22b' },
      { label: 'Qwen2.5 Max',     id: 'qwen2.5-max' },
      { label: 'Qwen2.5',         id: 'qwen2.5-72b-instruct' },
      { label: 'QwQ-32B',         id: 'qwq-32b' },
      { label: 'Qwen-Max',        id: 'qwen-max' },
  ],
  'Microsoft AI Foundry': [
      { label: 'Phi-4',            id: 'Phi-4' },
      { label: 'Phi-4 Mini',       id: 'Phi-4-mini' },
      { label: 'Phi-4 Multimodal', id: 'Phi-4-multimodal-instruct' },
      { label: 'Phi-3.5',          id: 'Phi-3.5-MoE-instruct' },
  ],
  'Cohere': [
      { label: 'Command A+',   id: 'command-a-plus' },
      { label: 'Command A',    id: 'command-a-03-2025' },
      { label: 'Command R+',   id: 'command-r-plus' },
      { label: 'Command R',    id: 'command-r' },
      { label: 'Aya Expanse',  id: 'c4ai-aya-expanse-32b' },
  ],
  'AI21 Labs': [
      { label: 'Jamba 1.6 Large', id: 'jamba-1.6-large' },
      { label: 'Jamba 1.6 Mini',  id: 'jamba-1.6-mini' },
  ],
  'DeepInfra (Meta / Open)': [
      { label: 'Llama 4 Maverick (DeepInfra)', id: 'meta-llama/Llama-4-Maverick-70B-Instruct' },
      { label: 'Llama 3.3 70B (DeepInfra)',    id: 'meta-llama/Llama-3.3-70B-Instruct' },
      { label: 'Llama 3.1 405B (DeepInfra)',   id: 'meta-llama/Meta-Llama-3.1-405B-Instruct' },
      { label: 'Qwen3 235B (DeepInfra)',       id: 'Qwen/Qwen3-235B-A22B' },
      { label: 'DeepSeek R1 (DeepInfra)',      id: 'deepseek-ai/DeepSeek-R1' },
  ],
  'Zhipu AI': [
      { label: 'GLM-5',   id: 'glm-5' },
      { label: 'GLM-4.5', id: 'glm-4.5' },
      { label: 'GLM-4',   id: 'glm-4' },
  ],
  'Moonshot AI': [
      { label: 'Kimi K2',  id: 'kimi-k2' },
      { label: 'Kimi 1.5', id: 'moonshot-v1-32k' },
  ],
};

const endpointMap: Record<string, string> = {
  'Google AI':            'https://generativelanguage.googleapis.com/v1beta/openai/chat/completions',
  'DeepSeek':             'https://api.deepseek.com/chat/completions',
  'Mistral AI':           'https://api.mistral.ai/v1/chat/completions',
  'xAI':                  'https://api.x.ai/v1/chat/completions',
  'Qwen (Alibaba Cloud)': 'https://dashscope-intl.aliyuncs.com/compatible-mode/v1/chat/completions',
  'Zhipu AI':             'https://open.bigmodel.cn/api/paas/v4/chat/completions',
  'Moonshot AI':          'https://api.moonshot.cn/v1/chat/completions',
  'DeepInfra (Meta / Open)': 'https://api.deepinfra.com/v1/openai/chat/completions',
  'Cohere':               'https://api.cohere.com/compatibility/v1/chat/completions',
};

export async function detectLocalModels(endpoint: string, provider: string): Promise<string[]> {
  const cleanEndpoint = endpoint.replace(/\/$/, '');
  
  if (provider === 'Ollama') {
      const res  = await fetch(`${cleanEndpoint}/api/tags`);
      const data = await res.json();
      return (data.models || []).map((m: any) => m.name);
  } else {
      const res  = await fetch(`${cleanEndpoint}/v1/models`);
      const data = await res.json();
      return (data.data || []).map((m: any) => m.id);
  }
}

export async function generateAIResponse(
  systemPrompt: string, 
  userPrompt: string,
  config: { aiType: AIType, provider: string, model: string, apiKey: string, localEndpoint: string },
  onChunk?: (text: string) => void
): Promise<string> {
  const { aiType, provider, model, apiKey, localEndpoint: rawEndpoint } = config;
  const localEndpoint = (rawEndpoint || 'http://localhost:11434').replace(/\/$/, '');

  if (!provider || !model) {
      throw new Error('Konfigurasi AI belum lengkap. Silakan pilih Provider dan Model di menu ⚙️.');
  }
  if (aiType === 'cloud' && !apiKey) {
      throw new Error('API Key belum diisi. Silakan masukkan API Key di menu ⚙️.');
  }

  // LOCAL: Ollama native API
  if (aiType === 'local' && provider === 'Ollama') {
      const res = await fetchWithRetry(`${localEndpoint}/api/generate`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, system: systemPrompt, prompt: userPrompt, stream: !!onChunk })
      });
      if (!res.ok) throw new Error(`Ollama error: ${res.status}`);
      if (onChunk) return handleStreamResponse(res, onChunk);
      const data = await res.json();
      return data.response;
  }

  // LOCAL: OpenAI-compatible (LM Studio, Jan, Ning, Nomad, dll)
  if (aiType === 'local') {
      const res = await fetchWithRetry(`${localEndpoint}/v1/chat/completions`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ model, messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }], stream: !!onChunk })
      });
      if (!res.ok) throw new Error(`Local AI error: ${res.status}`);
      if (onChunk) return handleStreamResponse(res, onChunk);
      const data = await res.json();
      return data.choices[0].message.content;
  }

  // CLOUD: Anthropic (unique API format)
  if (provider === 'Anthropic') {
      const res = await fetchWithRetry('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
              provider: 'Anthropic',
              endpoint: 'https://api.anthropic.com/v1/messages',
              apiKey: apiKey,
              headers: {
                  'x-api-key': apiKey,
                  'anthropic-version': '2023-06-01',
              },
              payload: { model, max_tokens: 4096, system: systemPrompt, messages: [{ role: 'user', content: userPrompt }], stream: !!onChunk }
          })
      });
      if (!res.ok) {
          let errMsg = `HTTP ${res.status}`;
          try {
              const errJson = await res.json();
              errMsg = errJson?.error || errMsg;
          } catch (_) {}
          throw new Error(errMsg);
      }
      if (onChunk) return handleStreamResponse(res, onChunk);
      const data = await res.json();
      return data.content[0].text;
  }

  // CLOUD: OpenAI & OpenAI-compatible providers
  const endpoint = endpointMap[provider] || 'https://api.openai.com/v1/chat/completions';
  const res = await fetchWithRetry('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
          provider,
          endpoint,
          apiKey,
          payload: { model, messages: [{ role: 'system', content: systemPrompt }, { role: 'user', content: userPrompt }], stream: !!onChunk }
      })
  });
  if (!res.ok) {
      let errMsg = `HTTP ${res.status}`;
      try {
          const errJson = await res.json();
          errMsg = errJson?.error || errMsg;
      } catch (_) {}
      throw new Error(errMsg);
  }
  if (onChunk) return handleStreamResponse(res, onChunk);
  const data = await res.json();
  return data.choices[0].message.content;
}

// Helpers
async function fetchWithRetry(url: string, options: RequestInit, maxRetries = 3): Promise<Response> {
  let attempt = 0;
  while (attempt < maxRetries) {
    try {
      const response = await fetch(url, options);
      if (response.ok) return response;
      if (response.status === 429 || response.status >= 500) {
        attempt++;
        if (attempt >= maxRetries) return response;
        await new Promise(res => setTimeout(res, Math.pow(2, attempt) * 1000));
        continue;
      }
      return response;
    } catch (err) {
      attempt++;
      if (attempt >= maxRetries) throw err;
      await new Promise(res => setTimeout(res, Math.pow(2, attempt) * 1000));
    }
  }
  throw new Error("Max retries reached");
}

async function handleStreamResponse(response: Response, onChunk: (text: string) => void): Promise<string> {
  if (!response.body) throw new Error("No response body available for streaming");
  const reader = response.body.getReader();
  const decoder = new TextDecoder("utf-8");
  let fullText = "";
  let buffer = "";

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    
    let newlineIndex;
    while ((newlineIndex = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, newlineIndex).trim();
      buffer = buffer.slice(newlineIndex + 1);
      
      if (line.startsWith('data: ') && line !== 'data: [DONE]') {
        try {
          const data = JSON.parse(line.slice(6));
          let content = '';
          
          if (data.choices?.[0]?.delta?.content) {
            content = data.choices[0].delta.content;
          } else if (data.type === 'content_block_delta' && data.delta?.type === 'text_delta') {
            content = data.delta.text;
          } else if (data.message?.content) {
            content = data.message.content;
          } else if (data.response) {
            content = data.response;
          }

          if (content) {
            fullText += content;
            onChunk(fullText);
          }
        } catch (e) {
          // ignore
        }
      } else if (line.startsWith('{') && line.endsWith('}')) {
        try {
          const data = JSON.parse(line);
          let content = '';
          if (data.response) content = data.response;
          else if (data.message?.content) content = data.message.content;
          
          if (content) {
            fullText += content;
            onChunk(fullText);
          }
        } catch(e) {}
      }
    }
  }
  
  if (buffer.trim().startsWith('{') && buffer.trim().endsWith('}')) {
     try {
       const data = JSON.parse(buffer.trim());
       let content = '';
       if (data.response) content = data.response;
       else if (data.message?.content) content = data.message.content;
       if (content) {
         fullText += content;
         onChunk(fullText);
       }
     } catch(e) {}
  }
  return fullText;
}
