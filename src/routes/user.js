const express = require("express")

const userRouter = express.Router()

//opções do usuário por si só 
userRouter.get("/", ()=>{})
userRouter.put("/", ()=>{})
userRouter.delete("/", ()=>{})

//opções de admin
userRouter.post("/", ()=>{})
userRouter.get("/", ()=>{})
userRouter.get("/:id", ()=>{})
userRouter.put("/:id",()=>{})
userRouter.delete("/:id", ()=>{})

module.exports = userRouter