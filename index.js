const express=require('express');
const mongoose=require('mongoose');
const methodOverride=require("method-override");
const path=require("path");
const Chat=require("./models/chat.js");
const app=express();

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.use(methodOverride("_method"));

app.listen(8080,()=>{
    console.log("APP is listening at port 8080");
});

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/app");
}
main()
.then((res)=>console.log("Connection Successful"))
.catch((err)=>console.log(err));

app.get("/chat",async (req,res)=>{
    let chats=await Chat.find();
    console.log(chats);
    res.render("home.ejs",{chats});
});

app.get("/chat/new",(req,res)=>{
    res.render("new.ejs");
});

app.post("/chat/new",(req,res)=>{
    let {from,to,mssg}=req.body;
    let chat1=new Chat({
    to:to,
    from: from,
    mssg: mssg,
    created_at:new Date()
});
chat1.save().then((res)=>console.log(res))
.catch((err)=>console.log(err));

res.redirect("/chat");
});

app.get("/chat/update/:id",async (req,res)=>{
    let {id}=req.params;
    let query=await Chat.findById(id);
     res.render('update.ejs',{query});
});

app.put("/chat/update/:id",async (req,res)=>{
    let {id}=req.params;
    let {mssg:newmsg}=req.body;
    await Chat.findByIdAndUpdate(id,{mssg:newmsg});
    console.log(Chat.findById(id));
    res.redirect("/chat");
});

app.delete("/chat/delete/:id",async (req,res)=>{
    let {id}=req.params;
    await Chat.findByIdAndDelete(id);
    res.redirect("/chat");
});