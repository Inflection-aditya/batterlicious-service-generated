import express from 'express';
import {
    VendorsController
} from './vendors.controller';
import { auth } from '../../auth/auth.handler';
import { VendorsAuth } from './vendors.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new VendorsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(VendorsAuth.create), controller.create);
    router.get('/search', ...auth(VendorsAuth.search), controller.search);
    router.get('/:id', ...auth(VendorsAuth.getById), controller.getById);
    router.put('/:id', ...auth(VendorsAuth.update), controller.update);
    router.delete('/:id', ...auth(VendorsAuth.delete), controller.delete);

    app.use('/api/v1/vendors', router);
};
