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


while(true){
    let userInput = await  readline.question("Enter your msg");
   const response =  await llm.invoke(userInput); // user se input leta rahega...
   
   console.log(response.content);
}

