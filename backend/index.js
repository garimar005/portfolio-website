 const express = require("express");

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend is running successfully!");
});
app.post("/contact", (req, res) => {
  const { name, email, message } = req.body;

  console.log("Contact Form Data:");
  console.log(name, email, message);

  res.json({ success: true, message: "Message received successfully" });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
