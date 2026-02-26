import express from 'express';
import {
    UserWalletsController
} from './user.wallets.controller';
import { auth } from '../../auth/auth.handler';
import { UserWalletsAuth } from './user.wallets.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new UserWalletsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(UserWalletsAuth.create), controller.create);
    router.get('/search', ...auth(UserWalletsAuth.search), controller.search);
    router.get('/:id', ...auth(UserWalletsAuth.getById), controller.getById);
    router.put('/:id', ...auth(UserWalletsAuth.update), controller.update);
    router.delete('/:id', ...auth(UserWalletsAuth.delete), controller.delete);

    app.use('/api/v1/user-wallets', router);
};
