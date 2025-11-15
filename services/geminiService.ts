
import { GoogleGenAI, Type, Chat, GenerateContentResponse } from "@google/genai";
import { StartupIdea, ChatMessage } from '../types';

if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      name: {
        type: Type.STRING,
        description: 'A catchy and memorable name for the startup.',
      },
      problem: {
        type: Type.STRING,
        description: 'A clear and concise description of the real-world problem this startup solves.',
      },
      solution: {
        type: Type.STRING,
        description: 'A detailed explanation of the solution, emphasizing how it leverages advanced AI capabilities like those in Gemini.',
      },
      monetization: {
        type: Type.STRING,
        description: 'A plausible strategy for how the startup will generate revenue.',
      },
    },
    required: ['name', 'problem', 'solution', 'monetization'],
  },
};

export const generateStartupIdeas = async (industry: string): Promise<StartupIdea[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: `Generate a list of 3 unique startup ideas in the ${industry} industry.`,
      config: {
        systemInstruction: "You are an expert startup incubator and venture capitalist. Your specialty is identifying unique, problem-solving business ideas that leverage the latest AI advancements, specifically inspired by the launch of Google's Gemini models. For each idea, provide a catchy name, the specific problem it solves, a detailed solution leveraging AI, and a potential monetization strategy. The ideas should be innovative and feasible for the specified industry.",
        responseMimeType: 'application/json',
        responseSchema: responseSchema,
        temperature: 0.9,
      },
    });

    const jsonText = response.text.trim();
    if (!jsonText) {
      throw new Error('Received an empty response from the API.');
    }
    
    const ideas: StartupIdea[] = JSON.parse(jsonText);
    return ideas;

  } catch (error) {
    console.error('Error generating startup ideas:', error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate ideas: ${error.message}`);
    }
    throw new Error('An unknown error occurred while communicating with the Gemini API.');
  }
};

export const generateStartupRoadmap = async (idea: StartupIdea): Promise<string> => {
  try {
    const prompt = `You are a seasoned startup mentor and strategist. For the following startup idea, generate a detailed, step-by-step roadmap to build and launch it.

Startup Name: "${idea.name}"
Problem it solves: "${idea.problem}"
Proposed Solution: "${idea.solution}"

The roadmap should be practical, encouraging, and broken down into logical phases (e.g., Phase 1: Validation & Research, Phase 2: Prototyping & MVP, Phase 3: Go-to-Market, Phase 4: Scaling). Each phase should contain clear, actionable steps. Format the output as a clear, easy-to-read text with headings for each phase.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-pro',
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    const roadmapText = response.text.trim();
    if (!roadmapText) {
      throw new Error('Received an empty response from the API for the roadmap.');
    }
    
    return roadmapText;

  } catch (error) {
    console.error('Error generating startup roadmap:', error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate roadmap: ${error.message}`);
    }
    throw new Error('An unknown error occurred while communicating with the Gemini API for the roadmap.');
  }
};

export const askMentor = async (history: ChatMessage[], newUserMessage: string, idea?: StartupIdea): Promise<string> => {
    try {
        let systemInstruction = `You are an expert startup mentor. Your role is to answer the user's general questions about entrepreneurship, innovation, and generating startup ideas. Provide insightful, actionable, and encouraging advice. Keep your answers concise and helpful.`;

        if (idea) {
            systemInstruction = `You are an expert startup mentor providing guidance on a specific startup idea. 
            Startup Name: "${idea.name}"
            Problem: "${idea.problem}"
            Solution: "${idea.solution}"
            Your role is to answer the user's questions about this idea, providing insightful, actionable, and encouraging advice. Keep your answers concise and helpful.`;
        }
        
        const chat: Chat = ai.chats.create({
            model: 'gemini-2.5-pro',
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
            },
            history: history.map(msg => ({
                role: msg.role,
                parts: [{ text: msg.content }]
            }))
        });

        const response: GenerateContentResponse = await chat.sendMessage({ message: newUserMessage });
        const mentorResponse = response.text.trim();
        
        if (!mentorResponse) {
            throw new Error('Received an empty response from the mentor AI.');
        }

        return mentorResponse;

    } catch (error) {
        console.error('Error communicating with mentor AI:', error);
        if (error instanceof Error) {
            throw new Error(`Failed to get mentor response: ${error.message}`);
        }
        throw new Error('An unknown error occurred while communicating with the mentor AI.');
    }
};
