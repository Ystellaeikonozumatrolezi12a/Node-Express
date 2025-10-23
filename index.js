import express from "express"

const app = express()
const port = 3333

app.get("/", (request, response) => {
    response.send("<h1>Você está no backend!</h1>")
}) 

app.listen(port, () => {
    console.log(`Servidor rodando na porta: ${port}!`)
} )