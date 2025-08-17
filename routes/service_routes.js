let express = require('express');
let router = express.Router();
let { query } = require('../config');
router.get('/',async function(req,res){
   try {
    let services = await query('select * from services');
    res.json(services);
   } catch (error) {
     console.log(error);
   }
})

router.get('/:id',async function(req,res){
  try{
    let {id} = req.params;
    let result = await query('select * from services where sid=?',[id]);
    res.json(result[0]);
  }catch(error){
    console.log(error)
  }
})


router.post('/',async function(req,res){
  try {
    let {sname,sdesc,sprice} = req.body;
    let result = await query('insert into services(sname,sdesc,sprice) values(?,?,?)',[sname,sdesc,sprice]);
    res.json({result:result,message:'service added successfully',data:req.body});
  } catch (error) {
    console.log(error);
  }
})

router.delete('/:id',async function(req,res){
  try{
    let {id} = req.params;
    let result = await query('delete from services where sid=?',[id]);
    res.json({result:result,message:"services deleted successfully"});
  }catch(error){
    console.log(error);
  }
})

router.patch('/:id',async function(req,res){
  try{
    let {id} = req.params;
    console.log(req.body)
    let {sname,sdesc,sprice} = req.body;
    let result = await query('update services set sname=?,sdesc=?,sprice=? where sid=?',[sname,sdesc,sprice,id]);
    res.json({result:result,message:'service updated successfully'});
  }catch(error){
    console.log(error)
  }
})

module.exports = router;