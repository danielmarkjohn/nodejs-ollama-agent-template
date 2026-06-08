
import axios from 'axios';
import { env } from '../config/env.js';

export async function generate(prompt:string){
 const res = await axios.post(`${env.ollamaUrl}/api/generate`,{
    model: env.model,
    prompt,
    stream:false
 });
 return res.data.response;
}
