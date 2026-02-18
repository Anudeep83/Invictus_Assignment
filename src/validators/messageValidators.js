const { z } = require("zod");

const messageSchema = z.object({
  message: z.string().min(1).max(2000),
});

module.exports = messageSchema;
