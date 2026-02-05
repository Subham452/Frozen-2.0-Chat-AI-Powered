



/////////////////////////////OREGINAL

// // import React, { useState } from 'react';
// // import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
// // import OpenAI from "openai";

// // const Speech = () => {
// //     const [language, setLanguage] = useState('en-US'); 
// //     const [aiResponse, setAiResponse] = useState("");
// //     const [loading, setLoading] = useState(false);

// //     const {
// //         transcript,
// //         listening,
// //         resetTranscript,
// //         browserSupportsSpeechRecognition
// //     } = useSpeechRecognition();

// //     // 1. Initialize OpenAI (Note: In production, move the key to a backend)
// //     const openai = new OpenAI({
// //         apiKey: "rueu4fAR2xRfI8sbUc3jQRLa6z3l", 
// //         dangerouslyAllowBrowser: true // Required for client-side React apps
// //     });

// //     // 2. The function to send speech to OpenAI
// //     const sendYourQuerryToOpenAI = async (spokenText) => {
// //         if (!spokenText) return;

// //         setLoading(true);
// //         try {
// //             const response = await openai.chat.completions.create({
// //                 messages: [{ "role": "user", "content": `
// //                   you will be provide with a sentence. your task are to
// //                   - Detect the language of the model.
// //                   - Translate it into ${language}
// //                   do not return anything other thank tranlated sentence.


// //                   ` }],
// //                 model: "gpt-4o-mini", // Use 'gpt-3.5-turbo' or 'gpt-4o-mini' for speed/cost
// //             },
// //           {
// //             "role":"system",
// //             "content":spokenText,
// //           });

// //             const textResponse = response.choices[0].message.content;
// //             setAiResponse(textResponse);
// //         } catch (error) {
// //             console.error("OpenAI API Error:", error);
// //             setAiResponse("Failed to connect to OpenAI. Check your API key or billing status.");
// //         } finally {
// //             setLoading(false);
// //         }
// //     };

// //     const handleToggleListing = () => {
// //         if (listening) {
// //             SpeechRecognition.stopListening();
// //             // Trigger OpenAI call using the current transcript
// //             sendYourQuerryToGemini(transcript); // Renamed call to match logic below
// //         } else {
// //             setAiResponse(""); 
// //             SpeechRecognition.startListening({ continuous: true, language: language });
// //         }
// //     };

// //     // Helper to bridge the logic
// //     const sendYourQuerryToGemini = (text) => sendYourQuerryToOpenAI(text);

// //     if (!browserSupportsSpeechRecognition) {
// //         return <span>Browser doesn't support speech recognition.</span>;
// //     }

// //     return (
// //         <div className='min-h-screen bg-slate-200'>
// //             <div className='flex items-center justify-center w-screen h-screen gap-10'>
// //                 <section className='flex justify-around flex-col items-center h-auto p-5 w-[33rem] bg-slate-100 rounded-lg shadow-xl'>
// //                     <div className='flex flex-col justify-center items-start p-3 h-[7rem] w-full bg-sky-200 border-2 border-sky-600 rounded-lg'>
// //                         <ul className='w-full font-semibold text-sky-900'>
// //                             <li className="flex justify-between">
// //                                 <span>Status:</span>
// //                                 <span className={listening ? "text-red-600 animate-pulse" : "text-sky-700"}>
// //                                     {listening ? '● Recording...' : 'Ready'}
// //                                 </span>
// //                             </li>
// //                             <li className="flex items-center justify-between mt-1">
// //                                 <span>Dialect:</span>
// //                                 <select
// //                                     className="px-1 text-sm font-normal bg-white border rounded border-sky-400"
// //                                     value={language}
// //                                     onChange={(e) => setLanguage(e.target.value)}
// //                                     disabled={listening}
// //                                 >
// //                                     <option value="en-US">English (US)</option>
// //                                     <option value="hi-IN">Hindi (India)</option>
// //                                     <option value="es-ES">Spanish (Spain)</option>
// //                                     <option value="fr-FR">French (France)</option>
// //                                 </select>
// //                             </li>
// //                         </ul>
// //                     </div>

// //                     <div className='h-[17rem] w-full mx-5 rounded-b-xl justify-center items-center flex mt-5 bg-slate-900 relative overflow-hidden'>
// //                         <div className="absolute flex items-end h-16 gap-1 mb-10">
// //                             {listening && [1, 2, 3, 4, 5, 6, 7, 8].map(i => (
// //                                 <div key={i} className="w-2 rounded-full bg-sky-400 animate-bounce" style={{ height: `${Math.random() * 60 + 20}px`, animationDelay: `${i * 0.1}s` }}></div>
// //                             ))}
// //                         </div>

