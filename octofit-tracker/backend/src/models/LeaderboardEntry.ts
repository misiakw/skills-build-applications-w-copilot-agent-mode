import { Schema, model, Types } from 'mongoose';

const leaderboardEntrySchema = new Schema(
  {
    userId: { type: Types.ObjectId, ref: 'User', required: true },
    teamId: { type: Types.ObjectId, ref: 'Team' },
    score: { type: Number, required: true, min: 0, default: 0 },
    rank: { type: Number, required: true, min: 1 },
  },
  { timestamps: true }
);

export const LeaderboardEntryModel = model('LeaderboardEntry', leaderboardEntrySchema);
