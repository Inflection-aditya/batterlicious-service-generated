import express from 'express';
import {
    OtpVerificationController
} from './otp.verification.controller';
import { auth } from '../../auth/auth.handler';
import { OtpVerificationAuth } from './otp.verification.auth';

///////////////////////////////////////////////////////////////////////////////////

export const register = (app: express.Application): void => {

    const router = express.Router();
    const controller = new OtpVerificationController();

    // Use the new auth() middleware pattern
    router.post('/', ...auth(OtpVerificationAuth.create), controller.create);
    router.get('/search', ...auth(OtpVerificationAuth.search), controller.search);
    router.get('/:id', ...auth(OtpVerificationAuth.getById), controller.getById);
    router.put('/:id', ...auth(OtpVerificationAuth.update), controller.update);
    router.delete('/:id', ...auth(OtpVerificationAuth.delete), controller.delete);

    app.use('/api/v1/otp-verifications', router);
};
