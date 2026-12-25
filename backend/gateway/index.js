import express from "express"
import dotenv from "dotenv"
dotenv.config()
import cors from "cors"
import cookieParser from "cookie-parser"
import { protect } from "./middleware/protect.middleware.js"
import { proxyWithHeader } from "./utils/proxyWithHeader.js"
import { getCurrentUser } from "./controller/getUser.controller.js"
import proxy from "express-http-proxy"

const app = express()
const port = process.env.PORT || 3000

app.use(express.json())
app.use(cors({
    origin:process.env.FRONTEND_URL,
    credentials:true
}))
app.use(cookieParser())

app.use("/api/auth", proxy(process.env.AUTH_SERVICE_URL))
app.use("/api/agent", protect, proxyWithHeader(process.env.AGENT_SERVICE_URL))

app.get("/",(req, res)=>{
    return res.status(200).json({message:"Hey its from k8s"})
})

app.get("/api/me", protect, getCurrentUser)

app.listen(port,()=>{
    console.log(`Server is running on ${port}`)
})