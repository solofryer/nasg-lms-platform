const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middlewares (Walinzi wa mfumo)
app.use(express.json()); // Inaruhusu server kusoma JSON data
app.use(cors()); // Inaruhusu Frontend yako kuongea na Backend

// Muunganisho wa Database (MongoDB)
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("Database ya NasG Imeunganishwa! 🚀"))
  .catch((err) => console.log("Hitilafu ya Database: ", err));

// Route ya Jaribio
app.get('/', (req, res) => {
  res.send("Server ya NasG-LMS ipo Hewani!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server inakimbia kwenye port ${PORT}`);
});
