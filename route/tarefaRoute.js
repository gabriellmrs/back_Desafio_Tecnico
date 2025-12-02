import express from 'express'
import tarefaController from '../src/controllers/tarefaController.js'

const router = express.Router()

router.post('/tarefa', tarefaController.postTarefa)
router.get('/tarefa', tarefaController.getTarefa)
router.put('/tarefa/:id', tarefaController.putTarefa)
router.delete('/tarefa/:id', tarefaController.deleteTarefa)



export default router