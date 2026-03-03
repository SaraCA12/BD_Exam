
import {Router} from 'express'
import {pool} from '../repositories/db.js'
import { getProducts, getProduct, createProduct,deleteProduct, updateProduct} from '../controllers/products.controller.js';

const router = Router();

router.get('/', getProducts)
router.get('/:id',getProduct)
router.post('/', createProduct)
router.delete('/:id', deleteProduct)
router.put('/:id', updateProduct)

export default router;