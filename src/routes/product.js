const express = require("express")

const productRouter = express.Router()

productRouter.get("/", ()=>{})
productRouter.post("/", ()=>{})
productRouter.put("/", ()=>{})
productRouter.delete("/", ()=>{})

module.exports = productRouter