import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"


const app = express()

app.use(express.json())

app.use(cors({
    credentials : true,
    origin : 'http://localhost:5173'
}))

app.use(cookieParser())

import userRouter from "./routes.js"

app.use("/user",userRouter)

export {
    app
}