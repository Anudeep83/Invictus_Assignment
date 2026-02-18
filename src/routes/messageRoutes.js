const express = require("express");
const { sendMessage } = require("../controllers/messageController");
const validateMiddleware = require("../middlewares/validateMiddleware");
const messageSchema = require("../validators/messageValidators");

const router = express.Router();

router.post("/", validateMiddleware(messageSchema), sendMessage);

module.exports = router;
