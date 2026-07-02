const mongoose = require('mongoose');
const registrationSchema = new mongoose.Schema({        
    DogName: {
        type: String,
        required: true,
        trim: true
    },
    DogBreed: {
        type: String,
        required: true,
        trim: true
    },
    DogColor1: {
        type: String,
        required: true,
        trim: true
    },
    DogColor2: {
        type: String,
        required: true,
        trim: true
    },
    DogDob: {
        type: Date,
        required: true
    },
    DogGender: {
        type: String,
        required: true,
        enum: ['Male', 'Female']
    },
    neutered: {
        type: Boolean,
        required: true
    },
    spayed: {
        type: Boolean,
        required: true
    },
    ownerName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true
    },
    phone: {
        type: String,
        required: true,
        trim: true
    },
    address: {
        type: String,
        required: true,
        trim: true
    }
}, {timestamps: true});

const Registration = mongoose.model('Registration', registrationSchema);

module.exports = Registration;