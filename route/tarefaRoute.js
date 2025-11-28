import express from 'express'
import tarefaController from '../src/controllers/tarefaController.js'
import { autenticar } from "../src/middleware/loginMiddleware.js";
import { permitir } from "../src/middleware/permissaoMiddleware.js";

const router = express.Router()

router.post('/tarefa', autenticar, permitir("admin"), tarefaController.postTarefa)
router.get('/tarefa', tarefaController.getTarefa)
router.put('/tarefa/:id', tarefaController.putTarefa)
router.delete('/tarefa/:id', autenticar, permitir("admin"), tarefaController.deleteTarefa)



export default router