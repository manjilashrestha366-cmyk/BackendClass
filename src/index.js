import express from "express"
import dotenv from "dotenv"

dotenv.config()

const app = express()
const PORT = process.env.PORT 


// app.get('/',(req,res)=>{
// res.send("<h1>welcome to our resturent . what you gonna have today?</h1>")
// })

// app.get("/samosa",(req,res)=>{
//     res.send("<h1>here is your samosa . enjoy your meal</h1>")
// })

// app.get("/tea",(req,res)=>{
//     res.send("this is our last cup")
// })

app.get('/',(req,res)=>{
    app.use(express.json())
    const person = {
        name:"john doe",
        address:"123 main st,city, country",
        age:30,
    }
    console.log(typeof person)
    res.json({response:person})
});

app.get('/age',(req,res)=>{
    const human = {
        name:"jane doe",
        address:"456 elm st,city, country",
        age:30
    }
    const {name, age} = human;
    res.json({Name: name, Age: age})
});


















app.listen(PORT,()=>{
    console.log(`our waiter is on working mode..server is running on port ${PORT}`)
})