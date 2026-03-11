const Temple = require("../models/Temple");

exports.createTemple = async (req, res) => {
  const { templeName, location, darshanStartTime, darshanEndTime, organizerId } = req.body;

  const temple = await Temple.create({
    templeName,
    location,
    darshanStartTime,
    darshanEndTime,
    organizer: organizerId
  });

  res.status(201).json(temple);
};

exports.getAllTemples = async (req, res) => {
  try {
    const temples = await Temple.find();
    res.json(temples);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getTempleById = async (req, res) => {
  try {
    const temple = await Temple.findById(req.params.id);

    if (!temple) {
      return res.status(404).json({ message: "Temple not found" });
    }

    res.json(temple);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!temple) {
      return res.status(404).json({ message: "Temple not found" });
    }

    res.json(temple);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteTemple = async (req, res) => {
  try {
    const temple = await Temple.findByIdAndDelete(req.params.id);

    if (!temple) {
      return res.status(404).json({ message: "Temple not found" });
    }

    res.json({ message: "Temple deleted successfully" });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyTemple = async (req, res) => {
  const temples = await Temple.find({ organizer: req.user.id });
  res.json(temples);
};