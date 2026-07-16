const Subjects = require('../Models/subjectModel');
// const Attendance = require('../Models/attendanceModel.js');
const catchAsync = require('../utils/catchAsync');
const AppError = require('../utils/appError.js')

exports.getAllSubjects = async (req, res, next) => {
    console.log("sbvbsjfbjhb")
    const subjects = await Subjects.find({
        user: req.user._id
    });

    if(!subjects){
        return next(new AppError('Subjects are not found', 404))
    }

    res.status(200).json({
        status: 'success',
        message: subjects
    })
}

exports.getSubject = catchAsync(async (req, res, next) => {
    const subject = await Subjects.findById(req.params.id);

    if(!subject){
        return next(new AppError('Subject not found', 404))
    }
    res.status(200).json({
        status: 'success',
        message: subject
    })
})

exports.addSubjects = catchAsync(async (req, res) => {

    const subjects = await Subjects.create({
        ...req.body, 
        user: req.user._id
    });
    
    console.log(subjects);

    res.status(200).json({
        status: 'success',
        data: {
            subjects: subjects
        }
    })
})

exports.updateSubject = catchAsync(async (req, res, next) => {
    const subject = await Subjects.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
            new: true,
            runValidators: true
        }
    );

    if (!subject) {
        return next(new AppError('Subject not found', 404))
    }

    res.status(200).json({
        status: 'success',
        data: {
            subject
        }
    });
})

exports.deleteSubject = async (req, res, next) => {
    const subject = await Subjects.findByIdAndDelete(
        req.params.id
    );

    if (!subject) {
        return next('Subject Not found', 404)
    }

    res.status(200).json({
        status: 'success',
        data: {
            subject
        }
    });
}