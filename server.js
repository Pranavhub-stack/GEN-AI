import "dotenv/config"

import { ChatGroq } from "@langchain/groq"
import rl from "readline/promises";
import { stdin, stdout } from 'process';


const readline = rl.createInterface({
    input: stdin,
    output: stdout ,
});


// DAY  2 =  Streaming LLM Responses....

const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
    // other params...
})


const aiChat = async (lavda)=>{
    while(true){
    let userInput = await  readline.question(lavda);
   const response =  await llm.stream([{
    role:"user",
    content: userInput,
   }]); // user se input leta rahega...
   
   for await (const chunks of response){
    process.stdout.write(chunks.content);
   }
};




}

aiChat("Kya re badwe --->");

