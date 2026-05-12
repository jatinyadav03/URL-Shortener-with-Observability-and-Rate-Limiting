import mongoose from 'mongoose';

const ClickSchema = new mongoose.Schema({
  urlId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Url',
    required: true,
    index: true,
  },
  shortCode: {
    type: String,
    required: true,
  },
  ipHash: {
    type: String,
    required: true,
  },
  userAgent: {
    type: String,
  },
  referrer: {
    type: String,
  },
  timestamp: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Click || mongoose.model('Click', ClickSchema);
