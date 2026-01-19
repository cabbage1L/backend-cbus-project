import express from 'express';
import { register } from '../Controllers/authControl.js';
const router = express.Router();



router.get('/register', register)
router.post('/login', ( req,res )=>{
    res.send('login' ) 
}) 
router.post('/logout', ( req,res )=>{
    res.send('logout' ) 
})
router.post('/me', ( req,res )=>{
    res.send('me' ) 
})


// router.get('/auth/register', ( req,res )=>{    
// })
export default router;