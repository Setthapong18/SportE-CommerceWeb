var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index');
});

router.get('/footballshoes', function(req, res, next) {
  res.render('footballshoes');
});

router.get('/loginForm', function(req, res, next) {
  res.render('loginForm');
});

router.get('/registerForm', function(req, res) {
  res.render('registerForm'); // Renders the registration page
});


router.get('/insertForm', function(req, res, next) {
  res.render('insertForm');
});

router.get('/customerAuthForm', function(req, res, next) {
  res.render('customerAuthForm');
});

router.get('/useradminFrom', function(req, res, next) {
  res.render('useradminFrom');
});

router.get('/adminRegister', function(req, res) {
  res.render('adminRegister'); // Renders the registration page
});

router.get('/paymentForm', function(req, res) {
  res.render('paymentForm'); // Renders the registration page
});

router.get('/adminOrder', function(req, res) {
  res.render('adminOrder'); // Renders the registration page
});

router.get('/adminProducts', function(req, res) {
  res.render('adminProducts'); // Renders the registration page
});


module.exports = router;
