import express from 'express'
import usuarioController from "../src/controllers/usuarioController.js";
import { autenticar } from "../src/middleware/loginMiddleware.js";
import { permitir } from "../src/middleware/permissaoMiddleware.js";

const router = express.Router()

router.post('/usuario', autenticar, permitir("admin"), usuarioController.postEquipe)
router.get('/usuario', autenticar, usuarioController.getEquipe)
router.put('/usuario/:id', autenticar, permitir("admin"), usuarioController.putEquipe)
router.delete('/usuario/:id', autenticar, permitir("admin"), usuarioController.deleteEquipe)

export default router
