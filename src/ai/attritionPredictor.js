const axios = require('axios');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

module.exports = async function attritionCheck(employeeData) {
  if (!OPENAI_API_KEY) throw new Error('Missing OpenAI API key');
  const prompt = `Given the following employee data, predict the attrition risk as 'low', 'medium', or 'high'.\nEmployee Data: ${JSON.stringify(employeeData)}\nRisk:`;
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert HR analyst.' },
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
  const text = response.data.choices[0].message.content.trim();
  const match = text.match(/(low|medium|high)/i);
  const risk = match ? match[1].toLowerCase() : 'low';
  return { risk };
}; 