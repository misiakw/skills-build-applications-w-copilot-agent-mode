import { Router } from 'express';

import { TeamModel } from '../models/Team';

export const teamsRouter = Router();

teamsRouter.get('/', async (_req, res) => {
  const teams = await TeamModel.find().lean();
  res.json(teams);
});

teamsRouter.post('/', async (req, res) => {
  const team = await TeamModel.create(req.body);
  res.status(201).json(team);
});
