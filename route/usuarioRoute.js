import express from 'express'
import usuarioController from "../src/controllers/usuarioController.js";

const router = express.Router()

router.post('/usuario', usuarioController.postUsuario)
router.get('/usuario', usuarioController.getUsuario)
router.put('/usuario/:id',usuarioController.putUsuario)
router.delete('/usuario/:id', usuarioController.deleteUsuario)

export default router
