const Knowledge = require("../models/knowledgeModel");

class KnowledgeService {
  static async createKnowledge(data) {
    return await Knowledge.create(data);
  }

  static async getAllKnowledge() {
    return await Knowledge.find();
  }
}

module.exports = KnowledgeService;
