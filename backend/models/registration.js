const mongoose = require('mongoose');
const registrationSchema = new mongoose.Schema({        
    DogName: {
        type: String,
        required: true
    },
    DogBreed: {
        type: String,
        required: true
    },
    DogColor1: {
        type: String,
        required: true
    },
    DogColor2: {
        type: String,
        required: true
    },
    DogDob: {
        type: String,
        required: true
    },
    DogGender: {
        type: String,
        required: true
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
        required: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    }
}, {timestamps: true});

const Registration = mongoose.model('Registration', registrationSchema);

module.exports = Registration;