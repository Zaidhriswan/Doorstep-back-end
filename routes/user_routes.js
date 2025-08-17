let router = require("express").Router();
let {query} = require("../config");
let bcrypt = require("bcrypt");

router.get('/', async function(req,res){
    try{
        let user = await query("select * from users")
        res.json(user);
    }catch(error){
        console.log(error);
    }
})

router.get("/:id",async function(req,res){
    try{
        let id = req.params.id;
        let users = await query("select * from users where uid=?",[id]);
        res.json(users);
    }catch(error){
        console.log(error);
    }
})

router.post('/signup',async function(req,res){
    try{
        let {name,email,password,address} = req.body;
        let salt = await bcrypt.genSalt(10);
        hashedPassword = await bcrypt.hash(password,salt);
        let result = await query('insert into users(uname,uemail,upassword,uaddress) values(?,?,?,?)', [name,email,hashedPassword,address]);
        res.json({result:result,message:"user added successfully",status:200});
    }catch(error){
        console.log(error)
    }
})

router.post('/login',async function(req,res){
    try{
        console.log(req.body)
        let {email, password} = req.body;
        let user = await query('select * from users where uemail=?',[email]);
        console.log(user)
        if(!user.length){
            res.json({message:"email not registered. Please Sign In",status:402})
        }
    else{
        let match = await bcrypt.compare(password,user[0].upassword);
        if(match){
            res.json({user:user[0],message:"user logged in successfully",status:200});
        }else{
            res.json({message:"invalid credebtials"});
        }
    }
    }catch(error){
        console.log(error);
    }
})



module.exports = router;