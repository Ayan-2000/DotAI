import "dotenv/config";
import { TavilySearch } from "@langchain/tavily";
import { createReactAgent } from "@langchain/langgraph/prebuilt";
import { chatModel } from "./chatmodel.js";

const tools = process.env.TAVILY_API_KEY
  ? [
      new TavilySearch({
        tavilyApiKey: process.env.TAVILY_API_KEY,
        maxResults: 5,
        includeAnswer: true,
        searchDepth: "advanced"
      })
    ]
  : [];

export const agentGraph = createReactAgent({
  llm: chatModel,
  tools,
  name: "Avtaar",
  prompt:
    "Your name is Avtaar and you are a helpful assistant. " +
    "Use tavily_search when the user asks for current, recent, live, " +
    "or externally researched information."
});