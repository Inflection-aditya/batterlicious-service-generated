import express from 'express';
import {
    DeliverySlotsController
} from './delivery.slots.controller';
import { auth } from '../../auth/auth.handler';
import { DeliverySlotsAuth } from './delivery.slots.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new DeliverySlotsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(DeliverySlotsAuth.create), controller.create);
    router.get('/search', ...auth(DeliverySlotsAuth.search), controller.search);
    router.get('/:id', ...auth(DeliverySlotsAuth.getById), controller.getById);
    router.put('/:id', ...auth(DeliverySlotsAuth.update), controller.update);
    router.delete('/:id', ...auth(DeliverySlotsAuth.delete), controller.delete);

    app.use('/api/v1/delivery-slots', router);
};
