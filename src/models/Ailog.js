const mongoose = require('mongoose');

const AILogSchema = new mongoose.Schema({
    type:String,
    inputData:mongoose.Schema.Types.Mixed,
    result:mongoose.Schema.Types.Mixed,
    triggeredBy:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    }
},{timestamps:true});

module.exports = mongoose.model('AILog', AILogSchema);