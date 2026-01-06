const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var Belts = require('./models/belt.js').Belts



var belts = new Belts({
   title: "Belt Dior",
   nick: "dior",

})
belts.save();
