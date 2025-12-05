const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Todo = require("./models/Todo");

const app = express();
app.use(express.json());
app.use(cors());

// MongoDB URL (in Kubernetes, mongo service name will be "mongo")
const MONGO_URL = "mongodb://mongo:27017/todoapp";

mongoose.connect(MONGO_URL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error("Mongo error:", err));

// Get all todos
app.get("/todos", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Add todo
app.post("/todos", async (req, res) => {
  try {
    const todo = new Todo({ title: req.body.title });
    await todo.save();
    res.json(todo);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Delete todo
app.delete("/todos/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted successfully" });
  } catch (err) {
    res.status(500).send(err);
  }
});

app.listen(5000, () => {
  console.log("Backend running on port 5000");
});

