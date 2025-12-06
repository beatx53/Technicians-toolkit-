
import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";

const apiKey = process.env.API_KEY || ''; // Ensure this is set in your environment
const ai = new GoogleGenAI({ apiKey });

export const identifyToolWithGemini = async (base64Image: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg',
              data: base64Image
            }
          },
          {
            text: `Identify this automotive tool. Provide the output in the following JSON format without markdown code blocks:
            {
              "toolName": "Name of the tool",
              "description": "Brief description of what it does",
              "usageSteps": ["Step 1", "Step 2", "Step 3"]
            }`
          }
        ]
      }
    });
    
    return response.text || "{}";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    throw error;
  }
};

export const identifyToolByName = async (toolName: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            text: `Provide detailed information for the automotive tool: "${toolName}". 
            Provide the output in the following JSON format without markdown code blocks:
            {
              "toolName": "${toolName}",
              "description": "Brief description of what it does",
              "usageSteps": ["Step 1", "Step 2", "Step 3"]
            }`
          }
        ]
      }
    });
    
    return response.text || "{}";
  } catch (error) {
    console.error("Gemini Text Error:", error);
    throw error;
  }
};

export const diagnoseFaultWithGemini = async (description: string, base64Image?: string): Promise<string> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const parts: any[] = [{ text: `Act as a senior master technician. Diagnose the following vehicle fault: "${description}". Provide a probable diagnosis and a numbered list of repair steps. Keep it concise but professional.` }];
    
    if (base64Image) {
      parts.unshift({
        inlineData: {
          mimeType: 'image/jpeg',
          data: base64Image
        }
      });
    }

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts }
    });

    return response.text || "Unable to generate diagnosis.";
  } catch (error) {
    console.error("Gemini Diagnosis Error:", error);
    throw error;
  }
};

export const createChatSession = (): Chat => {
  if (!apiKey) throw new Error("API Key missing");
  
  return ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: "You are an expert automotive technical assistant named 'TechBot'. You are fluent in English, Sinhala, and Tamil. If the user asks in a specific language, reply in that language. Provide detailed technical steps, safety warnings, and clear explanations for automotive repairs.",
    }
  });
};

export const generateCircuitGuide = async (topic: string): Promise<any> => {
  if (!apiKey) throw new Error("API Key missing");

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            text: `You are an expert automotive electrician. The user wants to build the following circuit: "${topic}".
            Provide a guide in valid JSON format.
            Structure:
            {
              "title": "Formal Title of Circuit",
              "description": "Brief explanation of how it works",
              "components": ["Component 1", "Component 2 (Rating)"],
              "steps": ["Step 1 detailed", "Step 2 detailed"],
              "connections": [
                {"from": "Battery Positive", "to": "Fuse (20A)", "type": "Power"},
                {"from": "Fuse", "to": "Relay Pin 30", "type": "Power"}
              ],
              "tips": ["Safety tip 1", "Common mistake"]
            }`
          }
        ]
      },
      config: {
        responseMimeType: 'application/json'
      }
    });

    return response.text ? JSON.parse(response.text) : null;
  } catch (error) {
    console.error("Gemini Circuit Error:", error);
    throw error;
  }
};
