// const express = require("express");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// let feedbacks = [];

// app.get("/feedback", (req, res) => {
//   res.json(feedbacks);
// });

// app.post("/feedback", (req, res) => {
//   const feedback = req.body;
//   feedbacks.unshift(feedback);
//   res.json(feedback);
// });

// app.listen(5000, () => {
//   console.log("Server running on port 5000");
// });