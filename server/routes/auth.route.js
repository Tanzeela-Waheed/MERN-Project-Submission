import express from 'express'
import * as auth from '../controllers/auth.controller.js';

const authRoute = express.Router();

// Tumhare existing routes (unchanged)
authRoute.post('/pre-signup', auth.preSignup)
authRoute.post('/signup', auth.signup)
authRoute.post('/login', auth.login)
authRoute.post('/forget-password', auth.forgetPassword)
authRoute.post('/reset-password', auth.resetPassword)

export default authRoute;


/*
back-end
pre-signup
api  (route+controller+model ===>   server.js)


front-end 
Signup Component

email + password 

Signup

*/
