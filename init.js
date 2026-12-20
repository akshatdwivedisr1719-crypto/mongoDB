const mongoose=require('mongoose');
const Chat=require("./models/chat.js");

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/app");
}
main()
.then((res)=>console.log("Connection Successful"))
.catch((err)=>console.log(err));

Chat.insertMany([
    {
    to:"Tony Stark",
    from: "Steve Rogers",
    mssg:"Hello Tony",
    created_at:new Date()
},
 {
    to:"William",
    from: "Mike",
    mssg:"Hi, Will the sorcerer",
    created_at:new Date()
},
 {
    to:"Sam",
    from: "Steve Rogers",
    mssg:"We have a mission.",
    created_at:new Date()
},
 {
    to:"Tony Stark",
    from: "Peter Parker",
    mssg:"Hello Mr.Stark.",
    created_at:new Date()
}
]);