import express from 'express';
import {
    SubscriptionPlanController
} from './subscription.plan.controller';
import { auth } from '../../auth/auth.handler';
import { SubscriptionPlanAuth } from './subscription.plan.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new SubscriptionPlanController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(SubscriptionPlanAuth.create), controller.create);
    router.get('/search', ...auth(SubscriptionPlanAuth.search), controller.search);
    router.get('/:id', ...auth(SubscriptionPlanAuth.getById), controller.getById);
    router.put('/:id', ...auth(SubscriptionPlanAuth.update), controller.update);
    router.delete('/:id', ...auth(SubscriptionPlanAuth.delete), controller.delete);

    app.use('/api/v1/subscription-plans', router);
};
