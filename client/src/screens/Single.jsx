import React, {useEffect} from 'react'
import { useParams } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { fetchProduct } from '../redux/actions/productAction'


const Single = () => {

   const dispatch = useDispatch();
   const {loading, products} = useSelector(state => state.productSlice)
   const {id} = useParams()

    useEffect(()=>{
       dispatch(fetchProduct(id))
  }, [id])

  return (
    <div>
      {id}
      View Details
    </div>
  )
}

export default Single

