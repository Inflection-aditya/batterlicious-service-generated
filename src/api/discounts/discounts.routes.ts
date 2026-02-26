import express from 'express';
import {
    DiscountsController
} from './discounts.controller';
import { auth } from '../../auth/auth.handler';
import { DiscountsAuth } from './discounts.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new DiscountsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(DiscountsAuth.create), controller.create);
    router.get('/search', ...auth(DiscountsAuth.search), controller.search);
    router.get('/:id', ...auth(DiscountsAuth.getById), controller.getById);
    router.put('/:id', ...auth(DiscountsAuth.update), controller.update);
    router.delete('/:id', ...auth(DiscountsAuth.delete), controller.delete);

    app.use('/api/v1/discounts', router);
};
