const express=require('express');
const app=express();

app.use(express.json());

app.get('/products',(req,res)=>{
    res.send("Here is the list of all products.");
});

app.post('/products',(req,res)=>{
    res.send("A new product has been added.");
});

app.get('/categories',(req,res)=>{
    res.send("A new category has been created.");
});

app.post('/categories',(req,res)=>{
    res.send("A new category has been created.");
});

app.use((req,res)=>{
    res.status(404).send("<h1>Page Not Found</h1>");
});

const port=3000;
app.listen(port,()=>{
    console.log(`Server running on http://localhost:${port}`);
});