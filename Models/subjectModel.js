    const mongoose = require('mongoose');
    const subjectSchema = new mongoose.Schema({
        user:{
            type: mongoose.Schema.ObjectId,
            ref: 'User',
            required: true
        },
        name: {
            type: String,
            required: [true, 'Subject name is important']
        },
        totalClasses: {
            type:Number,
            default: 0
        },
        present:{
            type: Number,
            default: 0
        },
        absent: {
            type: Number,
            default: 0
        },
        percentage: {
            type: Number,
            default: 0
        },
        canSkip:{
            type: Number,
            default: 0
        },
        need: {
            type: Number,
            default: 0
        },
        target: {
            type: Number,
            default: 75
        }
    })
    const Subjects = mongoose.model('Subjects', subjectSchema);
    module.exports = Subjects;