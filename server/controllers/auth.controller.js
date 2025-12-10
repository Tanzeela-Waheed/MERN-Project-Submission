import Auth from "../models/auth.schema.js";
import validator from 'email-validator';
import psd_validator from 'password-validator';
import JsonWebToken from "jsonwebtoken";
import bcrypt from 'bcryptjs';
import { nanoid } from "nanoid";

const JWT_SECRET = "743G#ERUI#TF^3478";

const validator_psw = new psd_validator();
validator_psw
    .is().min(7)
    .is().max(35)
    .has().uppercase()
    .has().lowercase()
    .has().digits()
    .has().not().spaces()
    .is().not().oneOf(['Haadi, Bilal']);

// ✅ PRE-SIGNUP
const preSignup = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.json({
                error: "Both fields are required",
            });
        }

        const email_check = validator.validate(email);
        if (!email_check) {
            return res.json({
                error: "Please enter valid email",
            });
        }

        if (!validator_psw.validate(password)) {
            return res.json({
                error: "Password should include uppercase, lowercase, digit, 7-35 chars",
            });
        }

        const existingUser = await Auth.findOne({ email });
        if (existingUser) {
            console.log(`❌ Registration failed: ${email} already exists`);
            return res.json({
                error: "Email already registered",
            });
        }

        const token = JsonWebToken.sign({ email, password }, JWT_SECRET, { expiresIn: "3h" });

        console.log(`📝 ${email} requested signup token`);
        return res.json({
            success: true,
            message: "Please use this token to complete signup",
            token: token
        });

    } catch (err) {
        return res.json({
            error: err.message,
        });
    }
};

// ✅ SIGNUP 
const signup = async (req, res) => {
    try {
        let email, password, name;

        if (req.body.token) {
            const decoded = JsonWebToken.verify(req.body.token, JWT_SECRET);
            email = decoded.email;
            password = decoded.password;
            name = req.body.name || "";
        } else {
            email = req.body.email;
            password = req.body.password;
            name = req.body.name || "";
            
            if (!email || !password) {
                console.log(`❌ Signup failed: Email/password missing`);
                return res.json({
                    success: false,
                    error: "Email and password are required"
                });
            }

            const email_check = validator.validate(email);
            if (!email_check) {
                console.log(`❌ Signup failed: Invalid email - ${email}`);
                return res.json({
                    success: false,
                    error: "Please enter valid email"
                });
            }
        }

        const existingUser = await Auth.findOne({ email });
        if (existingUser) {
            console.log(`❌ Signup failed: ${email} already registered`);
            return res.json({
                success: false,
                error: "Email already registered"
            });
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new Auth({
            email: email,
            password: hashedPassword,
            first_name: name,
            role: 'buyer'
        });

        await newUser.save();

        // ✅ YE LINE ADD KI HAI - GITBASH MEIN SHOW HOGA
        const userName = name || email.split('@')[0];
        console.log(`✅ ${userName} has been registered successfully!`);

        const loginToken = JsonWebToken.sign(
            { id: newUser._id, email: newUser.email },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        return res.json({
            success: true,
            message: "Registration successful!",
            user: {
                id: newUser._id,
                email: newUser.email,
                name: newUser.first_name
            },
            token: loginToken
        });

    } catch (err) {
        console.log("❌ Signup error:", err.message);
        return res.json({
            success: false,
            error: "Registration failed. Please try again."
        });
    }
};

// ✅ LOGIN
const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            console.log(`❌ Login failed: Email/password missing for ${email}`);
            return res.json({
                success: false,
                error: "Email and password are required"
            });
        }

        const user = await Auth.findOne({ 
            email: { $regex: new RegExp(`^${email}$`, 'i') } 
        });
        
        if (!user) {
            console.log(`❌ Login failed: ${email} not found`);
            return res.json({
                success: false,
                error: "User not found. Please signup first."
            });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            console.log(`❌ Login failed: Wrong password for ${email}`);
            return res.json({
                success: false,
                error: "Wrong password. Please try again."
            });
        }

        // ✅ YE LINE ADD KI HAI - GITBASH MEIN SHOW HOGA
        const userName = user.first_name || email.split('@')[0];
        console.log(`✅ ${userName} logged in successfully!`);

        const token = JsonWebToken.sign(
            { id: user._id, email: user.email },
            JWT_SECRET,
            { expiresIn: '30d' }
        );

        return res.json({
            success: true,
            message: "Login successful!",
            user: {
                id: user._id,
                email: user.email,
                name: user.first_name,
                role: user.role
            },
            token: token
        });

    } catch (err) {
        console.log("❌ Login error:", err.message);
        return res.json({
            success: false,
            error: "Login failed. Please try again."
        });
    }
};

// ✅ FORGET PASSWORD
const forgetPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.json({
                warning: "Email is required",
            });
        }

        const email_check = validator.validate(email);
        if (!email_check) {
            return res.json({
                warning: "Email format is incorrect",
            });
        }

        const user = await Auth.findOne({ email });
        if (!user) {
            console.log(`❌ Password reset failed: ${email} not found`);
            return res.json({
                ok: false,
                error: `Email ${email} is not registered`,
            });
        }

        const otp = nanoid(5).toUpperCase();
        user.otp = otp;
        await user.save();

        console.log(`📱 OTP generated for ${email}: ${otp}`);
        return res.json({
            success: true,
            message: "OTP generated",
            otp: otp,
            email: email
        });

    } catch (err) {
        return res.json({ error: err.message });
    }
};

// ✅ RESET PASSWORD
const resetPassword = async (req, res) => {
    try {
        const { email, otp, newPassword } = req.body;
        
        if (!email || !otp || !newPassword) {
            return res.json({
                success: false,
                error: "Email, OTP and new password are required"
            });
        }

        const user = await Auth.findOne({ email });
        if (!user) {
            console.log(`❌ Password reset failed: ${email} not found`);
            return res.json({
                success: false,
                error: "User not found"
            });
        }

        if (user.otp !== otp) {
            console.log(`❌ Password reset failed: Invalid OTP for ${email}`);
            return res.json({
                success: false,
                error: "Invalid OTP"
            });
        }

        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(newPassword, salt);
        user.otp = null;
        await user.save();

        console.log(`✅ Password reset successfully for ${email}`);
        return res.json({
            success: true,
            message: "Password reset successfully!"
        });

    } catch (err) {
        return res.json({ 
            success: false,
            error: err.message 
        });
    }
};

export { signup, preSignup, login, forgetPassword, resetPassword };