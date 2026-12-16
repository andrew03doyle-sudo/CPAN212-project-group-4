import mongoose from "mongoose";
import Show from "../models/Show.js";

// Get all shows
export async function getAllShows(req, res) {
  const shows = await Show.find();
  res.status(200).json(shows);
}

// Get one show
export async function getShowById(req, res) {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: {
        message: "Show not found",
        details: []
      }
    });
  }

  const show = await Show.findById(id);

  if (!show) {
    return res.status(404).json({
      error: {
        message: "Show not found",
        details: []
      }
    });
  }

  res.status(200).json(show);
}

// Create a show
export async function addShow(req, res) {
  const { tvmazeId } = req.body;

  if (tvmazeId) {
    const existingShow = await Show.findOne({
      tvmazeId: tvmazeId,
      userId: req.session.userId
    });

    if (existingShow) {
      return res.status(200).json(existingShow);
    }
  }

  const show = await Show.create({
    ...req.body,
    userId: req.session.userId
  });

  res.status(201).json(show);
}

// Update a show
export async function updateShow(req, res) {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: {
        message: "Show not found",
        details: []
      }
    });
  }

  const show = await Show.findById(id);

  if (!show) {
    return res.status(404).json({
      error: {
        message: "Show not found",
        details: []
      }
    });
  }

  if (String(show.userId) !== String(req.session.userId)) {
    return res.status(403).json({
      error: {
        message: "You do not own this show",
        details: []
      }
    });
  }

  const { title, genre, seasons } = req.body;

  const updatedShow = await Show.findByIdAndUpdate(
    id,
    { title, genre, seasons },
    {
      returnDocument: "after",
      runValidators: true
    }
  );

  res.status(200).json(updatedShow);
}

// Delete a show
export async function deleteShow(req, res) {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(404).json({
      error: {
        message: "Show not found",
        details: []
      }
    });
  }

  const show = await Show.findById(id);

  if (!show) {
    return res.status(404).json({
      error: {
        message: "Show not found",
        details: []
      }
    });
  }

  if (String(show.userId) !== String(req.session.userId)) {
    return res.status(403).json({
      error: {
        message: "You do not own this show",
        details: []
      }
    });
  }

  await Show.findByIdAndDelete(id);

  res.status(204).send();
}