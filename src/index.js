//Server Creation
//Import express and PORT
import express from 'express';
import {PORT} from './env.js'
import productRoutes from './routes/products.route.js'

const app = express();

app.use(express.json());
app.use('/products', productRoutes)

app.listen(PORT, (error) => {
    try{
        console.log("server on port", PORT)
        if (error) {
            console.log(error);
        }
    } catch(error){
        console.error('Error of the server:', error)
    }
});