
const http=require('http')//import http module

const app=http.createServer((request,response)=>{
    //you should pass only string
   
    response.write("hello welcome to the node js server") //must be string
  
    response.end()  // response must be end  
})
// port number to run the server
const PORT=3000;
const HOST='127.0.0.1'
app.listen(PORT,HOST,()=>{
    console.log(`server is running at ${HOST} and port ${PORT}`);
});