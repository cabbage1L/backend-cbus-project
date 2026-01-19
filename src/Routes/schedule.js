import express from 'express';
const router = express.Router();


router.get('/schedules', ( req,res )=>{
    res.send('schedules' ) 
})
router.get('/schedules/:id', ( req,res )=>{
    res.send('schedule by id' ) 
})



export default router;