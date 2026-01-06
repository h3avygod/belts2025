var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Страница dior*/
router.get('/dior', function(req, res, next) {
    res.send("<h1>Страница ремня Dior</h1>")
});
/* Страница gucci */
router.get('/gucci', function(req, res, next) {
    res.send("<h1>Страница ремня Gucci</h1>")
});

/* Страница hermes */
router.get('/hermes', function(req, res, next) {
    res.send("<h1>Страница ремня Hermes</h1>")
});
module.exports = router;