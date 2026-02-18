const express = require("express");
const messageRoutes = require("./routes/messageRoutes");
const knowledgeRoutes = require("./routes/knowledgeRoutes");
const errorMiddleware = require("./middlewares/errorMiddleware");

const app = express();

app.use(express.json());

// Routes
app.use("/api/messages", messageRoutes);
app.use("/api/knowledge", knowledgeRoutes);

// Global Error Handler
app.use(errorMiddleware);

module.exports = app;
