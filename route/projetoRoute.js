import express from 'express'
import projetoController from '../src/controllers/projetoController.js'
import { autenticar } from "../src/middleware/loginMiddleware.js";
import { permitir } from "../src/middleware/permissaoMiddleware.js";

const router = express.Router()

router.post('/projeto', autenticar, permitir('admin'), projetoController.postProjeto)
router.get('/projeto', projetoController.getProjeto)
router.get('/projeto/:status', projetoController.getStatusProjeto)
router.put('/projeto/:id',autenticar, permitir('admin'), projetoController.putProjeto)
router.delete('/projeto/:id',autenticar, permitir('admin'), projetoController.deleteProjeto)
router.get('/projeto/:id/detalhes', projetoController.getDetalhesCompletoDoProjeto)


export default router
