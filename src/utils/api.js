import axios from 'axios';

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

const FIELD_PROMPTS = {
  financialSituation: (formData) =>
    `You are helping a citizen write a formal application for government financial assistance.
Based on their profile: Employment: ${formData?.family?.employmentStatus || 'unknown'}, Monthly income: $${formData?.family?.monthlyIncome || 'unknown'}, Housing: ${formData?.family?.housingStatus || 'unknown'}, Dependents: ${formData?.family?.dependents || 0}.
Write a concise, honest, and formal 3–4 sentence description of their current financial situation for the application form. Write in first person. Do not include any headings.`,

  employmentCircumstances: (formData) =>
    `You are helping a citizen write a formal application for government financial assistance.
Based on their profile: Employment status: ${formData?.family?.employmentStatus || 'unknown'}, Monthly income: $${formData?.family?.monthlyIncome || 'unknown'}.
Write a concise, honest, and formal 3–4 sentence description of their employment circumstances for the application form. Write in first person. Do not include any headings.`,

  reasonForApplying: (formData) =>
    `You are helping a citizen write a formal application for government financial assistance.
Based on their profile: Employment: ${formData?.family?.employmentStatus || 'unknown'}, Income: $${formData?.family?.monthlyIncome || 'unknown'}, Dependents: ${formData?.family?.dependents || 0}, Housing: ${formData?.family?.housingStatus || 'unknown'}.
Write a compelling, honest, and formal 3–4 sentence explanation of why they are applying for financial assistance and what it would mean for them. Write in first person. Do not include any headings.`,
};

export async function generateAISuggestion(fieldKey, formData, signal) {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;
  if (!apiKey) throw new Error('VITE_OPENAI_API_KEY is not set. Please add it to your .env file.');

  const prompt = FIELD_PROMPTS[fieldKey]?.(formData);
  if (!prompt) throw new Error(`No prompt defined for field: ${fieldKey}`);

  let response;
  try {
    response = await axios.post(
      OPENAI_API_URL,
      {
        model: 'gpt-3.5-turbo',
        messages: [{ role: 'user', content: prompt }],
        max_tokens: 300,
        temperature: 0.7,
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        timeout: 15000,
        signal,
      }
    );
  } catch (err) {
    const apiMessage = err.response?.data?.error?.message;
    throw new Error(apiMessage || err.message, { cause: err });
  }

  const text = response.data?.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error('No content in API response');
  return text;
}

export async function submitApplication(_data) {
  await new Promise((resolve) => setTimeout(resolve, 1500));
  const ref = 'SSP-' + Date.now().toString().slice(-8);
  return { success: true, referenceNumber: ref };
}
