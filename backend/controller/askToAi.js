
const OpenAI = require('openai');

const openai = new OpenAI({
    apiKey: process.env.API_KEY,
    baseURL: "https://integrate.api.nvidia.com/v1",
});

const languate = 'english';
const systemLang = 'english';
const userLang = '';

const askToAi = async (req, res) => {
    try {
        const { prompt, targetLang } = req.body; // targetLang comes from i18n.language

        const langMapping = {
            // European
            en: "English",
            es: "Spanish (Español)",
            de: "German (Deutsch)",
            fr: "French (Français)",
            it: "Italian (Italiano)",
            pt: "Portuguese (Português)",
            ru: "Russian (Русский)",
            nl: "Dutch (Nederlands)",

            // Indian / South Asian
            hi: "Hindi (हिंदी)",
            or: "Odia (ଓଡ଼ିଆ)",
            bn: "Bengali (বাংলা)",
            te: "Telugu (తెలుగు)",
            mr: "Marathi (मराठी)",
            ta: "Tamil (தமிழ்)",
            gu: "Gujarati (ગુજરાતી)",
            kn: "Kannada (ಕನ್ನಡ)",
            ml: "Malayalam (മലയാളം)",
            pa: "Punjabi (ਪੰਜਾਬੀ)",
            ur: "Urdu (اردو)",

            // East Asian
            zh: "Chinese (中文 - Simplified)",
            ja: "Japanese (日本語)",
            ko: "Korean (한국어)",
            vi: "Vietnamese (Tiếng Việt)",
            th: "Thai (ไทย)",

            // Middle Eastern / African
            ar: "Arabic (العربية)",
            he: "Hebrew (עברית)",
            tr: "Turkish (Türkçe)",
            fa: "Persian (فارسی)",
            sw: "Swahili (Kiswahili)"
        };
        
        const targetLanguageName = langMapping[targetLang] || "English";

        console.log("server side you choosed lang", targetLanguageName);

        const completion = await openai.chat.completions.create({
            model: "deepseek-ai/deepseek-v3.2",
            // messages: [{ "role": "user", "content": "know" }],
            messages: [
                // Add this system instruction
                {
                    //     role: "system",
                    //     content: `You are a helpful assistant. Always respond in English, you tasks are simple first detect the language then translate to ${languate} `
                    role: "system",
                    content: `You are a helpful assistant. Provide your answer in a structured Markdown format (use ### for headers and * for bullets). 
                              Your tasks are
                              -First detect which language the user is using
                              -then translate it to ${targetLanguageName}
                              -then use same language and give respone in ${targetLanguageName}
                              CRITICAL: Your entire response must be written in ${targetLanguageName} language.`
                },
                {
                    role: "user",
                    content: prompt
                }
            ],
            temperature: 1,
            top_p: 0.95,
            max_tokens: 8192,

            stream: false
        })

        const result = completion.choices[0].message.content;
        console.log(result);
        res.status(200).json(
            { text: completion.choices[0].message.content || "-_-" }
        );
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = askToAi