import mongoose from "mongoose";

const caseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
  },
  case_date: {
    type: Date,
  },
  status: {
    type: String,
    enum: ["open", "closed", "pending"],
    default: "open",
  },
}, { timestamps: true });

export default mongoose.model("Case", caseSchema);
