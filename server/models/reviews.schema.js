import { Schema } from 'mongoose'   ///Schema class he isiliay capital me likha he

const reviewSchema = new Schema({   ///review vohi dega jo logged in karega

     name:{
        type: String,       /// logged-in
     },
     address: {
        type: String,       /// detect IP adress => hm khud detect karenge ip address se
     },
     comment:{
        type: String,
     },
     rating:{
        type: Number,
        default:0
     }
}, { timestamps: true });

export default reviewSchema 