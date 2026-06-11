const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req,res)=>{
    res.send("Server is running");
});


app.get("/api/user",(req,res)=>{
    res.json({
        name:"Abid",
        course:"React Node"
    });
});


const PORT = 5000;

app.listen(PORT,()=>{
    console.log(`Server started on port ${PORT}`);
});