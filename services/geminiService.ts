import { GoogleGenAI, GenerateContentResponse, Chat } from '@google/genai';
import { BOOK_TITLE } from '../constants';

let ai: GoogleGenAI | null = null;

const getAI = () => {
  if (!ai) {
    ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }
  return ai;
};

export const generateChapterContent = async (chapterTitle: string, context: string = 'summary') => {
  const client = getAI();
  if (!process.env.API_KEY) {
     // Return mock data if no key to prevent crash in preview without key
     return `**Note: API Key missing.** \n\nPlease configure process.env.API_KEY to generate real content for "${chapterTitle}".`;
  }

  const prompt = `
    You are the author and expert technical instructor for the book "${BOOK_TITLE}".
    
    The user is currently looking at: "${chapterTitle}".
    
    Task: Provide a detailed, technical, and structured response suitable for a senior engineer.
    
    Context Mode: ${context}
    
    If Context Mode is "summary":
    - Provide an Executive Summary (2 paragraphs).
    - List 5 Key Technical Takeaways (bullet points).
    - Provide a "Real-World Implementation Scenario" related to this chapter.
    
    If Context Mode is "lab":
    - Provide a Step-by-Step Technical Guide.
    - Include pseudo-code, CLI commands (e.g., AWS CLI, kubectl, or firewall syntax), or configuration snippets (JSON/YAML) relevant to the tool mentioned in the title.
    - List "Validation Steps" to confirm the configuration works.

    Format the output in clean Markdown.
  `;

  try {
    const response: GenerateContentResponse = await client.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No content generated.";
  } catch (error) {
    console.error("Gemini generation error:", error);
    return "Error generating content. Please check your API key and try again.";
  }
};

export const createChatSession = (): Chat | null => {
  const client = getAI();
  if (!process.env.API_KEY) return null;

  return client.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: `You are "ZeroTrust Bot", a specialized AI assistant for the book "${BOOK_TITLE}". You answer technical questions about Zero Trust, NIST 800-207, CISA Maturity Models, and specific vendor implementations (Palo Alto, CrowdStrike, Zscaler, AWS, Azure) mentioned in the book. Be concise, technical, and authoritative.`,
    },
  });
};
