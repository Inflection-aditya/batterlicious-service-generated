import express from 'express';
import {
    WalletTransactionsController
} from './wallet.transactions.controller';
import { auth } from '../../auth/auth.handler';
import { WalletTransactionsAuth } from './wallet.transactions.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new WalletTransactionsController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(WalletTransactionsAuth.create), controller.create);
    router.get('/search', ...auth(WalletTransactionsAuth.search), controller.search);
    router.get('/:id', ...auth(WalletTransactionsAuth.getById), controller.getById);
    router.put('/:id', ...auth(WalletTransactionsAuth.update), controller.update);
    router.delete('/:id', ...auth(WalletTransactionsAuth.delete), controller.delete);

    app.use('/api/v1/wallet-transactions', router);
};
