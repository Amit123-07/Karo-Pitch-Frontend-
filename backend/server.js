const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let applications = [];

// API route
app.post("/apply", (req, res) => {

const data = req.body;

applications.push(data);

console.log("New Application:", data);

res.json({
message:"Application received successfully"
})

});

app.get("/applications", (req,res)=>{
res.json(applications)
})

app.listen(5000, ()=>{
console.log("Server running on port 5000")
});