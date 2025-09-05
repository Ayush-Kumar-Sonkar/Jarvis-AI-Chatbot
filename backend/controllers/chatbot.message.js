import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const Message = async (req, res) => {
  try {
    const { text } = req.body;
    if (!text?.trim()) {
      return res.status(400).json({ error: "Text can't be empty" });
    }

    // Create user message
    // (optional: save to DB like before)
    
    // Generate response from Gemini
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(text);
    const botResponse = result.response.text();

    return res.status(200).json({
      userMessage: text,
      botMessage: botResponse,
    });
  } catch (error) {
    console.error("Error in Message controller:", error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
