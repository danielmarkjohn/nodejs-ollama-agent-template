
import { generate } from '../providers/ollama.js';

export const agent = {
 async run(task:string){
   return generate(task);
 }
};
