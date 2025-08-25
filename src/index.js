import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";
import userRouter from "./routes/userRoutes.js";
import errorHandler from "./middlewares/errorHandler.js";
import setUpDatabase from "./data/setup_database.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api", userRouter);

// Postgres testing
// app.get("/", async (req, res) => {
//   const result = await pool.query("select * from my_av");
//   console.log("result-", result);
//   res.send(`The database name is ${JSON.stringify(result?.rows)}`);
// });

// Error handling
app.use(errorHandler);

// Setup data base of start

setUpDatabase();

// Server running
app.listen(PORT, () => {
  console.log("Server connected on PORT ", PORT);
});
