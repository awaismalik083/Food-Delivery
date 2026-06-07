import express from "express";
import cors from "cors";
import { connectdb } from './config/db.js';
import foodrouter from "./routes/foodroute.js";
import userroute from "./routes/userroute.js";
import cartrouter from "./routes/cartroute.js";
import "dotenv/config.js";
import orderrouter from "./routes/orderroute.js";

const app = express();
const port = 4000;

app.use(express.json());
app.use(cors());

connectdb();

// API endpoints
app.use("/api/food", foodrouter);
app.use("/images", express.static('uploads'));
app.use("/api/user", userroute);
app.use("/api/cart", cartrouter);
app.use("/api/order", orderrouter);

app.get("/", (req, res) => {
    res.send("API is working");
});

app.listen(port, () => {
    console.log(`Server started on http://localhost:${port}`);
});
