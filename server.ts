import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK to avoid startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      try {
        aiClient = new GoogleGenAI({
          apiKey: apiKey,
          httpOptions: {
            headers: {
              "User-Agent": "aistudio-build",
            },
          },
        });
        console.log("Gemini API Client initialized successfully.");
      } catch (err) {
        console.error("Failed to initialize Gemini Client:", err);
      }
    } else {
      console.warn("GEMINI_API_KEY environment variable is missing or placeholder. Running in fallback simulated chat mode.");
    }
  }
  return aiClient;
}

// REST API endpoint for character chat simulation
app.post("/api/chat", async (req, res) => {
  const { messages, matchProfile } = req.body;

  if (!matchProfile || !matchProfile.name) {
    return res.status(400).json({ error: "Missing matchProfile parameter" });
  }

  const client = getGeminiClient();

  if (client) {
    try {
      const name = matchProfile.name;
      const age = matchProfile.age || "unknown";
      const job = matchProfile.job || "unknown";
      const address = matchProfile.address || "unknown";
      const bio = matchProfile.bio || "No bio provided.";
      const gender = matchProfile.gender || "unknown";

      const systemInstruction = `You are roleplaying as ${name}, a ${age}-year-old ${gender} working as a "${job}" living in ${address}. 
Your dating profile bio is: "${bio}". 
You are chatting with a user on "Petraa", a mobile dating app, after a mutual match.
Chat with the user naturally, playfully, and engagingly as a potential romantic match. 
Keep your replies conversational, short, and suited for a mobile messaging interface (typically 1 to 3 sentences).
Do NOT act like an AI assistant. Do NOT use markdown headings or lists. Never break character.
If they ask for contact details, feel free to share your simulated Telegram username if provided (${matchProfile.telegram || "@petraa_user"}).`;

      // Construct conversational context for Gemini
      // Mapping custom conversation to a standard prompt
      let promptText = "Here is the conversation so far. Please write your next message in character as the match profile.\n\n";
      
      const lastMessages = (messages || []).slice(-10); // keep last 10 messages for context
      lastMessages.forEach((m: { sender: string; text: string }) => {
        const speaker = m.sender === "user" ? "User" : name;
        promptText += `${speaker}: ${m.text}\n`;
      });
      promptText += `${name}:`;

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptText,
        config: {
          systemInstruction: systemInstruction,
          temperature: 1.0,
        },
      });

      const reply = response.text?.trim() || `Hey there! I'm ${name}. Great matching with you!`;
      return res.json({ reply });
    } catch (error: any) {
      console.error("Gemini API Error:", error);
      // Fallback response on error
      return res.json({
        reply: getFallbackReply(matchProfile.name, messages || []),
        isFallback: true,
      });
    }
  } else {
    // Standard rule-based fallback if Gemini is not configured
    return res.json({
      reply: getFallbackReply(matchProfile.name, messages || []),
      isFallback: true,
    });
  }
});

// A nice set of smart matching responses
function getFallbackReply(name: string, messages: { sender: string; text: string }[]): string {
  const lastUserMsg = [...messages].reverse().find(m => m.sender === "user")?.text?.toLowerCase() || "";
  
  if (lastUserMsg.includes("hello") || lastUserMsg.includes("hey") || lastUserMsg.includes("hi")) {
    return `Hey there! 😊 So glad we matched! How's your day going?`;
  }
  if (lastUserMsg.includes("what do you do") || lastUserMsg.includes("job") || lastUserMsg.includes("work")) {
    return `I work in my field, which keeps me busy but I always find time for a fun conversation! What about you?`;
  }
  if (lastUserMsg.includes("hobby") || lastUserMsg.includes("hobbies") || lastUserMsg.includes("like to do") || lastUserMsg.includes("fun")) {
    return `I love exploring new places, listening to music, and meeting interesting people. What's your favorite weekend activity?`;
  }
  if (lastUserMsg.includes("telegram") || lastUserMsg.includes("number") || lastUserMsg.includes("phone") || lastUserMsg.includes("contact")) {
    return `I'd love to chat on Telegram! Let's get to know each other a bit more here first though 😉`;
  }
  
  const fallbacks = [
    `That sounds super interesting! Tell me more about it? ✨`,
    `Haha, I love that! 😂 We definitely have a similar sense of humor.`,
    `So tell me, what caught your eye on my profile? 😉`,
    `I'm really enjoying chatting with you. What are you looking for on Petraa?`,
    `Wow! That's awesome. Let's grab coffee or bubble tea sometime soon? ☕️`,
  ];
  
  // Pick a random fallback
  const index = Math.abs(lastUserMsg.length + messages.length) % fallbacks.length;
  return fallbacks[index];
}

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Petraa backend running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
