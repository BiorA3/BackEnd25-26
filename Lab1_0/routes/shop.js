const express = require('express');
const router = express.Router();

router.get('/info', (req, res, next) => {
    //console.log('First middleware.');
    res.send('<h1>We are now at the \"Information\" page.</h1>');
});

router.post('/product', (req, res, next)=>{
    console.log('Recieved data: ', req.body);
    res.redirect('/')
});

router.get('/', (req, res, next) => {
    //console.log('Second middleware.');
    res.send('<h1>Back-end programming, lab 1, Hello from NODE & Express.js!</h1>');
});

module.exports = router;
