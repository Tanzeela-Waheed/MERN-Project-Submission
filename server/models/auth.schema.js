import { Schema, model } from 'mongoose'   ///Schema class he isiliay capital me likha he

const authSchema = new Schema({ 

    first_name:{
        type:String,
    },
    last_name:{
        type:String,
    },
    email:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    username:{
        type:String,
    },
    mobile_number:{
        type:String,
    },
    role:{               /// ap kon ho buyer,seller,admin???
        type:['buyer'],  /// todo
    },
    isAdmin:{
        type:Boolean,
        default:false      //admin nahi ho by default
    },
    isBlocked:{
        type:Boolean,
        default:false
    },
    profile_image:{},
    otp: {},
    gender:{
        type:String, 
        default:'' 
    },
    dob: {
        type:String,
         default:'' 
    },
    zipCode: {
        type:String,
         default:''
    },
    city: {type:String,
         default:''
    },
    province: {type:String, default:''},
    country: {type:String, default:''},
    address: {type:String, default:''},

     /*  
            google map 
            ip
            latitude, longitude  
     */

 

});

const Auth = model("user", authSchema)
export default Auth

