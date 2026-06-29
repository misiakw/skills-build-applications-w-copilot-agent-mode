import mongoose, { Types } from 'mongoose';

import { connectToDatabase, getMongoUri } from '../database';
import { ActivityModel } from '../models/Activity';
import { LeaderboardEntryModel } from '../models/LeaderboardEntry';
import { TeamModel } from '../models/Team';
import { UserModel } from '../models/User';
import { WorkoutModel } from '../models/Workout';

const seed = async (): Promise<void> => {
  console.log('Seed the octofit_db database with test data');

  await connectToDatabase();
  console.log(`Connected to MongoDB at ${getMongoUri()}`);

  await Promise.all([
    UserModel.deleteMany({}),
    TeamModel.deleteMany({}),
    ActivityModel.deleteMany({}),
    LeaderboardEntryModel.deleteMany({}),
    WorkoutModel.deleteMany({}),
  ]);

  const userIds = [new Types.ObjectId(), new Types.ObjectId(), new Types.ObjectId(), new Types.ObjectId()];
  const [annaId, marcoId, priyaId, jamalId] = userIds;

  const teamIds = [new Types.ObjectId(), new Types.ObjectId()];
  const [alphaTeamId, summitTeamId] = teamIds;

  await UserModel.insertMany([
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

  await TeamModel.insertMany([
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

  await ActivityModel.insertMany([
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

  await LeaderboardEntryModel.insertMany([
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

  await WorkoutModel.insertMany([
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
    UserModel.countDocuments(),
    TeamModel.countDocuments(),
    ActivityModel.countDocuments(),
    LeaderboardEntryModel.countDocuments(),
    WorkoutModel.countDocuments(),
  ]);

  console.log(
    `Seed complete: users=${usersCount}, teams=${teamsCount}, activities=${activitiesCount}, leaderboard=${leaderboardCount}, workouts=${workoutsCount}`
  );
};

void seed()
  .catch((error) => {
    console.error('Seeding failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
