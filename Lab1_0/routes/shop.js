const express = require('express');
const router = express.Router();
const path = require('path');

router.post('/product', (req, res, next)=>{
    console.log('Recieved data: ', req.body);
    res.redirect('/')
});

router.get('/', (req, res, next) => {
    res.sendFile(path.join(__dirname, '..', 'views', 'shop.html'));
});


module.exports = router;
