import "dotenv/config"

import llm  from "./src/config/llm.js";


let prompt = "what is gen ai";

let resp =   await llm(prompt)

console.log(resp.content);
