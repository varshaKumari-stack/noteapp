const express = require("express");
const cors = require("cors");
const noteModel = require("../model/note.model");
const app = express();
const path = require("path");
 
app.use(express.static("./public"));
app.use(cors());
app.use(express.json());
app.post("/api/notes", async (req, res) => {
  const { title, description } = req.body;
  const notes = await noteModel.create({
    title,
    description,
  });
  res.status(201).json({
    message: "Create note Successfully....",
    notes,
  });
});

app.get("/api/notes", async (req, res) => {
  const notes = await noteModel.find();
  res.status(200).json({
    message: "Read data Successfully",
    notes,
  });
});

app.delete("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const notes = await noteModel.findByIdAndDelete(id);
  res.status(200).json({
    message: "Delete data successfully...",
    notes,
  });
});
app.patch("/api/notes/:id", async (req, res) => {
  const id = req.params.id;
  const { title, description } = req.body;
  const notes = await noteModel.findByIdAndUpdate(id, { title, description });
  res.status(200).json({
    message: "Update note successfully...",
  });
});
app.use("*name", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "/public/index.html"));
});
module.exports = app;
