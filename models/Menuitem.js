const mongoose = require('mongoose');

const menuItem = new mongoose.Schema({
  name: {
    type: String,
    required: true        // name must be provided
  },
  price: {
    type: Number,
    required: true        // price must be provided
  },
  taste: {
    type: String,
    enum: ['sweet', 'spicy', 'sour', 'salty', 'bitter'], // allowed taste types only
    required: true
  },
  is_drink: {
    type: Boolean,        // true → it’s a drink; false → it’s food
    default: false        // optional: set false as default
  },
    ingredients: {
    type: [String],             // Array of strings
    default : [],
  },
  num_sales: {
    type: Number,
    default: 0,                 // starts with zero sales
  }
})

const Menuitem= mongoose.model('Menuitem',menuItem) ;

module.exports = Menuitem ;