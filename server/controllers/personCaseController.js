import db from "../models/index.js";
const PersonCase = db.models.PersonCase;

export const getAllPersonCases = async (req, res) => {
  try {
    const links = await PersonCase.find().populate("person_id case_id");
    res.json(links);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const createPersonCase = async (req, res) => {
  try {
    const newLink = new PersonCase(req.body);
    await newLink.save();
    res.status(201).json(newLink);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const deletePersonCase = async (req, res) => {
  try {
    const link = await PersonCase.findByIdAndDelete(req.params.id);
    if (!link) return res.status(404).json({ error: "Link not found" });
    res.json({ message: "Link deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};