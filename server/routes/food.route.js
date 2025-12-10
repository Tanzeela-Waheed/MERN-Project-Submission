import express from 'express'
import {addFood, fetchFood, fetchAllFoods, updateFood, deleteFood} from '../controllers/food.controller.js'

const foodRoute = express.Router();

foodRoute.post('/addfood', addFood);

foodRoute.get('/fetchAllFoods', fetchAllFoods);

foodRoute.get('/:id', fetchFood);

foodRoute.put('/update/:id', updateFood);

foodRoute.delete('/deleteFood/:id',deleteFood)

export default foodRoute;