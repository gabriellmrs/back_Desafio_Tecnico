import express from 'express'
import dotenv from 'dotenv'
import { connectioToDataBase } from './src/db/connection.js'
import tarefaRoute from './route/tarefaRoute.js'
import usuarioRoute from './route/usuarioRoute.js'
import cors from 'cors';

dotenv.config()
const app = express()
app.use(express.json())
app.use(cors())
const PORT = process.env.PORT

connectioToDataBase()

app.use(tarefaRoute)
app.use(usuarioRoute)

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})