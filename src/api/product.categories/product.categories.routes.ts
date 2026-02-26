import express from 'express';
import {
    ProductCategoriesController
} from './product.categories.controller';
import { auth } from '../../auth/auth.handler';
import { ProductCategoriesAuth } from './product.categories.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new ProductCategoriesController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(ProductCategoriesAuth.create), controller.create);
    router.get('/search', ...auth(ProductCategoriesAuth.search), controller.search);
    router.get('/:id', ...auth(ProductCategoriesAuth.getById), controller.getById);
    router.put('/:id', ...auth(ProductCategoriesAuth.update), controller.update);
    router.delete('/:id', ...auth(ProductCategoriesAuth.delete), controller.delete);

    app.use('/api/v1/product-categories', router);
};
