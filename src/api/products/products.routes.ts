import express from 'express';
import {
    ProductsController
} from './products.controller';
import { auth } from '../../auth/auth.handler';
import { ProductsAuth } from './products.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new ProductsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(ProductsAuth.create), controller.create);
    router.get('/search', ...auth(ProductsAuth.search), controller.search);
    router.get('/:id', ...auth(ProductsAuth.getById), controller.getById);
    router.put('/:id', ...auth(ProductsAuth.update), controller.update);
    router.delete('/:id', ...auth(ProductsAuth.delete), controller.delete);

    app.use('/api/v1/products', router);
};
