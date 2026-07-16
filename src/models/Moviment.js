import mongoose from "mongoose";

const MoveSchema = new mongoose.Schema({
    pruductID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    }
}) 

export default mongoose.model("Moviment", MoveSchema);