import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    WalletTransactionsCreateModel, 
    WalletTransactionsUpdateModel, 
    WalletTransactionsSearchFilters 
} from '../../domain.types/wallet.transactions.types';
import { TransactionType } from '../../domain.types/enums/transaction.type.enum';
import { PaymentMethod } from '../../domain.types/enums/payment.method.enum';
import { PaymentStatus } from '../../domain.types/enums/payment.status.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class WalletTransactionsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<WalletTransactionsCreateModel> => {
        try {
            const wallet_transactions = joi.object({
                                TransactionType: joi.string().valid(...Object.values(TransactionType)).required(),
                Amount: joi.number().required(),
                Description: joi.any().required(),
                ReferenceOrderId: joi.string().max(64).min(0).required(),
                PaymentMethod: joi.string().valid(...Object.values(PaymentMethod)).required(),
                TransactionStatus: joi.string().valid(...Object.values(PaymentStatus)).required(),
                UserWalletsId: joi.string().uuid().required(),
                OrderId: joi.string().uuid().required()
            });
            await wallet_transactions.validateAsync(request.body);
            const model: WalletTransactionsCreateModel = {
                            TransactionType: request.body.TransactionType ? request.body.TransactionType : null,
            Amount: request.body.Amount ? request.body.Amount : null,
            Description: request.body.Description ? request.body.Description : null,
            ReferenceOrderId: request.body.ReferenceOrderId ? request.body.ReferenceOrderId : null,
            PaymentMethod: request.body.PaymentMethod ? request.body.PaymentMethod : null,
            TransactionStatus: request.body.TransactionStatus ? request.body.TransactionStatus : null,
            UserWalletsId: request.body.UserWalletsId,
            OrderId: request.body.OrderId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<WalletTransactionsUpdateModel> => {
        try {
            const wallet_transactions = joi.object({
                                TransactionType: joi.string().valid(...Object.values(TransactionType)).optional(),
                Amount: joi.number().optional(),
                Description: joi.any().optional(),
                ReferenceOrderId: joi.string().max(64).min(0).optional(),
                PaymentMethod: joi.string().valid(...Object.values(PaymentMethod)).optional(),
                TransactionStatus: joi.string().valid(...Object.values(PaymentStatus)).optional(),
                UserWalletsId: joi.string().uuid().optional(),
                OrderId: joi.string().uuid().optional()
            });
            await wallet_transactions.validateAsync(request.body);
            
            const model: WalletTransactionsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'TransactionType')) {
                model.TransactionType = request.body.TransactionType;
            }
            if (TypeUtils.hasProperty(request.body, 'Amount')) {
                model.Amount = request.body.Amount;
            }
            if (TypeUtils.hasProperty(request.body, 'Description')) {
                model.Description = request.body.Description;
            }
            if (TypeUtils.hasProperty(request.body, 'ReferenceOrderId')) {
                model.ReferenceOrderId = request.body.ReferenceOrderId;
            }
            if (TypeUtils.hasProperty(request.body, 'PaymentMethod')) {
                model.PaymentMethod = request.body.PaymentMethod;
            }
            if (TypeUtils.hasProperty(request.body, 'TransactionStatus')) {
                model.TransactionStatus = request.body.TransactionStatus;
            }
            if (TypeUtils.hasProperty(request.body, 'UserWalletsId')) {
                model.UserWalletsId = request.body.UserWalletsId;
            }
            if (TypeUtils.hasProperty(request.body, 'OrderId')) {
                model.OrderId = request.body.OrderId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<WalletTransactionsSearchFilters> => {
        try {
            const wallet_transactions = joi.object({
                                transactionType: joi.string().valid(...Object.values(TransactionType)).optional(),
                amount: joi.number().optional(),
                description: joi.any().optional(),
                referenceOrderId: joi.string().max(64).min(0).optional(),
                paymentMethod: joi.string().valid(...Object.values(PaymentMethod)).optional(),
                transactionStatus: joi.string().valid(...Object.values(PaymentStatus)).optional(),
                userWalletsId: joi.string().uuid().optional(),
                orderId: joi.string().uuid().optional()
            });
            await wallet_transactions.validateAsync(request.query);
            const filters = this.getSearchFilters(request.query);
            const baseFilters = await this.getBaseSearchFilters(request);
            return {
                ...baseFilters,
                ...filters
            };
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    private getSearchFilters = (query): WalletTransactionsSearchFilters => {

        var filters = {};

        
        var transactionType = query.transactionType ? query.transactionType : null;
        if (transactionType != null) {
             filters['TransactionType'] = transactionType;
        }
        var amount = query.amount ? query.amount : null;
        if (amount != null) {
             filters['Amount'] = amount;
        }
        var description = query.description ? query.description : null;
        if (description != null) {
             filters['Description'] = description;
        }
        var referenceOrderId = query.referenceOrderId ? query.referenceOrderId : null;
        if (referenceOrderId != null) {
             filters['ReferenceOrderId'] = referenceOrderId;
        }
        var paymentMethod = query.paymentMethod ? query.paymentMethod : null;
        if (paymentMethod != null) {
             filters['PaymentMethod'] = paymentMethod;
        }
        var transactionStatus = query.transactionStatus ? query.transactionStatus : null;
        if (transactionStatus != null) {
             filters['TransactionStatus'] = transactionStatus;
        }
        var userWalletsId = query.userWalletsId ? query.userWalletsId : null;
        if (userWalletsId != null) {
             filters['UserWalletsId'] = userWalletsId;
        }
        var orderId = query.orderId ? query.orderId : null;
        if (orderId != null) {
             filters['OrderId'] = orderId;
        }

        return filters;
    };

}
