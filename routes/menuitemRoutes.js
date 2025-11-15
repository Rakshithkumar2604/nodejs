const express = require('express');
const router = express.Router();
const MenuItem = require('./../models/Menuitem');

router.post('/',async(req,res) => {                               //the data which we are getting is for this function only 
  try{
        const data  =  req.body;
        const newMenu = new MenuItem(data);
        const response = await newMenu.save();
        console.log('data saved')
        res.status(200).json(response);
  }      
  catch(err){
        console.log(err);
        res.status(500).json({error : 'Internal Server Error'});
  }
})
            
router.get('/',async(req ,res ) => { 
      try{
          const data = await MenuItem.find();
          console.log('data fetched');
          res.status(200).json(data);
      }catch(err){
          console.log(err);
          res.status(500).json({error : 'Internal Server Error'});
      }
})  

router.get('/:taste', async (req, res) => {
  try {
    const tasteType = req.params.taste.toLowerCase();  // get taste from URL

    // Optional: define allowed tastes
    const validTastes = ['sweet', 'spicy', 'sour', 'salty', 'bitter'];

    if (!validTastes.includes(tasteType)) {
      return res.status(400).json({ error: 'Invalid taste type' });
    }

    // Fetch items that match this taste
    const response = await MenuItem.find({ taste: tasteType });

    if (response.length === 0) {
      return res.status(404).json({ message: 'No items found with this taste' });
    }

    console.log('data fetched by taste');
    res.status(200).json(response);

  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});
module.exports = router;