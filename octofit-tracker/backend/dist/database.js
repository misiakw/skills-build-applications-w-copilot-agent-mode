"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.disconnectFromDatabase = exports.connectToDatabase = exports.getMongoUri = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const DEFAULT_MONGO_URI = 'mongodb://127.0.0.1:27017/octofit_db';
const getMongoUri = () => process.env.MONGODB_URI || DEFAULT_MONGO_URI;
exports.getMongoUri = getMongoUri;
const connectToDatabase = async () => {
    const mongoUri = (0, exports.getMongoUri)();
    await mongoose_1.default.connect(mongoUri);
    return mongoUri;
};
exports.connectToDatabase = connectToDatabase;
const disconnectFromDatabase = async () => {
    await mongoose_1.default.disconnect();
};
exports.disconnectFromDatabase = disconnectFromDatabase;
