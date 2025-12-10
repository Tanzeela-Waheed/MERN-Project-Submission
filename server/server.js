import express from "express";
import cors from "cors";
import dotenv from "dotenv"
import { PORT } from "./config/config.js";
import dbConfig from "./config/database.js";
import authRoute from "./routes/auth.route.js";
import foodRoute from "./routes/food.route.js";
import adsRoute from "./routes/ads.route.js";

dotenv.config();

const app = express();

// ✅ YEH LINE USE KARO - NO ERRORS
app.use(cors());

app.use(express.json({ limit: "12mb" }));

app.get('/', (req, res)=> {
    res.send(`<h1>API is up and running</h1>`)
})

app.use("/api/v1/users", authRoute);
app.use("/api/v1/foods", foodRoute);
app.use("/api/v1", adsRoute);

const port = PORT || 6060;
app.listen(port, ()=> {
    console.log(`Server running on: http://localhost:${port}`);
});

dbConfig();