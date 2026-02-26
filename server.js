const http = require("node:http")
const express = require("express")
const app = express()


const path = require("node:path")
const x = path.join(__dirname , "./public");
app.use(express.static(x))

app.get("/login" , (req , res) => {
    res.send("<h1>Login Page</h1>")
})
app.get("/user" , (req , res) => {
    res.send({
         name : "Abutaleb",
        age : "25",
        City : "Mansoura"    
    })
})

app.set('view engine', 'hbs');
const pathDirectory = path.join(__dirname , "./public/templates/views")
app.set('views', pathDirectory);

var hbs = require('hbs');
const pathPartials = path.join(__dirname , "./public/templates/views/partials")
hbs.registerPartials(pathPartials)


app.get("/" , (req , res) => {
    res.render("index" , {
    // img1 : "/img/bG.jpg",
    logo : "Home Page",
    title : "this data from backend",
    site : "0123852"
    })
})



app.get("/header" , (req , res) => {
    res.render("header" , {
    title : "this data from backend",
    site : "0123852"
    })
})


app.get("/users" , (req , res) => {
    res.render("users" , {
    user : [
        {id : 1 , name : "Abutaleb", age : "23", city : "Mansoura"},
        {id : 2 , name : "Gada", age : "21", city : "Talka"},
        {id : 1 , name : "Adel", age : "21", city : "Metghamr"}
    ]
})
})


app.get("/service" , (req , res) => {
    res.render("service" , {
        img1 : "/img/bG.jpg",
    })
})

app.get(/.*/ , (req , res) => {
    res.render("404" , {
        error : "Page is not found !!! 😒", 
    })
})



const port =  process.env.PORT || 5000
app.listen(port , () =>{
    console.log(` server is runnig On port >>> 👍 ${port} http://localhost:5000`)
})