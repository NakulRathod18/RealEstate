import Notification from '../models/notificationModel.js';

export const listRecent = async (req, res) => {
  try {
    const audience = req.query.audience || 'user';
    const days = parseInt(req.query.days || '7', 10);
    const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

    const filter = { createdAt: { $gte: cutoff } };
    if (audience !== 'all') filter.audience = audience;

    const notifications = await Notification.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json({ success: true, notifications });
  } catch (e) {
    console.error('Error listing notifications:', e);
    res.status(500).json({ success: false, message: 'Error listing notifications' });
  }
};

export const markRead = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await Notification.findByIdAndUpdate(id, { read: true }, { new: true });
    if (!updated) return res.status(404).json({ success: false, message: 'Not found' });
    res.json({ success: true, notification: updated });
  } catch (e) {
    console.error('Error marking read:', e);
    res.status(500).json({ success: false, message: 'Error marking read' });
  }
};

export const createNotification = async (payload) => {
  try {
    const n = await Notification.create(payload);
    return n;
  } catch (e) {
    console.error('Error creating notification:', e.message);
    return null;
  }
};


