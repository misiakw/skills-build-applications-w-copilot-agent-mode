"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importStar(require("mongoose"));
const database_1 = require("../database");
const Activity_1 = require("../models/Activity");
const LeaderboardEntry_1 = require("../models/LeaderboardEntry");
const Team_1 = require("../models/Team");
const User_1 = require("../models/User");
const Workout_1 = require("../models/Workout");
const seed = async () => {
    console.log('Seed the octofit_db database with test data');
    await (0, database_1.connectToDatabase)();
    console.log(`Connected to MongoDB at ${(0, database_1.getMongoUri)()}`);
    await Promise.all([
        User_1.UserModel.deleteMany({}),
        Team_1.TeamModel.deleteMany({}),
        Activity_1.ActivityModel.deleteMany({}),
        LeaderboardEntry_1.LeaderboardEntryModel.deleteMany({}),
        Workout_1.WorkoutModel.deleteMany({}),
    ]);
    const userIds = [new mongoose_1.Types.ObjectId(), new mongoose_1.Types.ObjectId(), new mongoose_1.Types.ObjectId(), new mongoose_1.Types.ObjectId()];
    const [annaId, marcoId, priyaId, jamalId] = userIds;
    const teamIds = [new mongoose_1.Types.ObjectId(), new mongoose_1.Types.ObjectId()];
    const [alphaTeamId, summitTeamId] = teamIds;
    await User_1.UserModel.insertMany([
        {
            _id: annaId,
            email: 'anna.nowak@octofit.test',
            displayName: 'Anna Nowak',
            profileImageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=240',
        },
        {
            _id: marcoId,
            email: 'marco.silva@octofit.test',
            displayName: 'Marco Silva',
            profileImageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=240',
        },
        {
            _id: priyaId,
            email: 'priya.shah@octofit.test',
            displayName: 'Priya Shah',
            profileImageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=240',
        },
        {
            _id: jamalId,
            email: 'jamal.brown@octofit.test',
            displayName: 'Jamal Brown',
            profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=240',
        },
    ]);
    await Team_1.TeamModel.insertMany([
        {
            _id: alphaTeamId,
            name: 'Team Alpha Stride',
            ownerId: annaId,
            memberIds: [annaId, priyaId],
        },
        {
            _id: summitTeamId,
            name: 'Summit Sprinters',
            ownerId: marcoId,
            memberIds: [marcoId, jamalId],
        },
    ]);
    await Activity_1.ActivityModel.insertMany([
        {
            userId: annaId,
            type: 'Run',
            durationMinutes: 42,
            caloriesBurned: 480,
            performedAt: new Date('2026-06-20T06:30:00.000Z'),
        },
        {
            userId: priyaId,
            type: 'Cycling',
            durationMinutes: 55,
            caloriesBurned: 620,
            performedAt: new Date('2026-06-22T07:10:00.000Z'),
        },
        {
            userId: marcoId,
            type: 'Strength',
            durationMinutes: 50,
            caloriesBurned: 430,
            performedAt: new Date('2026-06-24T18:00:00.000Z'),
        },
        {
            userId: jamalId,
            type: 'HIIT',
            durationMinutes: 30,
            caloriesBurned: 390,
            performedAt: new Date('2026-06-25T12:20:00.000Z'),
        },
        {
            userId: annaId,
            type: 'Yoga',
            durationMinutes: 35,
            caloriesBurned: 180,
            performedAt: new Date('2026-06-26T05:45:00.000Z'),
        },
    ]);
    await LeaderboardEntry_1.LeaderboardEntryModel.insertMany([
        {
            userId: priyaId,
            teamId: alphaTeamId,
            score: 1240,
            rank: 1,
        },
        {
            userId: annaId,
            teamId: alphaTeamId,
            score: 1160,
            rank: 2,
        },
        {
            userId: marcoId,
            teamId: summitTeamId,
            score: 1030,
            rank: 3,
        },
        {
            userId: jamalId,
            teamId: summitTeamId,
            score: 980,
            rank: 4,
        },
    ]);
    await Workout_1.WorkoutModel.insertMany([
        {
            userId: annaId,
            title: '5K Tempo Builder',
            description: 'Warm-up jog, tempo intervals, cool down and mobility.',
            difficulty: 'intermediate',
        },
        {
            userId: priyaId,
            title: 'Endurance Ride + Core',
            description: '45-minute zone 2 ride followed by 10 minutes core stability.',
            difficulty: 'intermediate',
        },
        {
            userId: marcoId,
            title: 'Upper Body Power Circuit',
            description: 'Superset push, pull and loaded carries in 4 rounds.',
            difficulty: 'advanced',
        },
        {
            userId: jamalId,
            title: 'Beginner HIIT Foundation',
            description: 'Short work-rest intervals focused on movement quality.',
            difficulty: 'beginner',
        },
    ]);
    const [usersCount, teamsCount, activitiesCount, leaderboardCount, workoutsCount] = await Promise.all([
        User_1.UserModel.countDocuments(),
        Team_1.TeamModel.countDocuments(),
        Activity_1.ActivityModel.countDocuments(),
        LeaderboardEntry_1.LeaderboardEntryModel.countDocuments(),
        Workout_1.WorkoutModel.countDocuments(),
    ]);
    console.log(`Seed complete: users=${usersCount}, teams=${teamsCount}, activities=${activitiesCount}, leaderboard=${leaderboardCount}, workouts=${workoutsCount}`);
};
void seed()
    .catch((error) => {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
})
    .finally(async () => {
    await mongoose_1.default.disconnect();
});
