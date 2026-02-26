import express from 'express';
import {
    DeliveryChargesController
} from './delivery.charges.controller';
import { auth } from '../../auth/auth.handler';
import { DeliveryChargesAuth } from './delivery.charges.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new DeliveryChargesController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(DeliveryChargesAuth.create), controller.create);
    router.get('/search', ...auth(DeliveryChargesAuth.search), controller.search);
    router.get('/:id', ...auth(DeliveryChargesAuth.getById), controller.getById);
    router.put('/:id', ...auth(DeliveryChargesAuth.update), controller.update);
    router.delete('/:id', ...auth(DeliveryChargesAuth.delete), controller.delete);

    app.use('/api/v1/delivery-charges', router);
};
