const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');

const strapSchema = new mongoose.Schema({ 
  name: String 
});

strapSchema.methods.show = function () {
  console.log(`${this.name} — в магазине прямо сейчас!`);
};

const Strap = mongoose.model('Belts', strapSchema);

const dior = new Strap({ name: 'Belt Dior' });
dior.save().then(() => {
  console.log('Ремень сохранён!');
  dior.show();  // ← вот здесь сработает наш метод
});