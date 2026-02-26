import express from 'express';
import {
    OrderHistoryController
} from './order.history.controller';
import { auth } from '../../auth/auth.handler';
import { OrderHistoryAuth } from './order.history.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new OrderHistoryController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(OrderHistoryAuth.create), controller.create);
    router.get('/search', ...auth(OrderHistoryAuth.search), controller.search);
    router.get('/:id', ...auth(OrderHistoryAuth.getById), controller.getById);
    router.put('/:id', ...auth(OrderHistoryAuth.update), controller.update);
    router.delete('/:id', ...auth(OrderHistoryAuth.delete), controller.delete);

    app.use('/api/v1/order-histories', router);
};
