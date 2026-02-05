// // const BASE_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=";
// // export default BASE_URL

// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: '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',
//   baseURL: "https://integrate.api.nvidia.com/v1",
//   dangerouslyAllowBrowser: true // Use only for development
// });

// export const getDeepSeekResponse = async (userPrompt) => {
//   try {
//     const completion = await openai.chat.completions.create({
//       model: "deepseek-ai/deepseek-v3", // Ensure the model name matches NVIDIA's catalog
//       messages: [{ role: "user", content: userPrompt }],
//       temperature: 0.7,
//       max_tokens: 1024,
//     });

//     return completion.choices[0].message.content;
//   } catch (error) {
//     console.error("NVIDIA API Error:", error);
//     throw error;
//   }
// };


export const getDeepSeekResponse = async (userPrompt) => {
  const response = await fetch('http://localhost:5000/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ prompt: userPrompt })
  });
  const data = await response.json();
  return data.text;
};