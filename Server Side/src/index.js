require('dotenv').config();
const { connectToDB } = require('./database/index.js');
const {app} = require('./app.js');

connectToDB()
.then(()=>{
    console.log("Connected Successfully!");
    app.on("error",(err)=>{
        console.log(`Error occured in Server!: ${err}`);
    })
    app.listen(process.env.PORTNO || 8080,()=>{
        console.log(`Server running on PORTNO: ${process.env.PORTNO}`); 
    })
})
.catch((err)=>{
    console.log('Error connecting to database',err);
    throw err;
});
