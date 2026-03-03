import express from 'express';
import { createServer as createViteServer } from 'vite';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { GoogleGenAI } from '@google/genai';

async function startServer() {
  const app = express();
  const PORT = 3000;
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: {
      origin: '*',
    },
  });

  app.use(express.json());

  // Application State
  let state = {
    slide: 'title', // Current slide
    polls: {
      rotation: { same: 0, different: 0 },
      color: { blue: 0, green: 0 },
      availability: { startK: 0, thirdK: 0 },
      drm: { yes: 0, no: 0 },
    },
    nineDotSuccesses: 0,
    brickUses: [], // Array of strings
    generatedImage: null, // Base64 image data
    drmState: 'idle', // 'idle', 'playing', 'voting'
  };

  io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);

    socket.emit('stateUpdate', state);

    socket.on('changeSlide', (slideId) => {
      state.slide = slideId;
      io.emit('stateUpdate', state);
    });

    socket.on('vote', ({ pollId, option }) => {
      if (state.polls[pollId] && state.polls[pollId][option] !== undefined) {
        state.polls[pollId][option]++;
        io.emit('stateUpdate', state);
      }
    });

    socket.on('submitBrickUse', (use) => {
      if (use && typeof use === 'string' && use.trim() !== '') {
        state.brickUses.push(use.trim());
        io.emit('stateUpdate', state);
      }
    });

    socket.on('nineDotSuccess', () => {
      state.nineDotSuccesses++;
      io.emit('stateUpdate', state);
    });

    socket.on('resetState', () => {
      state = {
        slide: 'title',
        polls: {
          rotation: { same: 0, different: 0 },
          color: { blue: 0, green: 0 },
          availability: { startK: 0, thirdK: 0 },
          drm: { yes: 0, no: 0 },
        },
        nineDotSuccesses: 0,
        brickUses: [],
        generatedImage: null,
        drmState: 'idle',
      };
      io.emit('stateUpdate', state);
    });

    socket.on('startDrm', () => {
      state.drmState = 'playing';
      io.emit('stateUpdate', state);
      
      // Automatically move to voting after words are shown
      // 15 words * 1 second each = 15 seconds
      setTimeout(() => {
        state.drmState = 'voting';
        io.emit('stateUpdate', state);
      }, 15000);
    });

    socket.on('disconnect', () => {
      console.log('User disconnected:', socket.id);
    });
  });

  // API routes FIRST
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok' });
  });

  app.post('/api/generate-image', async (req, res) => {
    try {
      const { prompt } = req.body;
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: prompt,
      });
      
      let base64Image = null;
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          base64Image = `data:image/png;base64,${part.inlineData.data}`;
          break;
        }
      }
      
      if (base64Image) {
        state.generatedImage = base64Image;
        io.emit('stateUpdate', state);
        res.json({ success: true });
      } else {
        res.status(500).json({ error: 'No image generated' });
      }
    } catch (error) {
      console.error('Image generation error:', error);
      res.status(500).json({ error: 'Failed to generate image' });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static('dist'));
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
