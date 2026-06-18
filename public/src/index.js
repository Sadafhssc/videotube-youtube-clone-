import dotenv from "dotenv";
dotenv.config({ path: "./.env" });

import connectDB from "./db/script.js";
import { app } from "./app.js";

connectDB()
.then(() => {

    const PORT = process.env.PORT || 8000;

    app.listen(PORT, () => {
        console.log(`Server is running at port ${PORT}`);
    });

})
.catch((err) => {
    console.log(`MongoDB connection failed: ${err}`);
});