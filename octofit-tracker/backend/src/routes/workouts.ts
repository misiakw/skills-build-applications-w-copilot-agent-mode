import { Router } from 'express';

import { WorkoutModel } from '../models/Workout';

export const workoutsRouter = Router();

workoutsRouter.get('/', async (_req, res) => {
  const workouts = await WorkoutModel.find().lean();
  res.json(workouts);
});

workoutsRouter.post('/', async (req, res) => {
  const workout = await WorkoutModel.create(req.body);
  res.status(201).json(workout);
});
