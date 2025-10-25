import express from 'express';
import cuentasController from '../controllers/cuentas_controller.js';

const router = express.Router();

router.get('/', cuentasController.getCuentaByQuery);

router.get('/:id', cuentasController.getCuentaById);

router.get('/extra/balance', cuentasController.getCuentasBalance);

export default router;
