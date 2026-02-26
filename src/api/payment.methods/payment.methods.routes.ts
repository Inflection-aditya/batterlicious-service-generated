import express from 'express';
import {
    PaymentMethodsController
} from './payment.methods.controller';
import { auth } from '../../auth/auth.handler';
import { PaymentMethodsAuth } from './payment.methods.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new PaymentMethodsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(PaymentMethodsAuth.create), controller.create);
    router.get('/search', ...auth(PaymentMethodsAuth.search), controller.search);
    router.get('/:id', ...auth(PaymentMethodsAuth.getById), controller.getById);
    router.put('/:id', ...auth(PaymentMethodsAuth.update), controller.update);
    router.delete('/:id', ...auth(PaymentMethodsAuth.delete), controller.delete);

    app.use('/api/v1/payment-methods', router);
};
