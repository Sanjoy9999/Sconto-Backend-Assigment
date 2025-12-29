import jwt from 'jsonwebtoken';
import ApiError from '../utils/ApiError.js';
import User from '../models/User.model.js';



export const validateSignup = (req, res, next) => {
    try {
        const { name, email,phone, password } = req.body;
        if (!name || !email || !phone || !password) {
            throw new ApiError(400, 'Name, email, phone and password are required');
        }
        next();
    } catch (error) {
        next(new ApiError(500, 'Internal Server Error'));
    }
}

export const validateLogin = (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            throw new ApiError(400, 'Email and password are required');
        }
        next();
    } catch (error) {
        next(new ApiError(500, 'Internal Server Error'));
    }
}



export const authMiddleware = async (req, res, next) => {
    
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) {
            throw new ApiError(401, 'No token provided');
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id);
        if (!req.user) {
            throw new ApiError(401, 'User not found');
        }

        next();
    } catch (error) {
        next(new ApiError(401, 'Unauthorized'));
    }
};

