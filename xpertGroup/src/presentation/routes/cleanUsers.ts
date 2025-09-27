// Rutas Clean Architecture para usuarios
import { Router } from 'express';
import { CleanUserController } from '../controllers/CleanUserController';

const router = Router();
const cleanUserController = new CleanUserController();

// Registro de usuario
router.post('/register', cleanUserController.register);

// Login de usuario  
router.post('/login', cleanUserController.login);

export default router;