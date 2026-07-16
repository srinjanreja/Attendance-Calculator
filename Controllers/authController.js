const Users = require('../Models/userModel');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const nodemailer = require('nodemailer');
const { promisify } = require('util')
const AppError = require('../utils/appError')

function generateOTP(length = 6) {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let otp = "";

    for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        otp += chars[randomIndex];
    }

    return otp;
}

const signToken = id => {
    // console.log(typeof process.env.JWT_EXPIRES_IN)
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '7d'
    });
};

const SendToken = (user, statusCode, res) => {
    const token = signToken(user._id);
    const cookieOptions = {
        expires: new Date(
            Date.now() + 7 * 24 * 60 * 60 * 1000
        ),
        httpOnly: true
    }
    // if (process.env.NODE_ENV === 'production') cookieOptions.secure = true;
    res.cookie('jwt', token, cookieOptions);

    // Remove password from showing
    user.password = undefined

    res.status(statusCode).json({
        status: 'success',
        token,
        data: {
            user
        }
    });
}

exports.protect = async (req, res, next) => {
    try {
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        } else if (req.cookies.jwt) token = req.cookies.jwt;

        if (!token) {
            return next(new AppError('You are not logged in', 401));
        }

        let decoded;
        try {
            decoded = await promisify(jwt.verify)(token, process.env.JWT_SECRET);
        } catch (err) {
            if (err.name === 'TokenExpiredError') {
                return next(new AppError('Your token has expired. Please log in again', 401));
            }
            return next(new AppError('Invalid token', 401));
        }

        const freshUser = await Users.findById(decoded.id);
        if (!freshUser) {
            return next(new AppError('Token belonging to the user no longer exists', 401));
        }

        if (await freshUser.changedPasswordAfter(decoded.iat)) {
            return next(new AppError('User recently changed password', 401));
        }

        req.user = freshUser;
        res.locals.user = freshUser;
        next();
    } catch (err) {
        next(err);
    }
};

exports.signUp = async (req, res) => {
    const newUser = await Users.create({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password,
        passwordConfirm: req.body.passwordConfirm
    });

    const token = jwt.sign({ id: newUser._id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    })

    SendToken(newUser, 200, res)
}

exports.signOut = (req, res) => {
    res.cookie('jwt', 'Loggedout', {
        expires: new Date(Date.now() + 10 * 1000),
        httpOnly: true
    })
    res.status(200).json({
        status: 'success',
        message: 'Signed Out'
    })
}

exports.logIn = async (req, res, next) => {
    const { email, password } = req.body;


    if (!email || !password) {
        return next(new AppError('Please provide and email or password', 404))
    }

    const user = await Users.findOne({ email }).select('+password');

    if (!user) {
        res.status(404).json({
            status: 'failed',
            data: "No data found"
        })
    }

    const isCorrect = await bcrypt.compare(password, user.password);
    // const isCorrect = password === user.password

    if (isCorrect) {
        SendToken(user, 200, res)
    } else {
        res.status(404).json({
            status: 'failed',
            data: "Not logged In"
        })
    }
};

exports.updatePassword = async (req, res) => {
    const user = await Users.findById(req.user.id).select('+password');

    if (!user) {
        res.status(404).json({
            status: 'failed',
            data: "No data found"
        })
    }

    if (await bcrypt.compare(
        req.body.currentPassword,
        user.password
    )) {
        user.password = req.body.password;
        user.passwordConfirm = req.body.passwordConfirm;
        await user.save();

        SendToken(user, 200, res)
    } else {
        res.status(401).json({
            status: 'failed',
            data: "No data"
        })
    }
};

exports.updateMe = async (req, res, next) => {
    try {

        const updates = {};

        if (req.body.name) updates.name = req.body.name;
        if (req.body.email) updates.email = req.body.email;

        const updatedUser = await Users.findByIdAndUpdate(
            req.user.id,
            updates,
            {
                new: true,
                runValidators: true
            }
        );

        res.status(200).json({
            status: 'success',
            data: {
                user: updatedUser
            }
        });

    } catch (err) {
        next(err);
    }
};

exports.isLoggedIn = async (req, res, next) => {
    try {
        if (req.cookies.jwt) {
            const token = req.cookies.jwt;

            // Verify token
            const decoded = await promisify(jwt.verify)(
                token,
                process.env.JWT_SECRET
            );

            // Check if user exist
            const user = await Users.findById(decoded.id);
            if (!user) return next();

            // Check if user changed password after the token was issued
            if (user.changedPasswordAfter(decoded.iat)) return next();

            res.locals.user = user;
            req.user = user;
        }
    } catch (err) {
        return next();
    }
    next();
};

// exports.forgotPassword = async (req, res) => {
//     const user = await Users.findOne({ email: req.body.email });

//     const random = generateOTP();

//     // GMAIL configuration
//     // const transporter = nodemailer.createTransport({
//     //     secure: true,
//     //     host: 'smtp.gmail.com',
//     //     port: 465,
//     //     auth: {
//     //         user: "ankitreja92@gmail.com",
//     //         pass: "mvashpeeudsljgzb"
//     //     },
//     // });

//     // await transporter.sendMail({
//     //     to: user.email,
//     //     subject: "RESET PASSWORD",
//     //     text: `OTP : ${random}`
//     // })

//     // MAILTRAP
//     var transport = await nodemailer.createTransport({
//         host: "sandbox.smtp.mailtrap.io",
//         port: 2525,
//         auth: {
//             user: "86edbea10941e9",
//             pass: "aa6451c0451233"
//         }
//     });

//     transport.sendMail({
//         to: user.email,
//         subject: "RESET PASSWORD",
//         text: `OTP : ${random}`
//     })

//     sendStatus(user, res, 200, 'success', 'EMAIL SEND');
// }