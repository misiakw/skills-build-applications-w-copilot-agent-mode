import { Router } from 'express';

import { ActivityModel } from '../models/Activity';

export const activitiesRouter = Router();

activitiesRouter.get('/', async (_req, res) => {
  const activities = await ActivityModel.find().sort({ performedAt: -1 }).lean();
  res.json(activities);
});

activitiesRouter.post('/', async (req, res) => {
  const activity = await ActivityModel.create(req.body);
  res.status(201).json(activity);
});
