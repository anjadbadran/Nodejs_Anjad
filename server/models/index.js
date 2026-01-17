import mongoose from "mongoose";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configPath = path.resolve(__dirname, "../config/config.json");
const configFile = JSON.parse(fs.readFileSync(configPath, "utf-8"));

const env = process.env.NODE_ENV || "development";
const config = configFile[env];

const db = {
    mongoose: mongoose,
    url: config.mongodb,
    models: {}
};

// Import models
import personModel from "./person.js";
import caseModel from "./case.js";
import personCaseModel from "./personCase.js";

db.models.Person = personModel;
db.models.Case = caseModel;
db.models.PersonCase = personCaseModel;

export default db;
