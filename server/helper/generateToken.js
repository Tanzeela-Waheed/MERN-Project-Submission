import { JWT_SECRET } from "../config/config";
import jwt from 'jsonwebtoken'


const generateToken = (req, res, user) => {
        try {
              const token = jwt.sign({id: user._id}, JWT_SECRET, {exiresIn: "1d"})
              const refreshtoken = jwt.sign({id: user._id}, JWT_SECRET, {exiresIn: "1d"})

              user.password = undefined
              user.reset_password_code = undefined

             return res.json({
             token,
             refreshtoken,
             user
            })
        } catch(err){
               return res.json({err: err.messege})
        }
}

export default generateToken






