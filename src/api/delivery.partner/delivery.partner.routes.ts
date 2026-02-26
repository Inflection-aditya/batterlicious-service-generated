import express from 'express';
import {
    DeliveryPartnerController
} from './delivery.partner.controller';
import { auth } from '../../auth/auth.handler';
import { DeliveryPartnerAuth } from './delivery.partner.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new DeliveryPartnerController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(DeliveryPartnerAuth.create), controller.create);
    router.get('/search', ...auth(DeliveryPartnerAuth.search), controller.search);
    router.get('/:id', ...auth(DeliveryPartnerAuth.getById), controller.getById);
    router.put('/:id', ...auth(DeliveryPartnerAuth.update), controller.update);
    router.delete('/:id', ...auth(DeliveryPartnerAuth.delete), controller.delete);

    app.use('/api/v1/delivery-partners', router);
};
