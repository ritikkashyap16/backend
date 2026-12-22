const dns = require('dns');

dns.setServers(['8.8.8.8', '1.1.1.1']);

const dotenv  =  require('dotenv')
dotenv.config()
const express  =  require("express")


const User = require('./models/user.model.js');
const connectDB =  require("./config/db.js")
const app  =  express();
const  PORT  =  8000
app.use(express.json());


app.get("/", (req,res)=>{
    res.send("HEYY SERVER is LIVEE ")
})


app.post("/create",async (req,res) =>{
    try{
//     let  { name,email,age,username} =  req.body;

//  const  userCreate  = await  User.insertMany({
//     name,
//     email,
//     age,
//     username 
// })

let users  =  req.body;
const userCreate =  await User.insertMany(users)

res.status(201).json({
    message : "USER REGISTER"
})
    } catch(error){
console.log("ERROR : ", error );

    }
})


app.get("/read" ,async (req,res) =>{
try {
    const   users   = await  User.find();
   return  res.json(users) 
} catch (error) {
   return  res.json("ERRORR  :" , error)
}
})


app.get("/read/:name" ,async (req,res) =>{
try {
    const   users   = await  User.findOne({name:req.params.name});
   return  res.json(users)
} catch (error) {
   return  res.json("ERRORR  :" , error)
}
})




app.put("/update/:id",async (req,res) =>{
const {username} = req.body;
let id   =  req.params.id;
let user  =  await User.findByIdAndUpdate(id,{username},{new:true})
return res.status(200).json(user);
})


app.put("/update",async (req,res) => {
    try {
    let {name,age,email} =   req.body
    
    let user  =  await User.updateOne({email},{name,age},{new : true});
    return res.json(user)
    } catch (error) {
        }
})



app.delete("/delete/:id",async (req,res) => {
    try {
 let id =  req.params.id;
 
 let user  = await  User.findByIdAndDelete(id);
 return res.json(user);
    } catch (error) {
        
    }
})
app.listen(PORT,()=>{
    connectDB()
    console.log(`Server is startedd ${PORT}`);
    
})

