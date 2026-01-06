var express = require('express');
var router = express.Router();
var Belts = require('../models/belt').Belts;
var checkAuth = require("../middlewares/checkAuth.js");
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с belts');
});
/* Страница ремней */
router.get("/:nick", checkAuth, async function(req, res, next) {

   var belts = await Belts.find({nick: req.params.nick});
   console.log(belts)
   if(!belts.length) return next(new Error("Нет такого ремня в нашем магазине"))
       var belt = belts[0];
       res.render('belt', {
           title: belt.title,
           picture: belt.avatar,
           desc: belt.desc
       })
});
module.exports = router;