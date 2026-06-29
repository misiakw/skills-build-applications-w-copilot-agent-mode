import { Router } from 'express';

import { LeaderboardEntryModel } from '../models/LeaderboardEntry';

export const leaderboardRouter = Router();

leaderboardRouter.get('/', async (_req, res) => {
  const entries = await LeaderboardEntryModel.find().sort({ rank: 1 }).lean();
  res.json(entries);
});

leaderboardRouter.post('/', async (req, res) => {
  const entry = await LeaderboardEntryModel.create(req.body);
  res.status(201).json(entry);
});
