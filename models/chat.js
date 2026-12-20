const mongoose=require("mongoose");

const userChat=new mongoose.Schema({
    to: {
        type:String,
        required:true
    },
    from: {
        type:String,
        required:true
    },
    mssg: {
        type:String
    },
    created_at:{
        type:Date,
        required:true
    }
});

const Chat=mongoose.model("Chat",userChat);

module.exports= Chat;