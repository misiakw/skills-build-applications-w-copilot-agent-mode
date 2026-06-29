"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.usersRouter = void 0;
const express_1 = require("express");
const User_1 = require("../models/User");
exports.usersRouter = (0, express_1.Router)();
exports.usersRouter.get('/', async (_req, res) => {
    const users = await User_1.UserModel.find().lean();
    res.json(users);
});
exports.usersRouter.post('/', async (req, res) => {
    const user = await User_1.UserModel.create(req.body);
    res.status(201).json(user);
});
