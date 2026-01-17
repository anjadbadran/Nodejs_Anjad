import mongoose from "mongoose";

const personCaseSchema = new mongoose.Schema({
  person_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Person",
    required: true,
  },
  case_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Case",
    required: true,
  },
  role_in_case: {
    type: String,
  },
}, { timestamps: true });

export default mongoose.model("PersonCase", personCaseSchema);
