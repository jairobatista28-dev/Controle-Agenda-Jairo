import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import {
  getDashboardMetrics,
  getMeetingsByDay,
  getMeetingsByType,
  getTopInstitutions,
  getTopCourses,
} from '../controllers/dashboardController';

const router = Router();

router.use(authMiddleware);

router.get('/metrics', getDashboardMetrics);
router.get('/by-day', getMeetingsByDay);
router.get('/by-type', getMeetingsByType);
router.get('/top-institutions', getTopInstitutions);
router.get('/top-courses', getTopCourses);

export default router;
