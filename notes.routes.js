const express = require("express");
const notesController = require("../Controller/notes.controller");
const checkIsAuth = require("../middleware/auth");

const NotesRouter = express.Router();

// Test route
NotesRouter.get("/test", notesController.test);

// Get all notes (protected)
NotesRouter.get("/", checkIsAuth, notesController.getAllNotes);

// Create note (protected)
NotesRouter.post("/create", checkIsAuth, notesController.create);

// Update note (protected)
NotesRouter.put("/update/:id", checkIsAuth, notesController.updateNote);

// Delete note (protected)
NotesRouter.delete("/delete/:id", checkIsAuth, notesController.deleteNote);

module.exports = NotesRouter;
