import express from 'express';
import {
    UserReviewsController
} from './user.reviews.controller';
import { auth } from '../../auth/auth.handler';
import { UserReviewsAuth } from './user.reviews.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new UserReviewsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(UserReviewsAuth.create), controller.create);
    router.get('/search', ...auth(UserReviewsAuth.search), controller.search);
    router.get('/:id', ...auth(UserReviewsAuth.getById), controller.getById);
    router.put('/:id', ...auth(UserReviewsAuth.update), controller.update);
    router.delete('/:id', ...auth(UserReviewsAuth.delete), controller.delete);

    app.use('/api/v1/user-reviews', router);
};
