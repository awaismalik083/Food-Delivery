import foodmodel from "../models/Foodmodel.js";
import fs from 'fs'
// addfood
const addfood = async (req, res) => {
    try {
        let image_filename = req.file.filename; // Access filename from multer

        const { name, description, price, category } = req.body; // Destructure fields from req.body

        const food = new foodmodel({
            name,
            description,
            price,
            category,
            image: image_filename
        });

        await food.save(); // Save food item to database

        res.json({ success: true, message: "Food Added" }); // Send success response

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: "Error" }); // Send error response
    }
};
//all food list
const listfood = async (req, res) => {
    try {
        const foods = await foodmodel.find({});
        res.json({ success: true, data: foods })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

const removefood = async (req, res) => {
    try {
        const food = await foodmodel.findById(req.body.id);
        fs.unlink(`uploads/${food.image}`, () => { })
        await foodmodel.findByIdAndDelete(req.body.id);
        res.json({ success: true, message: "Food Removed" })
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

export { addfood, listfood, removefood };
