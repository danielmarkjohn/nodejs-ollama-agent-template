
import dotenv from 'dotenv';
dotenv.config();

export const env = {
  ollamaUrl: process.env.OLLAMA_URL!,
  model: process.env.OLLAMA_MODEL!,
};
