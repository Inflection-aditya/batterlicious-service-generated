import express from 'express';
import {
    UserNotificationController
} from './user.notification.controller';
import { auth } from '../../auth/auth.handler';
import { UserNotificationAuth } from './user.notification.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new UserNotificationController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(UserNotificationAuth.create), controller.create);
    router.get('/search', ...auth(UserNotificationAuth.search), controller.search);
    router.get('/:id', ...auth(UserNotificationAuth.getById), controller.getById);
    router.put('/:id', ...auth(UserNotificationAuth.update), controller.update);
    router.delete('/:id', ...auth(UserNotificationAuth.delete), controller.delete);

    app.use('/api/v1/user-notifications', router);
};
