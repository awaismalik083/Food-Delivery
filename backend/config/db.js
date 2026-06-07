import mongoose from "mongoose";

export const connectdb = async () => {

        await mongoose.connect('mongodb+srv://awaismalik:awaismalik@food-delivery.2nuoezn.mongodb.net/food-delivery').then(()=>console.log("db connected"))
     
};



//mongodb+srv://awaismalik:awaismalik@food-delivery.2nuoezn.mongodb.net/food-delivery