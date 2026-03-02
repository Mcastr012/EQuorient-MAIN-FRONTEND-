import { Router } from 'express';
import { createUser, getUser, updateProfile } from '../controllers/userController';

const router = Router();

router.post('/', createUser);
router.get('/:userId', getUser);
router.put('/:userId/profile', updateProfile);

export default router;
