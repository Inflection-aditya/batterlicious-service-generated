import express from 'express';
import {
    ProductVariantsController
} from './product.variants.controller';
import { auth } from '../../auth/auth.handler';
import { ProductVariantsAuth } from './product.variants.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new ProductVariantsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(ProductVariantsAuth.create), controller.create);
    router.get('/search', ...auth(ProductVariantsAuth.search), controller.search);
    router.get('/:id', ...auth(ProductVariantsAuth.getById), controller.getById);
    router.put('/:id', ...auth(ProductVariantsAuth.update), controller.update);
    router.delete('/:id', ...auth(ProductVariantsAuth.delete), controller.delete);

    app.use('/api/v1/product-variants', router);
};
