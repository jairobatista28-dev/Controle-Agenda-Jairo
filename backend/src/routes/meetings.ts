import { Router } from 'express';
import { authMiddleware } from '../middleware/auth';
import {
  createMeeting,
  getMeetings,
  getMeetingById,
  updateMeeting,
  deleteMeeting,
  getWeeklyView,
} from '../controllers/meetingController';

const router = Router();

router.use(authMiddleware);

router.post('/', createMeeting);
router.get('/', getMeetings);
router.get('/weekly', getWeeklyView);
router.get('/:id', getMeetingById);
router.put('/:id', updateMeeting);
router.delete('/:id', deleteMeeting);

export default router;
