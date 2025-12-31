import mongoose from "mongoose";
const dbconnect = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || "");
        console.log("✅ MongoDB Connected");
    }
    catch (err) {
        console.error("❌ MongoDB connection error:", err);
    }
};
export default dbconnect;
//# sourceMappingURL=db.config.js.map