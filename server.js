import express from 'express'
import dotenv from 'dotenv'
import { connectioToDataBase } from './src/db/connection.js'
import tarefaRoute from './route/tarefaRoute.js'
import usuarioRoute from './route/usuarioRoute.js'
import projetoRoute from './route/projetoRoute.js'
import loginRoute from './route/loginRoute.js'
import './src/service/notificacaoService.js'


dotenv.config()
const app = express()
app.use(express.json())

const PORT = process.env.PORT

connectioToDataBase()

app.use(loginRoute)
app.use(tarefaRoute)
app.use(usuarioRoute)
app.use(projetoRoute)

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`)
})