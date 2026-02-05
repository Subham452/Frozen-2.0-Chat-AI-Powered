
import React, { createContext, useState } from 'react';
// import { GoogleGenerativeAI } from "@google/generative-ai";
import MyContext from './myState';

// import URL from '../config/configlink';

// export const MyContext = createContext();

const MyContextProvider = ({ children }) => {
    const [transcript, setTranscript] = useState("");
    const [aiResponse, setAiResponse] = useState("");
    const [loading, setLoading] = useState(false);

    const [ val, setVal] = useState(0);

    // what you want to know
    const [ prompt, setPrompt] = useState("What is ai");

    // api - all - operation
    const querryStructure = {
      "contents":[{
        "parts":[{"text":prompt}]
      }]
    }

    // const sendYourQuerryToGemini = async ()=>{
    //   //we connect link with key 
    //   let ourEndResult = await fetch(URL+"AIzaSyBDa9B3RSlx47HiC4PoUNPBHfUKKP8bdQE", {
    //     method:"POST",
    //     body:JSON.stringify(querryStructure),
    //   })

    //   ourEndResult = await ourEndResult.json();

    //   console.log(ourEndResult);
      
    // }
    

    return (
        <MyContext.Provider value={{
            transcript, 
            setTranscript, 
            aiResponse, 
            val,
            setVal,
            prompt,
            setPrompt,
            // sendYourQuerryToGemini

            
        }}>
            {children}
        </MyContext.Provider>
    );
};

export default MyContextProvider;