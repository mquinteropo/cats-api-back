// Rutas Clean Architecture para gatos
import { Router } from 'express';
import { CleanCatController } from '../controllers/CleanCatController';
import { authMiddleware } from '../../middleware/auth';

const router = Router();
const cleanCatController = new CleanCatController();

// Todas las rutas de gatos requieren autenticación
router.use(authMiddleware);

// Obtener todas las razas de gatos
router.get('/', cleanCatController.getAllBreeds);

// Obtener raza específica por ID
router.get('/:id', cleanCatController.getBreedById);

// Obtener imágenes de una raza específica
router.get('/:id/images', cleanCatController.getImagesByBreedId);

export default router;