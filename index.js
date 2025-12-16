const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

mongoose.connect(process.env.MONGO_URL || "")
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("Mongo error:", err.message));

app.get("/", (req, res) => {
  res.json({ message: "Backend running OK" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});
