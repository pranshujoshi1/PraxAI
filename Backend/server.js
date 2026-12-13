import express from "express";
import "dotenv/config";
import cors from "cors";
import getGeminiAPIResponse from "./utils/gemini.js";
import mongoose from "mongoose";
import chatRoutes from "./routes/chat.js";

const app = express();
const PORT = process.env.PORT || 8080;

app.use(express.json());
app.use(cors());

app.use("/api", chatRoutes);
app.use(express.urlencoded({ extended: true }));

const connectDataBase = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Connected with DB!");
    } catch (err) {
        console.error("Failed to connect with DB:", err);
        throw err;
    }
};

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        message: "PraxAI Backend is running"
    });
});

app.post("/test", async (req, res) => {
    try {
        const userMessage = req.body.message;

        if (!userMessage) {
            return res.status(400).send("Message is required");
        }

        const reply = await getGeminiAPIResponse(userMessage);
        res.send(reply);

    } catch (err) {
        console.error(err);
        res.status(500).send("Error generating response");
    }
});

const startServer = async () => {
    try {
        await connectDataBase();

        app.listen(PORT, () => {
            console.log(`Server is running on ${PORT}`);
        });

    } catch (err) {
        console.error("Server startup failed:", err);
        process.exit(1);
    }
};

startServer();