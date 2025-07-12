const mongoose=require('mongoose');
const Joi=require('joi');

const jobSchema=new mongoose.Schema({
    title: {
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 100
    },
    description: {
        type: String,
        required: true,
        trim: true,
        minlength: 10
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    employmentType: {
        type: String,
        enum: ['Full-time', 'Part-time', 'Contract', 'Internship'],
        required: true
    },
    postedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    applicants: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Application',
        required: false
    }],
    salaryRange: {
        min: {
            type: Number,
            required: true
        },
        max: {
            type: Number,
            required: true
        },
        required:False
    },
    requirements: [{
        type: String,
        required: False
    }],
    responsibilities: [{
        type: String,
        required: False
    }],
    status: {
        type: String,
        enum:['Open', 'Closed', 'On Hold'],
        default:'Open',
        required:False
    }
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);