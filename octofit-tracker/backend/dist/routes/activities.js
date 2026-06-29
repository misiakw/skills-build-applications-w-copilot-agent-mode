"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activitiesRouter = void 0;
const express_1 = require("express");
const Activity_1 = require("../models/Activity");
exports.activitiesRouter = (0, express_1.Router)();
exports.activitiesRouter.get('/', async (_req, res) => {
    const activities = await Activity_1.ActivityModel.find().sort({ performedAt: -1 }).lean();
    res.json(activities);
});
exports.activitiesRouter.post('/', async (req, res) => {
    const activity = await Activity_1.ActivityModel.create(req.body);
    res.status(201).json(activity);
});
