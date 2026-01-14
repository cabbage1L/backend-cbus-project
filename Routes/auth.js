const express = require('express');
const router = express.Router();
const { register } = require('../Controllers/authControl');

router.get('/auth/register', register)
router.post('/auth/register', register)

// router.get('/auth/register', ( req,res )=>{
    
// })

module.exports = router