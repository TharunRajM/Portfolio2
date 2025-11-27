import ErrorHandler from "../error/error.js";
import { Reservation } from "../model/user.js";

export const sendReservation = async (req,res, next) =>{
    const {email,text} = req.body;

    if(!email || !text){
        return next(new ErrorHandler("Please fill full form!",400));
    }

    try{
        const existingUser = await Reservation.findOne({email});
        if(existingUser){
            return next(new ErrorHandler("You Already sends the message wait for my reply ",400));
        }
        const newReservation = new Reservation({ email, text });
        await newReservation.save();
        res.status(201).json({
            success: true,
            message: "Message sent successfully. Please wait for my reply.",
        });
    }
    catch (error){
        if(error.name === "ValidationError"){
            const validationErrors = Object.values(error.errors).map(
                (err) => err.message
            );
            return next(new ErrorHandler(validationErrors.join(" , "),400));
        }
        return next(new ErrorHandler("Server Error",500));
    }
}