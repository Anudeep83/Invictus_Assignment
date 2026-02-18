const mongoose = require("mongoose");

const knowledgeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

// Future-proofing for search
knowledgeSchema.index({ title: "text", content: "text" });

module.exports = mongoose.model("Knowledge", knowledgeSchema);
