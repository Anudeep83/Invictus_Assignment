const { z } = require("zod");

const knowledgeSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
});

module.exports = knowledgeSchema;
