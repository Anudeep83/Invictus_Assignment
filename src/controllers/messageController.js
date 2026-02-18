const MessageService = require("../services/messageService");

const sendMessage = async (req, res, next) => {
  try {
    const { message } = req.body;

    const reply = await MessageService.processMessage(message);

    res.status(200).json({
      success: true,
      data: { reply },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { sendMessage };
