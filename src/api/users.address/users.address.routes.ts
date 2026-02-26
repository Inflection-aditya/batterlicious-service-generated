import express from 'express';
import {
    UsersAddressController
} from './users.address.controller';
import { auth } from '../../auth/auth.handler';
import { UsersAddressAuth } from './users.address.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new UsersAddressController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(UsersAddressAuth.create), controller.create);
    router.get('/search', ...auth(UsersAddressAuth.search), controller.search);
    router.get('/:id', ...auth(UsersAddressAuth.getById), controller.getById);
    router.put('/:id', ...auth(UsersAddressAuth.update), controller.update);
    router.delete('/:id', ...auth(UsersAddressAuth.delete), controller.delete);

    app.use('/api/v1/users-addresses', router);
};
