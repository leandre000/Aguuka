const axios = require('axios');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

module.exports = async function chatAssistant({ message, user }) {
  if (!OPENAI_API_KEY) throw new Error('Missing OpenAI API key');
  const prompt = `You are an HR assistant chatbot. Answer the following employee question concisely and accurately.\nEmployee: ${user.Names || user.name || ''}\nQuestion: ${message}\nAnswer:`;
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert HR assistant chatbot.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 100,
      temperature: 0.3
    },
    {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  const answer = response.data.choices[0].message.content.trim();
  return { answer };
}; 