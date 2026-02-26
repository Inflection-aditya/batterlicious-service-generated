import express from 'express';
import {
    DiscountUsageController
} from './discount.usage.controller';
import { auth } from '../../auth/auth.handler';
import { DiscountUsageAuth } from './discount.usage.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new DiscountUsageController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(DiscountUsageAuth.create), controller.create);
    router.get('/search', ...auth(DiscountUsageAuth.search), controller.search);
    router.get('/:id', ...auth(DiscountUsageAuth.getById), controller.getById);
    router.put('/:id', ...auth(DiscountUsageAuth.update), controller.update);
    router.delete('/:id', ...auth(DiscountUsageAuth.delete), controller.delete);

    app.use('/api/v1/discount-usages', router);
};
