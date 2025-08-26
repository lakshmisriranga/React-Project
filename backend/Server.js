// for using express importing express
import express from "express"

// express function converting into a variable app
const app = express();



//rest API

// some array data into a variable Jokes with id, category, joke
const Jokes = [
    // 5 api's create by chatgpt
  { "id": 1, "category": "programming", "joke": "Why do programmers prefer dark mode? Because light attracts bugs!" },
  { "id": 2, "category": "programming", "joke": "There are only 10 kinds of people in the world: those who understand binary and those who don’t." },
  { "id": 3, "category": "general", "joke": "Why don’t skeletons fight each other? They don’t have the guts." },
  { "id": 4, "category": "pun", "joke": "I used to play piano by ear, now I use my hands." },
  { "id": 5, "category": "general", "joke": "I told my wife she should embrace her mistakes… She gave me a hug." },

]



//give the data for the frontend
app.get("/api/Jokes",(req, res)=>{
    res.send(Jokes);
})


//home page 
app.get("/",(req, res)=>{
    res.send(`<h2>Home page </h2>`)
})

// whenever we will deploy the project on internet we don't which port the 


// localhost:3000
const PORT = process.env.PORT || 3000;


// running backend
app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
});