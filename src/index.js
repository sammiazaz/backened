// require('dotenv').config()
import dotenv from "dotenv"
import connectDB from './db/index.js';

dotenv.config()

connectDB()



















// 2nd approach ******************************************************************************************************************
// const app = express()
// ( async() => {
//     try{
//         await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`)
//         app.on("error", (error) => {
//             console.log(error);
//             throw err
            
//         })
//         app.listen(process.env.PORT, () => {
//             console.log(`app is listening on PORT ${process.env.PORT}`);
            
//         })
//     }
//     catch(error){
//         console.error("Error: ", error);
//         throw err
        
//     }
// })()