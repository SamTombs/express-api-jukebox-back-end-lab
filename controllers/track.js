const Track = require("../models/track.js");
const express = require("express");
const router = express.Router();

// Home
router.get("/", async (req, res) => {
  try {
    const jukeboxTracks = await Track.find();
    res.status(200).json(jukeboxTracks);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Show
router.get("/:trackId", async (req, res) => {
  try {
    const foundTrack = await Track.findById(req.params.trackId);
    res.status(200).json(foundTrack);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Create
router.post("/", async (req, res) => {
  try {
    const addTrack = await Track.create(req.body);
    res.status(201).json(addTrack);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Update

router.put("/:trackId", async (req, res) => {
  try {
    const updatedTrack = await Track.findByIdAndUpdate(
      req.params.trackId,
      req.body,
      { new: true }
    );
    res.status(200).json(updatedTrack);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Delete

router.delete("/:trackId", async (req, res) => {
  try {
    const deletedTrack = await Track.findByIdAndDelete(req.params.trackId);
    res.status(200).json(deletedTrack);
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

module.exports = router;
