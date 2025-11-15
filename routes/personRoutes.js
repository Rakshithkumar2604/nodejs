const express = require('express');
const router =  express.Router(); 
const person = require('./../models/Person');            //schema 


                                                                     //post route to add a person
router.post('/',async(req,res) => {                               //the data which we are getting is for this function only 
  try{
        const data =  req.body;
        const newPerson = new person(data);
        const response = await newPerson.save();
        console.log('data saved')
        res.status(200).json(response);
  }      
  catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal Server Error'});
  }
})
            
router.get('/',async(req ,res ) => {                              //deleting all the person and addin that to server.js in import statement
      try{
          const data = await person.find();
          console.log('data fetched');
          res.status(200).json(data);
      }catch(err){
          console.log(err);
          res.status(500).json({error : 'Internal Server Error'});
      }
})  

                              //Parameterized URL

router.get('/:workType' , async(req , res) => {
        try{
            const workType = req.params.workType;
            if( workType == 'chef' || workType == 'manager'|| workType == 'waiter' ){
              const response = await person.find({work :  workType});  
              console.log('response Fetched')
              res.status(200).json(response);
          }
          else{
            res.status(404).json({error : 'Invalid work type'});
          }
        }
        catch (err){
          console.log(err);
           res.status(500).json({error : 'Internal Server Error'});
        }
})


                                                  //Updating any one Data 
                                                  //USING PUT 
router.put('/:id' ,  async(req , res) =>{
  try{
    const personId = req.params.id;
    const updatedPersonData = req.body; 

    const response = await person.findByIdAndUpdate(personId , updatedPersonData , {
        new : true ,
        runValidators : true,
    })

    if(!response){
      return res.status(404).json({ error : 'Person is not found'})
    }

    console.log('data updated');
    res.status(200).json(response);
    
  }catch{
    console.log(err);
    res.status(500).json({error : 'Internal Server Error'});
  }
})

router.delete( './:id' , async (req,res) => {
  try{
    const personId = req.params.id ;
    const response =  await person.findByIdAndDelete(personId);

    if(!response){
      return res.status(404).json({ error : 'Person is not found'})
    }
  }catch(err){
    console.log('data deleted');
    res.status(200).json({message : 'person deleted succefully'});
  }
})

module.exports = router;  