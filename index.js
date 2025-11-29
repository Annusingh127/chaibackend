require('dotenv').config();
const express=require('express');
    const app=express();
    const port=4000;



    app.get('/',(req,res)=>{
        res.send("Shree Radhey Radhey");
    })
    app.get('/login',(req,res)=>{
       res.send("<h1>Annu Singh</h1>");
    }
    )

    app.listen(process.env.PORT,()=>{
        console.log(`port is running on ${port}`);
    })




