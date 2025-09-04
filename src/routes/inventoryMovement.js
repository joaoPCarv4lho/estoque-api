const express = require("express")

const inventMoveRouter = express.Router()

inventMoveRouter.get("/", ()=>{})
inventMoveRouter.get("/:id", ()=>{})
inventMoveRouter.post("/", ()=>{})
inventMoveRouter.put("/", ()=>{})
inventMoveRouter.delete("/", ()=>{})

module.exports = inventMoveRouter