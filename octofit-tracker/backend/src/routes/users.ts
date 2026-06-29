import { Router } from 'express';

import { UserModel } from '../models/User';

export const usersRouter = Router();

usersRouter.get('/', async (_req, res) => {
  const users = await UserModel.find().lean();
  res.json(users);
});

usersRouter.post('/', async (req, res) => {
  const user = await UserModel.create(req.body);
  res.status(201).json(user);
});
