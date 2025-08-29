const Note = require('../Model/notes.model');

const notesController = {
  // ✅ Test route
  test: (req, res) => {
    res.send("Notes test route working");
  },

  // ✅ Get all notes
  getAllNotes: async (req, res) => {
    try {
      const notes = await Note.find({ userId: req.user.id });
      res.status(200).json(notes);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  // ✅ Create note
  create: async (req, res) => {
    try {
      const { title, content } = req.body;
      if (!title || !content) {
        return res.status(400).json({ message: "Title and content required" });
      }

      const newNote = new Note({
        userId: req.user.id,
        title,
        content
      });

      await newNote.save();
      res.status(201).json({ message: "Note created successfully", note: newNote });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  // ✅ Update note
  updateNote: async (req, res) => {
    try {
      const { title, content } = req.body;
      const note = await Note.findOne({ _id: req.params.id, userId: req.user.id });
      if (!note) return res.status(404).json({ message: "Note not found" });

      note.title = title || note.title;
      note.content = content || note.content;
      await note.save();

      res.status(200).json({ message: "Note updated successfully", note });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  },

  // ✅ Delete note
  deleteNote: async (req, res) => {
    try {
      const note = await Note.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
      if (!note) return res.status(404).json({ message: "Note not found" });

      res.status(200).json({ message: "Note deleted successfully" });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Server error" });
    }
  }
};

module.exports = notesController;
