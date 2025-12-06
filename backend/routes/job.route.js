import isAuthenticated from '../middlewares/isAuthenticated.js';
import { getAdminJobs, getAllJobs, getJobById, jobPost } from '../controllers/job.controller.js';
import express from 'express';
const router = express();

router.route('/post').post(isAuthenticated, jobPost);
router.route('/get').get(isAuthenticated, getAllJobs);
router.route('/getadminjobs').get(isAuthenticated, getAdminJobs);
router.route('/get/:id').get(isAuthenticated, getJobById);

export default router;