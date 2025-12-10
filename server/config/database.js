
import mongoose from 'mongoose'

import { MONGODB_CLOUD_URI,MONGODB_LOCAL_URI } from '../config/config.js'

const dbConfig = () => {  //Function

mongoose.connect(MONGODB_CLOUD_URI)     
.then( conn => console.log(`Our Application is connected with ${conn.connection.host} `))   
.catch( err => console.log(`DB connection is failed`) )
}


export default dbConfig;



/// user:itzzmetanzeela_db_user
/// password:12345