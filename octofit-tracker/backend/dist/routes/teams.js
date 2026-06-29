"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.teamsRouter = void 0;
const express_1 = require("express");
const Team_1 = require("../models/Team");
exports.teamsRouter = (0, express_1.Router)();
exports.teamsRouter.get('/', async (_req, res) => {
    const teams = await Team_1.TeamModel.find().lean();
    res.json(teams);
});
exports.teamsRouter.post('/', async (req, res) => {
    const team = await Team_1.TeamModel.create(req.body);
    res.status(201).json(team);
});
