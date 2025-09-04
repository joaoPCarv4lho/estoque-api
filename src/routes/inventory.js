const express = require("express")

const inventRouter = express.Router()

inventRouter.get("/", ()=>{})
inventRouter.get("/:id", ()=>{})
inventRouter.post("/", ()=>{})
inventRouter.put("/", ()=>{})
inventRouter.delete("/", ()=>{})

module.exports = inventRouter