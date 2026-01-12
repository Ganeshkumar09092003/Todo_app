import express from "express";
import cors from "cors";
import "dotenv/config";
import db from "./utils/db.js"
import router from "./routes/taskRoutes.js";


const app = express();
const PORT = process.env.PORT || 7000;

db();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v2", router)

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
