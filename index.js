const express=require('express')
const app=express()
//middleware is a function thats runs b/w req and res
//1.this is application level middleware
app.use((req,res,next)=>{
    console.log("middleware");
    next()
})

//2.this is route level middleware
const m=(req,res,next)=>{
    console.log("Route level middleware")
    next()
    
}

//3.express inbuilt middleware
app.use(express.json());

//4.There may be third party middleware which can we used by installing in express app using npm

//there order of miiddle as we code is matters , as we should must define the middleware in proper order other wise it will cause error, eg. is there are 3 middleeare 1,2,3 then first middleware 1 is executed then 2 and then 3rd

//Error handling in middleware
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(500).send("Server Error");
});


//Home route
app.get('/',(req,res)=>{
    res.send("Hi Its a server")
})
//About route
app.get('/about',m,(req,res)=>{
    res.send("Route level middleware")

})
app.listen(3000,()=>{
    console.log("server is running on port 3000")
})