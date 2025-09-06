const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectMongoDB = require("./database/mongo.database");
const userRoutes = require("./routes/user.route");

dotenv.config();

const PORT = process.env.USER_PORT || 8000;

const app = express();

app.use(cors());
app.use(express.json());

// Base route for health check
app.get("/api/v1", (req, res) => {
  res.status(200).send("<h1>This is User microservice</h1>");
});

// Mount user routes
app.use("/api/v1/users", userRoutes);

app.listen(PORT, () => {
  console.log(`✅ User service listening on port ${PORT}`);
  connectMongoDB();
});
