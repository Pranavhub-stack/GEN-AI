import { Pinecone } from '@pinecone-database/pinecone';
import {PineconeEmbeddeding, PinconeStore} from "@langchain/pinecone" 

export const embedding = PineconeEmbeddeding({
    model:"multilingual-e5-large"
});

const pc = new Pinecone(); // reads PINECONE_API_KEY
        apiKey:process.env.PINCONE_API_KEY 


export const PineconeIndex = pc.index({name:"company-policy"});

export const name = "TrioEnterprise-policy";



export const getVectorEmbedding = ()=>{
    Pinecone.fromExistingIndex( embedding,{PineconeIndex, namespace});
}