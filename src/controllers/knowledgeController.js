const KnowledgeService = require("../services/knowledgeService");

const addKnowledge = async (req, res, next) => {
  try {
    await KnowledgeService.createKnowledge(req.body);

    res.status(201).json({
      success: true,
      message: "Knowledge stored successfully",
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { addKnowledge };
