const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: [true, 'Attendance must belong to a user']
    },
    subject: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Subjects',
        required: [true, 'Attendance must belong to a subject']
    },

    totalClasses: {
        type: Number,
        default: 0
    },
    present: {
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

    target: {
        type: Number,
        default: 75
    },

    canSkip: {
        type: Number,
        default: 0
    },

    need: {
        type: Number,
        default: 0
    }

}, {
    timestamps: true
});

const Attendance = mongoose.model('Attendance', attendanceSchema);
module.exports = Attendance;