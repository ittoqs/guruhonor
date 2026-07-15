export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { provider, endpoint, apiKey, payload, headers } = req.body;

  if (!endpoint || !payload) {
    return res.status(400).json({ error: 'Missing endpoint or payload' });
  }

  try {
    const fetchHeaders: any = {
      'Content-Type': 'application/json',
      ...(headers || {})
    };
    
    if (apiKey && provider !== 'Anthropic') {
      fetchHeaders['Authorization'] = `Bearer ${apiKey}`;
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: fetchHeaders,
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      let errMsg = `HTTP ${response.status}`;
      try {
        const errJson = await response.json();
        errMsg = errJson?.error?.message || errMsg;
      } catch (_) {}
      return res.status(response.status).json({ error: errMsg });
    }

    const data = await response.json();
    return res.status(200).json(data);
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
