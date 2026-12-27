import { Router } from 'express';
import * as menuItems from '../controllers/menuItems.controller.js';
import { checkId } from '../middleware/checkId.js';

const router = Router();

router.get('/', menuItems.list);
router.get('/:id', checkId, menuItems.getOne);
router.post('/', menuItems.create);
router.patch('/:id', checkId, menuItems.update);
router.delete('/:id', checkId, menuItems.remove);

export default router;