import mongoose from "mongoose";

const connectMONGODB = async() => {
    try {
        await mongoose.connect(process.env.MONGO_URL);
    console.log("Connect with MONGODB")
    }
    catch(error) {
        console.error("Error in connection with MONGO");
    }
}

export default connectMONGODB;