import express from 'express';
import {
    UserSubscriptionController
} from './user.subscription.controller';
import { auth } from '../../auth/auth.handler';
import { UserSubscriptionAuth } from './user.subscription.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new UserSubscriptionController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(UserSubscriptionAuth.create), controller.create);
    router.get('/search', ...auth(UserSubscriptionAuth.search), controller.search);
    router.get('/:id', ...auth(UserSubscriptionAuth.getById), controller.getById);
    router.put('/:id', ...auth(UserSubscriptionAuth.update), controller.update);
    router.delete('/:id', ...auth(UserSubscriptionAuth.delete), controller.delete);

    app.use('/api/v1/user-subscriptions', router);
};
