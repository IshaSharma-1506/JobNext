import express from 'express';
import upload from '../middlewares/multer.js';
import {
  login,
  logout,
  register,
  updateProfile
} from '../controllers/user.controller.js';
import isAuthenticated from '../middlewares/isAuthenticated.js';

const router = express.Router();

router.post('/register', upload.single("file"), register);
router.post('/login', login);
router.get('/logout', logout);
// UPDATE PROFILE ROUTE
router.post('/profile/update', upload.single("resume"), isAuthenticated, updateProfile);

export default router;
