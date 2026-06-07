
import express from 'express'
import { addfood, listfood } from '../controllers/foodcontroller.js'
import multer from 'multer'
import { removefood } from '../controllers/foodcontroller.js'

//add image engine
const storage = multer.diskStorage({
    destination: "uploads",
    filename: (req, file,cb) => {
        return cb(null, `${Date.now()}${file.originalname}`)
    }
})

const upload = multer({storage:storage})


const foodrouter = express.Router();
 
foodrouter.post("/add",upload.single("image"),addfood);
foodrouter.get("/list",listfood)
foodrouter.post("/remove",removefood)


export default foodrouter;