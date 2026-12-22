
const mongoose =  require("mongoose");
const connectDB  =  async() =>{
    try{
    await   mongoose.connect(process.env.MongoURI) 
    console.log("Database connected");
    
    } catch (error){
        
console.log("database error  :",error);

    }


}

module.exports = connectDB