const mongoose=require('mongoose');
const Joi=require('joi');
const { addRoute } = require('i18next-http-middleware');

const employeeSchema=new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    dob:Date,
    gender:{
        type: String,
        enum:['Male','Female','Other'],
        required: true
    },
    address:{
        type: String,
        required: true
    },
    position:{
        type: String,
        required: true
    },
    emergencyContact:{
        name: {
            type: String,
            relation:String,
            required: true
        },
        phone: {
            type: String,
            required: true
        }
    },
    documents: [{
        type:{type:String},
        fileUrl:String,
        expiryDate: Date
    }],
});

module.exports=mongoose.model('Employee',employeeSchema);