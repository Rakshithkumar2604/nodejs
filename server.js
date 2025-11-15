 const express = require('express');                                             //EXPRESS.js const express = require('express');   
const app = express();
const db = require('./db');                                     //mongoose
const person = require('./models/Person');                      //schema 

const bodyParser = require('body-parser');
app.use(bodyParser.json());                                       // req.body
                                                                  // CommonJS — uses require() and module.exports
                                                                  // ES Module (ESM) — uses import and export 
app.get('/', function (req, res) {
  res.send('Hotel.....How can i help You?')
})

                                                                    //Importing the Router File
const personRoutes = require('./routes/personRoutes');
              //Use the routers 
app.use('/person',personRoutes)                                  //deleting the all the person from all the post and get adding it to this 

const menuItem = require('./routes/menuitemRoutes');
              //use the routers
app.use('/menu',menuItem);

app.listen(3000,  ()=> {
    console.log('Listening to port 3000');
})
