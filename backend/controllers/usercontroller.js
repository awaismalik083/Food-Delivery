import usermodel from "../models/usermodel.js";
import jwt from "jsonwebtoken"
import bcrypt, { hash } from "bcrypt"
import validator from "validator"



///login user

const loginuser = async (req, res) => {

    const { email, password } = req.body;
    try {
        const user = await usermodel.findOne({ email });
        if (!user) {
            return res.json({ success: false, message: "User doesn't exist" })
        }
        const ismatch = await bcrypt.compare(password, user.password)
        if (!ismatch) {
            return res.json({ success: false, message: "Invalid Credentials" })
        }
        const token = createtoken(user._id);
        res.json({ success: true, token })
    } catch (error) {
        console.log(error)
        res.json({ success: false, message: "Error" });
    }


}

//creating token for user
const createtoken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET)
}


//register user
const registeruser = async (req, res) => {
    const { name, password, email } = req.body;
    const exist = await usermodel.findOne({ email });
    try {
        //checking if user exists
        if (exist) {
            return res.json({ success: false, message: "User Already Exist" })
        }
        //validating email and strong password
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "Please Enter a Valid Email " })
        }
        if (password.length < 8) {
            return res.json({ success: false, message: "Please Enter a Strong Password" })
        }

        ///hasing user password
        const salt = await bcrypt.genSalt(10);
        const hashpassword = await bcrypt.hash(password, salt);

        ///creating now new user
        const newuser = new usermodel({
            name: name,
            email: email,
            password: hashpassword,
           
        })

        const user = await newuser.save();
        const token = createtoken(user._id);
        res.json({ success: true, token })

    } catch (error) {
        console.log(error)
        res.json({
            success: false, message: "Error"
        })
    }
}

export { loginuser, registeruser };