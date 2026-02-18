const OpenAI = require("openai");
const { OPENAI_API_KEY, OPENAI_MODEL } = require("../config/env");

const openai = new OpenAI({
  apiKey: OPENAI_API_KEY,
});

class AIService {
  static async generateReply(userMessage, knowledgeContext) {
    try {
      const systemPrompt = `
You are a helpful AI assistant.
Use the provided knowledge when relevant.
If the answer is not in knowledge, respond normally.

Knowledge:
${knowledgeContext || "No knowledge available."}
`;

      const response = await openai.chat.completions.create({
        model: OPENAI_MODEL,
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userMessage },
        ],
        temperature: 0.7,
      });

      return response.choices?.[0]?.message?.content || "No response generated.";
    } catch (error) {
      console.error("OpenAI Error:", error.message);
      throw new Error("AI service failed");
    }
  }
}

module.exports = AIService;
