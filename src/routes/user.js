const express = require("express")

const userRouter = express.Router()

userRouter.get("/", ()=>{})
userRouter.post("/", ()=>{})
userRouter.put("/", ()=>{})
userRouter.delete("/", ()=>{})

module.exports = userRouter