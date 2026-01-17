import mongoose from "mongoose";

const personSchema = new mongoose.Schema({
  full_name: {
    type: String,
    required: true,
  },
  military_number: {
    type: String,
  },
  unit_number: {
    type: String,
  },
  gender: {
    type: String,
    enum: ["M", "F"],
    required: true,
  },
  rank: {
    type: String,
  },
  type: {
    type: String,
    enum: ["military", "civil"],
    required: true,
  },
}, { timestamps: true });

export default mongoose.model("Person", personSchema);

