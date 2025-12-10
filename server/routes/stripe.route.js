


import express from 'express';
const stripeRoute = express.Router();


import * as stripe from "../controllers/stripe.controller.js";

stripeRoute.route('/').post(protectRoute, stripe.stripePayment);

export default stripeRoute;

















