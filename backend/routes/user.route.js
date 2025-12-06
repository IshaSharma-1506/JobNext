import express from 'express';
import upload from '../middlewares/multer.js';
import { login, logout, register, updateProfile } from '../controllers/user.controller.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';
const router = express();
router.post("/profile/update", upload.single("resume"), isAuthenticated, updateProfile)
router.route('/register').post(register);
router.route('/login').post(login);
router.route('/logout').get(logout);
router.route('/profile/update').post(isAuthenticated, updateProfile);

export default router;