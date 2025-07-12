const axios = require('axios');

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

module.exports = async function resumeMatch({ resumeText, jobDescription }) {
  if (!OPENAI_API_KEY) throw new Error('Missing OpenAI API key');
  const prompt = `Given the following resume and job description, rate the match on a scale from 0 (no match) to 1 (perfect match).\nResume: ${resumeText}\nJob Description: ${jobDescription}\nScore (0-1):`;
  const response = await axios.post(
    'https://api.openai.com/v1/chat/completions',
    {
      model: 'gpt-3.5-turbo',
      messages: [
        { role: 'system', content: 'You are an expert HR assistant.' },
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
  // Extract score from the response
  const text = response.data.choices[0].message.content;
  const match = text.match(/([01](?:\.\d+)?)/);
  const score = match ? parseFloat(match[1]) : 0;
  return { score };
}; 