import express from 'express'
import auth from '../middleware/auth.js'
import { placeOrder, userOrders, verifyOrder } from '../controllers/orderController.js';
import authmiddleware from '../middleware/auth.js';

const orderrouter = express.Router();

orderrouter.post("/place", authmiddleware, placeOrder);
orderrouter.post("/verify",verifyOrder);
orderrouter.post("/userorders",authmiddleware,userOrders)

export default orderrouter;