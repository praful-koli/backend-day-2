const express  = require('express');
const app = express()

const PORT = 5000;

app.get('/',(req, res)=> {
    res.send('hello , Praful you express server is running ✅');
})
app.get('/home',(req, res)=> {
    res.send('hello , this is the backend home page');
})
app.get('/about',(req, res)=> {
    res.send('hello , this is the backend about page');
})
app.get('/course',(req, res)=> {
    res.send('hello , this is the backend course page');
})
app.get('/bootcamp',(req, res)=> {
    res.send('hello , this is the backend Bootcamp page');
})

app.listen(PORT , ()=> {
    console.log(`server is runnging on http:://localhost:${PORT}`);  
})

