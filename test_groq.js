const apiKey = process.env.VITE_GROQ_API_KEY || 'your_api_key_here';

fetch('https://api.groq.com/openai/v1/chat/completions', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${apiKey}`
  },
  body: JSON.stringify({
    model: 'llama3-8b-8192',
    messages: [{ role: 'user', content: 'Hello' }],
    temperature: 0.7,
    max_tokens: 300,
  })
})
.then(res => res.text().then(text => ({ status: res.status, ok: res.ok, text })))
.then(result => console.log(result))
.catch(err => console.error(err));
