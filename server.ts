import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY орнатылмаған. Settings > Secrets бөлімінен тексеріңіз.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function getErrorDetails(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes('GEMINI_API_KEY')) {
    return { status: 400, message: raw };
  }
  if (raw.includes('403') || raw.includes('PERMISSION_DENIED') || raw.includes('API_KEY_INVALID')) {
    return {
      status: 403,
      message: 'API кілті жарамсыз немесе рұқсат жоқ. Settings > Secrets панелінен кілтті тексеріңіз.',
    };
  }
  if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
    return {
      status: 429,
      message: 'ЖИ сұраныстар лимиті асып кетті. Біраз уақыттан кейін қайталап көріңіз.',
    };
  }
  return { status: 500, message: `ЖИ қызметімен байланысу қатесі: ${raw}` };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ai/generate-theory', async (req, res) => {
    try {
      const { title, hours, shortcuts } = req.body as {
        title?: string;
        hours?: number;
        shortcuts?: string;
      };
      if (!title || !title.trim()) {
        res.status(400).json({ error: 'Тақырып атауын енгізіңіз.' });
        return;
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Тақырып: «${title.trim()}» (${hours ?? 2} сағат). Негізгі пернелер: ${shortcuts || 'Blender 4.2'}. Осы тақырып бойынша колледж студенттеріне арналған қысқаша, нақты, техникалық сауатты теориялық дәріс мәтінін қазақ тілінде жазып беріңіз (4-6 сөйлем, артық кіріспесіз).`,
        config: {
          systemInstruction:
            'Сіз Бейнеу политехникалық колледжінің Blender 4.2 LTS бойынша арнайы пән оқытушысысыз. Жауаптарыңыз нақты, практикалық және қазақ тілінде кәсіби 3D терминдермен берілуі тиіс.',
        },
      });

      res.json({ text: (response.text ?? '').trim() });
    } catch (err) {
      const details = getErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  app.post('/api/ai/generate-practical', async (req, res) => {
    try {
      const { title, hours, shortcuts } = req.body as {
        title?: string;
        hours?: number;
        shortcuts?: string;
      };
      if (!title || !title.trim()) {
        res.status(400).json({ error: 'Тақырып атауын енгізіңіз.' });
        return;
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Тақырып: «${title.trim()}» (${hours ?? 2} сағат). Құралдар/пернелер: ${shortcuts || 'Blender 4.2'}. Колледж студенттеріне арналған нақты практикалық тапсырма шартын қазақ тілінде құрастырыңыз (3-5 сөйлем: не жасау керек, қандай құралдар қолданылады, қандай форматта тапсырылады).`,
        config: {
          systemInstruction:
            'Сіз Blender 4.2 LTS пәнінің оқытушысысыз. Практикалық тапсырма шартын анық, тексеруге оңай және студентке түсінікті етіп қазақ тілінде жазыңыз.',
        },
      });

      res.json({ text: (response.text ?? '').trim() });
    } catch (err) {
      const details = getErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  app.post('/api/ai/guide', async (req, res) => {
    try {
      const { code, title, practical, practicalFile, shortcuts } = req.body as {
        code?: string;
        title?: string;
        practical?: string;
        practicalFile?: string;
        shortcuts?: string;
      };

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Тақырып: ${code || ''} — ${title || ''}\nТапсырма шарты: ${practical || ''}\nҮлгі файл: ${practicalFile || ''}\nПернелер: ${shortcuts || ''}\nОсы тапсырманы Blender 4.2 бағдарламасында кезең-кезеңімен орындауға арналған 4 нақты қадам жазыңыз.`,
        config: {
          systemInstruction:
            'Сіз Blender 4.2 LTS тьюторысыз. Қазақ тілінде 4 қысқа әрі нақты практикалық қадам беріңіз.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              steps: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'Қадамдар тізімі (4 нақты қадам)',
              },
            },
            required: ['steps'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{"steps":[]}').trim()) as { steps?: string[] };
      res.json({ steps: parsed.steps ?? [] });
    } catch (err) {
      const details = getErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  app.post('/api/ai/ask', async (req, res) => {
    try {
      const { question, code, title, theory, practical, shortcuts } = req.body as {
        question?: string;
        code?: string;
        title?: string;
        theory?: string;
        practical?: string;
        shortcuts?: string;
      };
      if (!question || !question.trim()) {
        res.status(400).json({ error: 'Сұрағыңызды жазыңыз.' });
        return;
      }

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: `Ағымдағы тақырып: ${code || ''} — ${title || ''}\nТеория: ${theory || ''}\nПрактика: ${practical || ''}\nПернелер: ${shortcuts || ''}\nСтудент сұрағы: ${question.trim()}`,
        config: {
          systemInstruction:
            'Сіз Blender 4.2 LTS пәнінің тәжірибелі оқытушы-көмекшісісіз. Студенттің сұрағына қазақ тілінде нақты пернелер мен құрал атауларын көрсете отырып, 2-4 сөйлеммен анық жауап беріңіз.',
        },
      });

      res.json({ answer: (response.text ?? '').trim() });
    } catch (err) {
      const details = getErrorDetails(err);
      res.status(details.status).json({ error: details.message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
