import express from 'express';
const router = express.Router();


router.get('/list', ( req,res )=>{
    res.send('building list' ) 
})
router.get('/:id/floor', ( req,res )=>{
    res.send('floor list' ) 
})
router.get('/floor/:id/zone', ( req,res )=>{
    res.send('zone A B' ) 
})
router.get('/floor/:id/rooms', ( req,res )=>{
    res.send('rooms list' ) 
})
router.get('/rooms/all', ( req,res )=>{
    res.send('rooms' )   
})
router.get('/rooms/:id/device', ( req,res )=>{
    res.send('device by room' ) 
})
router.get('/device/:id', ( req,res )=>{
    res.send('device' ) 
})

///status
router.get('/floors/:id/status', ( req,res )=>{
    res.send('floors status' ) 
})
router.get('/room/:id/status', ( req,res )=>{
    res.send('room status' ) 
}) 
router.get('/device/:id/status', ( req,res )=>{
    res.send('device status' ) 
})
 
export default router;
