import express from 'express';
const router = express.Router();


router.post('/timetables/import', ( req,res )=>{
    res.send('timetable' ) 
})
router.get('/timetables/all', ( req,res )=>{
    res.send('timetables all' ) 
})
router.get('/timetables/:id', ( req,res )=>{
    res.send('timetable by id' ) 
})
router.put('/timetables/:id', ( req,res )=>{
    res.send('update timetable' ) 
})
router.delete('/timetables/:id', ( req,res )=>{
    res.send('delete timetable' ) 
})

export default router;
