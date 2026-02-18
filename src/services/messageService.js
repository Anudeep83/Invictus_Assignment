const Message = require("../models/messageModel");
const Knowledge = require("../models/knowledgeModel");
const AIService = require("./aiService");

class MessageService {
  static async processMessage(userMessage) {
    // Store user message
    await Message.create({
      role: "user",
      content: userMessage,
    });

    // Fetch all knowledge
    const knowledgeDocs = await Knowledge.find();

    const knowledgeContext = knowledgeDocs
      .map((doc) => `${doc.title}: ${doc.content}`)
      .join("\n");

    // Generate AI reply
    const aiReply = await AIService.generateReply(
      userMessage,
      knowledgeContext
    );

    // Store AI reply
    await Message.create({
      role: "assistant",
      content: aiReply,
    });

    return aiReply;
  }
}

module.exports = MessageService;
