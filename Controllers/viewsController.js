const Subject = require('../Models/subjectModel')
const AppError = require('../utils/appError')

exports.overview = async(req, res) => {
    res.status(200).render('overview', {
        title: 'Overview',
    });
}

exports.dashboard = async (req, res, next) => {
    const subjects = await Subject.find({
        user: req.user._id
    });

    if(!subjects){
        return next(new AppError('No subjects created', 404));
    }

    res.status(200).render('dashboard', {
        title: 'Dashboard',
        subjects: subjects
    })
}

exports.login = (req, res) => {
    res.status(200).render('login', {
        title: "Login"
    });
}

exports.signUp = (req, res) => {
    res.status(200).render('signup', {
        title: "Sign Up"
    });
}

exports.me = (req, res) => {
    res.status(200).render('profile', {
        title: "ME"
    })
}