import Team from "../models/team.model.js";
import User from "../models/user.model.js";

export const createTeam = async (req, res) => {
  try {
    const { name, leaderId } = req.body;
    const leader = await User.findById(leaderId);
    if (!leader || leader.role !== "TeamLeader") {
      return res.status(400).json({ message: "Invalid Team Leader" });
    }

    const team = await Team.create({ name, leader: leader._id, createdBy: req.user.id });
    res.status(201).json({ success: true, team });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getTeams = async (req, res) => {
  try {
    const teams = await Team.find().populate("leader").populate("members");
    res.json({ success: true, teams });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
