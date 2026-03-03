import {pool} from '../repositories/db.js'

export const getProducts = async (req,res) =>{

    const query = 'SELECT * FROM sara_c.products'
    const {rows} = await pool.query(query)
    res.json(rows)
}

export const getProduct =  async (req,res) =>{
    const {id} = req.params;
    const query = 'SELECT * FROM sara_c.products WHERE id=$1'

    try{
        const response = await pool.query(query, [id]);
        if (response.rowCount ===0){
            return res.status(404).json({message: 'Product not found'})
        }
        res.json(response.rows);
    } catch (error){
        console.error('Error getting the Product: ', error)
        res.status(500).json({message: 'Internal error'})
    }
}

export const createProduct = async (req,res) =>{
    const {id, name, category, unit_price} = req.body
    const query = 'INSERT INTO sara_c.products (id, name, category, unit_price) VALUES ($1, $2, $3, $4) RETURNING *'

    try{
        const response = await pool.query(query, [id, name, category, unit_price]);
        res.status(201).json({ message: 'Product created successfully'})
    } catch (error){
        console.error('Error creating the Product: ', error)
        res.status(500).json({message: 'Error creating the Product'})
    }
}

export const deleteProduct= async (req,res) =>{
    const {id} = req.params;
    const query = 'DELETE FROM sara_c.products WHERE id=$1'

    try{
        const response = await pool.query(query, [id]);
        if (response.rowCount ===0){
            return res.status(404).json({message: 'Product not found'})
        }

        res.json({
            message: 'Product deleted succesfully',
            patient: response.rows[0]
        });
    } catch (error){
        console.error('Error deleting the Product: ', error)
        res.status(500).json({message: 'Internal server error'})
    }
}

export const updateProduct=async (req,res) =>{
    const {id} = req.params;
    const {name, category, unit_price} = req.body

    const query = 'UPDATE sara_c.products SET id=$1, name=$2, category =$3, unit_price=$4 WHERE id=$1 RETURNING *'

    try{
        const response = await pool.query(query, [id, name, category, unit_price]);
        response.rows[0]
        res.status(200).json({ message: 'Product updated successfully'})
    } catch (error){
        console.error('Error updating the Product: ', error)
        res.status(500).json({message: 'Error updating the Product'})
    }
}