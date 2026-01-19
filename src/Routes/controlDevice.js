import express from 'express';
const router = express.Router();


router.post('/control/device/:id', ( req,res )=>{
    res.send('control device' ) 
})

router.post('/control/room/:id', ( req,res )=>{
    res.send('control room' ) 
})

export default router;