const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectMongoDB = require("./database/mongo.database");
const postRoutes = require("./routes/post.route");

dotenv.config();

const PORT = process.env.POST_PORT || 8001;

const app = express();

app.use(cors());
app.use(express.json());

// Base route for health check
app.get("/api/v1", (req, res) => {
  res.status(200).send("<h1>This is Post microservice</h1>");
});

// Mount post routes
app.use("/api/v1/posts", postRoutes);

app.listen(PORT, () => {
  console.log(`✅ Post service listening on port ${PORT}`);
  connectMongoDB();
});
