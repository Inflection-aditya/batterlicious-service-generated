import express from 'express';
import {
    OrderItemsController
} from './order.items.controller';
import { auth } from '../../auth/auth.handler';
import { OrderItemsAuth } from './order.items.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new OrderItemsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(OrderItemsAuth.create), controller.create);
    router.get('/search', ...auth(OrderItemsAuth.search), controller.search);
    router.get('/:id', ...auth(OrderItemsAuth.getById), controller.getById);
    router.put('/:id', ...auth(OrderItemsAuth.update), controller.update);
    router.delete('/:id', ...auth(OrderItemsAuth.delete), controller.delete);

    app.use('/api/v1/order-items', router);
};
