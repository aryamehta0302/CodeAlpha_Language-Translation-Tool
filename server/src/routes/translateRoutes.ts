import { Router } from 'express';
import { translateController } from '../controllers/translateController';

const router = Router();

// POST /api/translate
router.post('/translate', translateController);

export default router;
