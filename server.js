import "dotenv/config"

import { ChatGroq } from "@langchain/groq"
const llm = new ChatGroq({
    model: "openai/gpt-oss-120b",
    apiKey:process.env.GROQ_API_KEY
    // other params...
})

const aiMsg = await llm.invoke("guss how many enemies i have");

console.log(aiMsg.content);