const axios = require('axios');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

module.exports = async function sentimentAnalysis({ text }) {
  if (!OPENAI_API_KEY) throw new Error('Missing OpenAI API key');
  const prompt = `Analyze the following employee survey response and return the sentiment as 'positive', 'neutral', or 'negative'.\nText: ${text}\nSentiment:`;
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert HR sentiment analyst.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 10,
      temperature: 0.2
    },
    {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  const textResp = response.data.choices[0].message.content.trim();
  const match = textResp.match(/(positive|neutral|negative)/i);
  const sentiment = match ? match[1].toLowerCase() : 'neutral';
  return { sentiment };
}; 