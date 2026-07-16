const Users = require('../Models/userModel');
const catchAsync = require('../utils/catchAsync')
const AppError = require('../utils/appError')

exports.getAllUsers = catchAsync(async (req, res, next) => {
    const user = await Users.find();

    console.log(user)

    if(!user){
        return next(new AppError('Users are not found', 404))
    }

    res.status(200).json({
        status: 'success',
        data: {
            user: user
        }
    })
})

exports.getUsers = catchAsync(async (req, res, next) => {
    const user = await Users.findById(req.params.id)

    if(!user){
        return next(new AppError('User not found', 404))
    }

    res.status(200).json({
        status: 'success',
        data: {
            user: user
        }
    })
})

exports.createUser = catchAsync(async (req, res) => {
    const user = await Users.create(req.body);

    res.status(200).json({
        status: 'success',
        data: {
            user: user
        }
    })
})

exports.updateUser = catchAsync(async (req, res) => {
    const user = await Users.findByIdAndUpdate(
        req.params.id,
        req.body, 
        {
            new: true,
            runValidators: true
        }
    )

    if(!user){
        return next(new AppError('User not found', 404))
    }

    res.status(200).json({
        status: 'success',
        data: {
            user: user
        }
    })
})

exports.deleteUser = catchAsync(async (req, res) => {
    const user = await Users.findByIdAndDelete(req.params.id)

    if(!user){
        return next(new AppError('User not found', 404))
    }

    res.status(200).json({
        status: 'success',
        message: user
    })
})