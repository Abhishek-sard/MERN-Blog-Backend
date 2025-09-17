import express from "express";
// import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import "express-async-errors";

import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.js";
import userRouter from "./routes/user.js";
import postRouter from "./routes/posts.js";
import commentRoutes from "./routes/comments.js";
import { errorHandler } from "./middlewares/errorHandler.js";

dotenv.config();

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

//connectDB
connectDB(process.env.MONGO_URI || "mongodb://localhost:27017/mern_blog");

//Routes
app.use("/api/auth", authRoutes);
app.use("api/users", userRouter);
app.use("/api/posts", postRouter);
app.use("/api", commentRoutes);

//health
app.get("health", (req, res) => res.json({ ok: true }));

//error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
