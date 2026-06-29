"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leaderboardRouter = void 0;
const express_1 = require("express");
const LeaderboardEntry_1 = require("../models/LeaderboardEntry");
exports.leaderboardRouter = (0, express_1.Router)();
exports.leaderboardRouter.get('/', async (_req, res) => {
    const entries = await LeaderboardEntry_1.LeaderboardEntryModel.find().sort({ rank: 1 }).lean();
    res.json(entries);
});
exports.leaderboardRouter.post('/', async (req, res) => {
    const entry = await LeaderboardEntry_1.LeaderboardEntryModel.create(req.body);
    res.status(201).json(entry);
});
