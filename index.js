const express = require("express")
const database = require("./src/database")
const orgRouter = require("./src/routes/organization")
const userRouter = require("./src/routes/user")
const inventRouter = require("./src/routes/inventory")
const inventMoveRouter = require("./src/routes/inventoryMovement")
const productRouter = require("./src/routes/product")

const port = 8080
const app = express()

app.use(express.json())

app.use('/api/v1/login', ()=>{})

app.use('/api/v1/organization', orgRouter)
app.use('/api/v1/user', userRouter)
app.use('/api/v1/inventory', inventRouter)
app.use('/api/v1/inventoryMovement', inventMoveRouter)
app.use('/api/v1/product', productRouter)

database.db
    .sync({force: true})
    .then((_)=>{
        app.listen(port, ()=>{
            console.log(`Servidor rodando na porta ${port}`)
        })
    })
    .catch((e)=>{
        console.error(`Não foi possível conectar com o banco: ${e}`)
    })