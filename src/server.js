import dotenv from "dotenv";
import app from "./app.js";
import connectMONGODB from "./config/db.js";

dotenv.config();
connectMONGODB();

const DOOR = process.env.DOOR || 3000;

app.listen(DOOR, () => 
    console.log(`The server is running in the door ${DOOR}`)
);