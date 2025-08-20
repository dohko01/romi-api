import express from "express";
import mongoose from "mongoose";
import patientRoutes from "./routes/patientRoutes";

const app = express();
app.use(express.json());

app.use("/api", patientRoutes);

// MongoDB connection
mongoose.connect("mongodb+srv://fzero69:DuP5BAIRybvWtM8L@cluster0.fp94o8s.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log("Connected to MongoDB"))
    .catch(err => console.error("MongoDB connection error:", err));

export default app;
