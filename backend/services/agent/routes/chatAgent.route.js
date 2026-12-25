import express from "express"
import { sendMessageToAgent } from "../controller/agent.controller.js"

const aiRoute = express.Router()

aiRoute.post("/chat", sendMessageToAgent)


export default aiRoute