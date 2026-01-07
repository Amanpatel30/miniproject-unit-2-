import bcrypt from 'bcrypt'
export const user = {};
export const signupcontroller = async (req,res) =>{

    const { email,password } = req.body;
    
    if(!email || !password) return res.json({error:"email and password is required."})
    const hashpassword = await bcrypt.hash(password,10)
    
    user.email = email;
    user.password = hashpassword;
    
    
    res.send("User registered.")
}