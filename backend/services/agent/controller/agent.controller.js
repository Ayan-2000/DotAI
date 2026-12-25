import {
  AIMessage,
  HumanMessage,
  SystemMessage,
} from "@langchain/core/messages";
import Convo from "../model/Convo.model.js";
import Message from "../model/message.model.js";
import { agentGraph } from "../config/agentGraph.js";
import dotenv from "dotenv";
dotenv.config();

export const sendMessageToAgent = async (req, res) => {
  const { message } = req.body;
  const userId = req.headers["x-user-id"];

  if (typeof message !== "string" || message.trim() === "") {
    return res.status(400).json({
      error: "Invalid message format.",
    });
  }

  if (!userId) {
    return res.status(401).json({
      message: "User is not authenticated.",
    });
  }

  try {
    let conversation = await Convo.findOne({ userId });

    if (!conversation) {
      conversation = await Convo.create({
        userId,
        title: "New Chat",
      });
    }

    const history = await Message.find({
      conversationId: conversation._id,
    })
      .sort({ createdAt: 1 })
      .limit(50);

    await Message.create({
      conversationId: conversation._id,
      userId,
      role: "user",
      content: message.trim(),
    });

    const langChainHistory = history.map((item) =>
      item.role === "assistant"
        ? new AIMessage(item.content)
        : new HumanMessage(item.content),
    );

    const result = await agentGraph.invoke({
      messages: [
        new SystemMessage(
          "Your name is Avtaar and you are a helpful assistant.",
        ),
        ...langChainHistory,
        new HumanMessage(message.trim()),
      ],
    });

    const lastMessage = result.messages[result.messages.length - 1];

    const reply =
      typeof lastMessage.content === "string"
        ? lastMessage.content
        : JSON.stringify(lastMessage.content);

    await Message.create({
      conversationId: conversation._id,
      userId,
      role: "assistant",
      content: reply,
    });

    return res.status(200).json({
      reply,
      conversationId: conversation._id,
    });
  } catch (error) {
    console.log(`Chat model request failed: ${error}`);
    return res.status(500).json({
      message: "Could not generate a reply.",
    });
  }
};
