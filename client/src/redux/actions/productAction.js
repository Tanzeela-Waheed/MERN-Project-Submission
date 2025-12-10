import {setLoading, setProducts, setProduct} from '../slices/productSlice'
import axios from 'axios'
import apis from '../../config/apis'



//curid

export const fetchAllProducts = () => async(dispatch) => {

    try{
        dispatch(setLoading())
        const {data} = await axios.get(`${apis.foods}/fetchAllFoods`)
        dispatch(setProducts(data.foods));
      

    } catch (err) {
    console.log(err.message)
   }
}


export const fetchProduct = (id) => async(dispatch) => {

    try{
        dispatch(setLoading())  //// loading Start
        const {data} = await axios.get(`${apis.foods}/${id}`)
        dispatch(setProduct(data))

    }catch(err){
        console.log(err.message)
    }

}







/* {Simple Example in Human Words}:

1.Tum button press karti ho “show me products”.

2.Pehle loading dikhata hai.

3.Server se data mangta hai.

4.Data aata hai → Redux store me dalta hai → tumhari screen pe dikh jata hai.

5.Agar error aata hai → console me message likh deta hai.

*/
