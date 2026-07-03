import mongoose from "mongoose";
import dns from "dns";

dns.setServers([
    '1.1.1.1', 
    '8.8.8.8'
])
export const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL);

        console.log("Database Connected!");
    } catch (error) {
        console.log("Database Connection Error:", error.message);
        process.exit(1);
    }
};