// //                         <div className='w-[28rem] h-[4rem] justify-center items-center flex bg-slate-200 rounded-lg gap-4 z-10'>
// //                             <button onClick={handleToggleListing} className={`w-[8rem] h-auto py-3 font-semibold text-white rounded-md transition-all ${listening ? "bg-red-600 shadow-lg scale-105" : "bg-slate-800 hover:bg-slate-700"}`}>
// //                                 {listening ? "Stop & Ask" : "Start Rec"}
// //                             </button>
// //                             <button onClick={resetTranscript} className='w-[8rem] h-auto py-3 font-semibold text-slate-800 border border-slate-800 rounded-md hover:bg-white'>
// //                                 Reset
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </section>

// //                 <section className='w-[35rem] h-auto flex flex-col gap-5'>
// //                     <div className='w-full text-xl font-semibold'>
// //                         <h1 className="mb-2 text-slate-700">Spoken Text:</h1>
// //                         <div className="font-normal text-gray-700 bg-white p-4 rounded-lg shadow-inner min-h-[120px] max-h-[200px] w-full border border-slate-300 overflow-y-auto">
// //                             {transcript || <span className="italic text-gray-400">Your speech will appear here...</span>}
// //                         </div>
// //                     </div>

// //                     <div className='w-full text-xl font-semibold'>
// //                         <h1 className="mb-2 text-green-700">OpenAI Response:</h1>
// //                         <div className="font-normal text-gray-800 bg-green-50 p-4 rounded-lg shadow-inner min-h-[200px] max-h-[300px] w-full border border-green-200 overflow-y-auto">
// //                             {loading ? (
// //                                 <div className="flex items-center gap-2 text-green-600">
// //                                     <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
// //                                     <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:-.3s]"></div>
// //                                     <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:-.5s]"></div>
// //                                     <span>GPT is thinking...</span>
// //                                 </div>
// //                             ) : (
// //                                 aiResponse || <span className="italic text-gray-400">Waiting for transcript...</span>
// //                             )}
// //                         </div>
// //                     </div>
// //                 </section>
// //             </div>
// //         </div>
// //     );
// // }

// // export default Speech;


////////////////////////////////////////11111111111111111111111111

// import OpenAI from "openai";

// const openai = new OpenAI({
//   apiKey: process.env.REACT_APP_NVIDIA_API_KEY,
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


/////////////////////////////2222222222222222222222222222222

// import React, { useState } from 'react';
// import { useSpeechRecognition } from 'react-speech-recognition';
// import { askAI } from '../api/aiServer';

// const Speech = () => {
//   const { transcript, resetTranscript } = useSpeechRecognition();
//   const [aiResult, setAiResult] = useState("");
//   const [loading, setLoading] = useState(false);

//   const handleSendToAI = async () => {
//     setLoading(true);
//     const result = await askAI(transcript); // Calls your backend
//     setAiResult(result);
//     setLoading(false);
//   };

//   return (
//     <div>
//       <p>You said: {transcript}</p>
//       <button onClick={handleSendToAI} disabled={loading}>
//         {loading ? "Thinking..." : "Ask NVIDIA DeepSeek"}
//       </button>
//       <div>
//         <strong>AI Response:</strong> {aiResult}
//       </div>
//     </div>
//   );
// };

// export default Speech


import React, { useState } from 'react';
import SpeechRecognition, { useSpeechRecognition } from 'react-speech-recognition';
//   import OpenAI from "openai";
import { askToAi } from '../api/aiServer';

