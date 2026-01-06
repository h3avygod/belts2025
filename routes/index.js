var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница Dior */
router.get('/dior', function(req, res, next) {
    res.render('belt', {
        title: "Belt Dior",
        picture: "images/dior.jpg",
        desc: "Ремень Dior считается элегантным премиальным аксессуаром который дополняет образ подчёркивает утончённый вкус высокий модный статус качество и современный дизайн."
    });
});
/* Страница Gucci */
router.get('/gucci', function(req, res, next) {
    res.render('belt', {
        title: "Belt Gucci",
        picture: "images/gucci.jpg",
        desc: "Ремень Gucci является модным статусным аксессуаром который подчёркивает стиль уверенность престиж высокое качество кожи и узнаваемый современный дизайн."
    });
});
/* Страница Hermes */
router.get('/hermes', function(req, res, next) {
    res.render('belt', {
        title: "Belt Hermes",
        picture: "images/hermes.jpg",
        desc: "Ремень Hermes воплощает настоящую французскую роскошь благодаря премиальной коже аккуратной ручной работе долговечности минимализму элегантности и безупречному стилю."
    });
});

module.exports = router;