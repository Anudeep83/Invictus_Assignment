const express = require("express");
const { addKnowledge } = require("../controllers/knowledgeController");
const validateMiddleware = require("../middlewares/validateMiddleware");
const knowledgeSchema = require("../validators/knowledgeValidators");

const router = express.Router();

router.post("/", validateMiddleware(knowledgeSchema), addKnowledge);

module.exports = router;
