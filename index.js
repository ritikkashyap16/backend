const express  =  require('express')

const cors  =   require('cors')
const app = express()
app.use(express.json())


// let password =  "1234";

// app.use((req,res,next) => {
// if(req.body.pass != password){
//     res.send("Passs not matcheddd")
// }
// next()
// })

app.get("/",(req,res) => {
   res.header("username","Mananv")
   console.log(req.get("user-agent"))
   res.removeHeader("x-powered-by")

    res.json({name : "Riitiik",
        age: 25
    });
})


app.post("/",(req,res) => {

console.log(req.body);
res.send({success : true})
})

app.listen(8000,() =>{
    console.log("server startedd");
    
})