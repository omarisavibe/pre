import { GoogleGenAI } from '@google/genai';
import fs from 'fs';
import path from 'path';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function generateImage(prompt: string, filename: string) {
  try {
    console.log(`Generating ${filename}...`);
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: prompt,
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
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
  await generateImage('A cinematic, abstract representation of problem solving, glowing maze or puzzle pieces, dark background, 4k, neon green and cyan', 'bg-problem.png');
  await generateImage('A cinematic, abstract representation of decision making, glowing diverging paths or scales of justice, dark background, 4k, neon orange and red', 'bg-decision.png');
}
main();
