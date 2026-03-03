import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateImage(prompt, filename) {
  try {
    console.log(`Generating ${filename}...`);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
    });
    for (const part of response.candidates[0].content.parts) {
      if (part.inlineData) {
        const buffer = Buffer.from(part.inlineData.data, 'base64');
        fs.writeFileSync(path.join(process.cwd(), 'public', filename), buffer);
        console.log(`Saved ${filename}`);
        return;
      }
    }
  } catch (e) {
    console.error(`Failed to generate ${filename}:`, e);
  }
}

async function main() {
  if (!fs.existsSync('public')) fs.mkdirSync('public');
  await generateImage('A cinematic, abstract, glowing neon representation of a human brain with neural connections, dark background, highly detailed, 4k, blue and purple hues', 'bg-brain.png');
  await generateImage('A cinematic, abstract representation of creativity and divergent thinking, glowing light bursting from a prism, dark background, 4k, vibrant warm colors', 'bg-creative.png');
}
main();
