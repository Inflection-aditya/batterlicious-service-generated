import express from 'express';
import {
    ShoppingcartController
} from './shoppingcart.controller';
import { auth } from '../../auth/auth.handler';
import { ShoppingcartAuth } from './shoppingcart.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new ShoppingcartController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(ShoppingcartAuth.create), controller.create);
    router.get('/search', ...auth(ShoppingcartAuth.search), controller.search);
    router.get('/:id', ...auth(ShoppingcartAuth.getById), controller.getById);
    router.put('/:id', ...auth(ShoppingcartAuth.update), controller.update);
    router.delete('/:id', ...auth(ShoppingcartAuth.delete), controller.delete);

    app.use('/api/v1/shoppingcarts', router);
};
