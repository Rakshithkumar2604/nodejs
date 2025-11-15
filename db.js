const mongoose = require('mongoose');

//define MongoDb URL
const mongoURL = 'mongodb://localhost:27017/hotels' //replace 'mydatabase' with your databasen name

//setup connection                          //Or you can directly paste your URL here
mongoose.connect(mongoURL)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));


//db obj is maintained , it is default connection
const db = mongoose.connection; 

db.on('connected',() => {
    console.log("The connection is succefully connectde to MongoDB");
})

db.on('error',(err) => {
    console.log("The connection MongoDB is error",err);
}) 

db.on('disconnected',() => {
    console.log("The connection is succefully connectde to MongoDB");
}) 