import express from "express"
import { googleAuth, signin, signout, signup } from "../controllers/auth.controller.js"

const authRouter = express.Router()

authRouter.post("/signin", signin)
authRouter.post("/signup", signup)
authRouter.get("/signout", signout)
authRouter.post("/google", googleAuth)

export default authRouter