import express from 'express';
import {
    InventoryController
} from './inventory.controller';
import { auth } from '../../auth/auth.handler';
import { InventoryAuth } from './inventory.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new InventoryController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(InventoryAuth.create), controller.create);
    router.get('/search', ...auth(InventoryAuth.search), controller.search);
    router.get('/:id', ...auth(InventoryAuth.getById), controller.getById);
    router.put('/:id', ...auth(InventoryAuth.update), controller.update);
    router.delete('/:id', ...auth(InventoryAuth.delete), controller.delete);

    app.use('/api/v1/inventories', router);
};
