let router = require('express').Router();
let {query} = require("../config");

router.get('/',async function(req,res){
    try{
    let bookings = await query('select * from bookings');
    res.json(bookings);
    }catch(error){
        console.log(error);
    }
})

router.get('/:id',async function(req,res){
    try{
    let {id} = req.params;
    let bookings = await query('select * from bookings where booking_id=?',[id]);
    res.json(bookings[0]);
    }catch(error){
        console.log(error);
    }
})

router.patch('/service_status/:id',async function(req,res){
    try{
    let {id} = req.params;
    let {status} = req.body;
    let result = await query('update bookings set status=? where booking_id=?',[status,id]);
    res.json({result:result,message:"service status updated successfully",status:200});
    }catch(error){
        console.log(error);
    }
})

router.post('/',async function(req,res){
    try{
        let {uid,sid,service_status,payment_done} = req.body;
        let result = await query('insert into bookings(uid,sid,service_status,payment_done) values(?,?,?,?)', [uid,parseInt(sid),service_status,payment_done]);
        res.json({result:result,message:"booking added successfully",data:req.body,status:200});
    }catch(error){
        console.log(error);
        res.json({result:error,message:"something went wrong",data:req.body,status:200});
    }
})

router.get('/users/:id',async function(req,res){
    try{
        let {id} = req.params;
        let bookings = await query(`SELECT * FROM bookings 
INNER JOIN services ON bookings.sid = services.sid
WHERE bookings.uid = ?`,[id]);
        res.json(bookings);
    }catch(error){
        console.log(error);
    }
})

router.delete('/users/:id',async function (req,res) {
    try{
        let {id} = req.params;
        let bookings = await query('delete from bookings where booking_id=?',[id]);
        res.json(bookings);
    }catch(error){
        console.log(error);
    }
})


module.exports = router;