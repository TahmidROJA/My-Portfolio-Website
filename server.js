import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();
app.use(cors()); // Allows your HTML file to communicate with this server
app.use(express.json());

// Initialize the official Gemini SDK
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/chat', async (req, res) => {
    const { message } = req.body;

    if (!message) {
        return res.status(400).json({ error: "Message is required" });
    }

    try {
        // Use the fast, cost-effective Gemini 3.5 Flash model
        // We inject system instructions so it behaves like a live support agent
        const interaction = await ai.interactions.create({
            model: "gemini-3.5-flash",
            input: `You are an elite Live Support AI agent. Answer the following user question politely, clearly, and concisely. If you do not know the answer, ask them to contact support@example.com.\n\nUser Question: ${message}`,
        });

        res.json({ reply: interaction.output_text });
    } catch (error) {
        console.error("Gemini Error:", error);
        res.status(500).json({ reply: "I'm having trouble connecting to my brain right now. Please try again later!" });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));