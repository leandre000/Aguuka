const mongoose=require('mongoose');
const Joi= require('joi');
require('dotenv').config();

const UserSchema=new mongoose.Schema({
    Names:{
        type: String,
        required: true,
        trim: true,
        minlength: 3,
        maxlength: 50
    }
    ,
    Email:{
        type:String,
        required: true,
        unique: true,
        trim: true,
    },
    password:{
        type: String,
        required: true,
        minlength: 6,
        maxlength: 1024
    },
    role: {
    type: String,
    enum: ['admin', 'manager', 'employee', 'hr', 'recruiter', 'trainer', 'auditor'],
    default: 'employee'
  },
  department: {
    type: String,
    required: true,
    trim: true
  },
    status: {
      type: String,
      default: 'active'
    }
  },{timestamps: true});

module.exports=mongoose.model('User',UserSchema);