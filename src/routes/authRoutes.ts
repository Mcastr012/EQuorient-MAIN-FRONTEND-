import { Router } from 'express';
import { login, refresh, logout } from '../controllers/authController';
import { createUser } from '../controllers/userController';

const router = Router();

router.post('/register', createUser);
router.post('/login', login);
router.post('/refresh', refresh);
router.post('/logout', logout);

export default router;
