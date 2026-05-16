// server.js

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(cors());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/crudDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// User Model
const User = mongoose.model("User", {
    name: String,
    email: String
});

// CREATE
app.post("/addUser", async (req, res) => {
    const user = new User(req.body);
    await user.save();
    res.send("User Added");
});

// READ
app.get("/getUsers", async (req, res) => {
    const users = await User.find();
    res.json(users);
});

// UPDATE
app.put("/updateUser/:id", async (req, res) => {
    await User.findByIdAndUpdate(req.params.id, req.body);
    res.send("User Updated");
});

// DELETE
app.delete("/deleteUser/:id", async (req, res) => {
    await User.findByIdAndDelete(req.params.id);
    res.send("User Deleted");
});

// Server
app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});