import express from 'express';
import { listRecent, markRead } from '../controller/notificationController.js';

const router = express.Router();

router.get('/', listRecent);
router.put('/:id/read', markRead);

export default router;


