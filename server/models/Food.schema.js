import {Schema, model} from 'mongoose'

const FoodSchema = new Schema({
    name:{
        type:String,
        require:true
    },
    price:{
        type:Number,
        require:true
    },
    images:{
        type:String,
    },
    desc:{
        type:String,
        require:true
    },
    category:{
        
    }
});


const Foods = model("food", FoodSchema)
export default Foods;


