const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt = require('bcrypt')
const crypto = require('crypto')

const userSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'A user must have a name']
    },
    email: {
        type: String,
        unique: true,
        lowercase: true,
        required: [true, 'User must have a e-mail'],
        validate: [validator.isEmail, 'Please provide an valid email']
    },
    password: {
        type: String,
        minlength: 8,
        required: [true, 'User must have a password'],
        select: false
    },
    passwordConfirm: {
        type: String,
        required: [true, 'Please confirm your password'],
        validate: {
            validator: function(el){
                return el === this.password;
            },
            message: 'Passwords are not the same'
        },
        select: false
    },
    passwordChangedAt: Date,
    active: {
        type: Boolean,
        default: true,
        select: false,
    },
    
})

userSchema.pre('save', async function (next) {
    if (!this.isModified('password')) return next();

    this.password = await bcrypt.hash(this.password, 12);

    this.passwordConfirm = undefined;
    next();
})

userSchema.pre('save', async function (next) {
    if (!this.isModified('password') || this.isNew) return next();
    this.passwordChangedAt = Date.now() - 1000;
    next();
})

userSchema.methods.changedPasswordAfter = function(timeStamp){
    if(this.passwordChangedAt){
        const changedTimeStamp = this.passwordChangedAt.getTime() / 1000;
        return (timeStamp < changedTimeStamp);
    }
    return false;
}

const User = mongoose.model('User', userSchema);
module.exports = User;