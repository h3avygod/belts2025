const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


const strap = mongoose.model('Belts', { name: String });

const dior = new strap({ name: 'nike' });

dior.save().then(() => console.log('Ремень сохранён!)'));

