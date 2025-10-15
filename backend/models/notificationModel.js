import mongoose from 'mongoose';

const notificationSchema = new mongoose.Schema({
  audience: { type: String, enum: ['user', 'admin', 'all'], required: true, index: true },
  type: { type: String, enum: ['blog', 'property', 'user'], required: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  link: { type: String },
  read: { type: Boolean, default: false },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true });

notificationSchema.index({ createdAt: -1 });

const Notification = mongoose.model('Notification', notificationSchema);

export default Notification;


