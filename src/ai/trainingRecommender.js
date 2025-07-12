const axios = require('axios');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

module.exports = async function trainingRecommend(employeeData) {
  if (!OPENAI_API_KEY) throw new Error('Missing OpenAI API key');
  const prompt = `Given the following employee data, suggest up to 3 training modules (as a JSON array of strings) that would help their career development.\nEmployee Data: ${JSON.stringify(employeeData)}\nRecommended modules:`;
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert HR training advisor.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 60,
      temperature: 0.3
    },
    {
      headers: {
        'Authorization': `Bearer ${OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      }
    }
  );
  const text = response.data.choices[0].message.content.trim();
  let recommended = [];
  try {
    recommended = JSON.parse(text);
    if (!Array.isArray(recommended)) recommended = [];
  } catch {
    // fallback: try to extract array from text
    const match = text.match(/\[(.*?)\]/);
    if (match) {
      recommended = match[1].split(',').map(s => s.replace(/['"\[\]]/g, '').trim()).filter(Boolean);
    }
  }
  return { recommended };
}; 