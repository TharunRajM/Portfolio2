import mongoose from "mongoose";
import validator from "validator";

const userSchema = mongoose.Schema({
    email: {
        type: String,
        required: true,
        validate: {
            validator: validator.isEmail,
            message: "Provide a valid email",
        },
    },
    text: {
        type: String,
        required: true,
    }
});

export const Reservation = mongoose.model("Reservation", userSchema);
