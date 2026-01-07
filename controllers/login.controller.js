import bcrupt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { user } from './signup.controller.js'


export const login = async (req,res)=>{
    const {email,password} = req.body;
    const compare = await bcrupt.compare(password,user.password)
    if(!compare || email !== user.email) return res.send('Invalid email or password')
    
    const token = jwt.sign(
        {id:1},
        process.env.JWT_SECRET,
        {expiresIn:"1h"}
    )
    res.json({message:"Login Successfull.",token})
}
