"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const cors_1 = __importDefault(require("cors"));
const dotenv_1 = __importDefault(require("dotenv"));
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const activities_1 = require("./routes/activities");
const leaderboard_1 = require("./routes/leaderboard");
const teams_1 = require("./routes/teams");
const users_1 = require("./routes/users");
const workouts_1 = require("./routes/workouts");
dotenv_1.default.config();
const app = (0, express_1.default)();
const port = 8000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/octofit_db';
const codespaceName = process.env.CODESPACE_NAME;
const baseUrl = codespaceName ? `https://${codespaceName}-8000.app.github.dev` : `http://localhost:${port}`;
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use('/api/users', users_1.usersRouter);
app.use('/api/teams', teams_1.teamsRouter);
app.use('/api/activities', activities_1.activitiesRouter);
app.use('/api/leaderboard', leaderboard_1.leaderboardRouter);
app.use('/api/workouts', workouts_1.workoutsRouter);
app.get('/api/health', (_req, res) => {
    res.json({
        ok: true,
        service: 'octofit-backend',
        baseUrl,
        routes: {
            users: `${baseUrl}/api/users/`,
            teams: `${baseUrl}/api/teams/`,
            activities: `${baseUrl}/api/activities/`,
            leaderboard: `${baseUrl}/api/leaderboard/`,
            workouts: `${baseUrl}/api/workouts/`,
        },
    });
});
app.use((error, _req, res, _next) => {
    const message = error instanceof Error ? error.message : 'Unexpected server error';
    res.status(500).json({ message });
});
const startServer = async () => {
    try {
        await mongoose_1.default.connect(mongoUri);
        console.log(`Connected to MongoDB at ${mongoUri}`);
        app.listen(port, () => {
            console.log(`OctoFit backend listening on ${baseUrl}`);
        });
    }
    catch (error) {
        console.error('Failed to start backend:', error);
        process.exit(1);
    }
};
void startServer();
