import express from 'express';
import { login, register } from '../Controllers/authController.js';
const router = express.Router();



router.post('/register', register)
router.post('/login', login)

router.post('/logout', ( req,res )=>{
    res.send('logout' ) 
})
router.post('/me', ( req,res )=>{
    res.send('me' ) 
})


// router.get('/auth/register', ( req,res )=>{    
// })
export default router;