const Speech = () => {
    const [language, setLanguage] = useState('en-US');
    const [aiResponse, setAiResponse] = useState("");
    const [loading, setLoading] = useState(false);

    const {
        transcript,
        listening,
        resetTranscript,
        browserSupportsSpeechRecognition
    } = useSpeechRecognition();

    // 2. The function to send speech to OpenAI
    //   const sendYourQuerryToOpenAI = async (spokenText) => {
    //       if (!spokenText) return;

    //       setLoading(true);
    //       try {
    //           const response = await openai.chat.completions.create({
    //               messages: [{ "role": "user", "content": `
    //                 you will be provide with a sentence. your task are to
    //                 - Detect the language of the model.
    //                 - Translate it into ${language}
    //                 do not return anything other thank tranlated sentence.


    //                 ` }],
    //               model: "gpt-4o-mini", // Use 'gpt-3.5-turbo' or 'gpt-4o-mini' for speed/cost
    //           },
    //         {
    //           "role":"system",
    //           "content":spokenText,
    //         });

    //           const textResponse = response.choices[0].message.content;
    //           setAiResponse(textResponse);
    //       } catch (error) {
    //           console.error("OpenAI API Error:", error);
    //           setAiResponse("Failed to connect to OpenAI. Check your API key or billing status.");
    //       } finally {
    //           setLoading(false);
    //       }
    //   };

    const handleToggleListing = async () => {
        if (listening) {
            SpeechRecognition.stopListening();
            // 2. If there is a transcript, send it to the backend
            if (transcript) {
                setLoading(true);
                try {
                    const result = await askToAi(transcript);
                    setAiResponse(result);
                } catch (error) {
                    setAiResponse("Error: " + error.message);
                } finally {
                    setLoading(false);
                }
            }
        } else {
            // Start a new recording session
            setAiResponse("");
            resetTranscript();
            SpeechRecognition.startListening({ continuous: true });
        }
    };

    return (
        <div className='min-h-screen bg-slate-200'>
            <div className='flex items-center justify-center w-screen h-screen gap-10'>
                <section className='flex justify-around flex-col items-center h-auto p-5 w-[33rem] bg-slate-100 rounded-lg shadow-xl'>
                    <div className='flex flex-col justify-center items-start p-3 h-[7rem] w-full bg-sky-200 border-2 border-sky-600 rounded-lg'>
                        <ul className='w-full font-semibold text-sky-900'>
                            <li className="flex justify-between">
                                <span>Status:</span>
                                <span className={listening ? "text-red-600 animate-pulse" : "text-sky-700"}>
                                    {listening ? '● Recording...' : 'Ready'}
                                </span>
                            </li>
                            <li className="flex items-center justify-between mt-1">
                                <span>Dialect:</span>
                                <select
                                    className="px-1 text-sm font-normal bg-white border rounded border-sky-400"
                                    value={language}
                                    onChange={(e) => setLanguage(e.target.value)}
                                    disabled={listening}
                                >
                                    <option value="en-US">English (US)</option>
                                    <option value="hi-IN">Hindi (India)</option>
                                    <option value="es-ES">Spanish (Spain)</option>
                                    <option value="fr-FR">French (France)</option>
                                </select>
                            </li>
                        </ul>
                    </div>

                    <div className='h-[17rem] w-full mx-5 rounded-b-xl justify-center items-center flex mt-5 bg-slate-900 relative overflow-hidden'>
                        <div className="absolute flex items-end h-16 gap-1 mb-10">
                            {listening && [1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                                <div key={i} className="w-2 rounded-full bg-sky-400 animate-bounce" style={{ height: `${Math.random() * 60 + 20}px`, animationDelay: `${i * 0.1}s` }}></div>
                            ))}
                        </div>

                        <div className='w-[28rem] h-[4rem] justify-center items-center flex bg-slate-200 rounded-lg gap-4 z-10'>
                            <button onClick={handleToggleListing} className={`w-[8rem] h-auto py-3 font-semibold text-white rounded-md transition-all ${listening ? "bg-red-600 shadow-lg scale-105" : "bg-slate-800 hover:bg-slate-700"}`}>
                                {listening ? "Stop & Ask" : "Start Rec"}
                            </button>
                            <button onClick={resetTranscript} className='w-[8rem] h-auto py-3 font-semibold text-slate-800 border border-slate-800 rounded-md hover:bg-white'>
                                Reset
                            </button>
                        </div>
                    </div>
                </section>

                <section className='w-[35rem] h-auto flex flex-col gap-5'>
                    <div className='w-full text-xl font-semibold'>
                        <h1 className="mb-2 text-slate-700">Spoken Text:</h1>
                        <div className="font-normal text-gray-700 bg-white p-4 rounded-lg shadow-inner min-h-[120px] max-h-[200px] w-full border border-slate-300 overflow-y-auto">
                            {transcript || <span className="italic text-gray-400">Your speech will appear here...</span>}
                        </div>
                    </div>

                    <div className='w-full text-xl font-semibold'>
                        <h1 className="mb-2 text-green-700">OpenAI Response:</h1>
                        {/* <div className="font-normal text-gray-800 bg-green-50 p-4 rounded-lg shadow-inner min-h-[200px] max-h-[300px] w-full border border-green-200 overflow-y-auto">
                              {loading ? (
                                  <div className="flex items-center gap-2 text-green-600">
                                      <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce"></div>
                                      <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:-.3s]"></div>
                                      <div className="w-2 h-2 bg-green-600 rounded-full animate-bounce [animation-delay:-.5s]"></div>
                                      <span>GPT is thinking...</span>
                                  </div>
                              ) : (
                                  aiResponse || <span className="italic text-gray-400">Waiting for transcript...</span>
                              )}
                          </div> */}
                        <div className="text-gray-800 leading-relaxed whitespace-pre-wrap">
                            {loading ? (
                                <div className="flex items-center gap-2 text-blue-400">
                                    <span className="animate-pulse">●</span>
                                    <span className="animate-pulse delay-75">●</span>
                                    <span className="animate-pulse delay-150">●</span>
                                </div>
                            ) : (
                                aiResponse || "Your answer will appear here..."
                            )}
                        </div>
                    </div>
                </section>
            </div>
        </div>
    );
}

export default Speech;
