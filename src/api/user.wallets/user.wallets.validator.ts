import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    UserWalletsCreateModel, 
    UserWalletsUpdateModel, 
    UserWalletsSearchFilters 
} from '../../domain.types/user.wallets.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class UserWalletsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<UserWalletsCreateModel> => {
        try {
            const user_wallets = joi.object({
                                UserId: joi.string().uuid().required(),
                Balance: joi.number().required()
            });
            await user_wallets.validateAsync(request.body);
            const model: UserWalletsCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            Balance: request.body.Balance ? request.body.Balance : 0.00,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<UserWalletsUpdateModel> => {
        try {
            const user_wallets = joi.object({
                                UserId: joi.string().uuid().optional(),
                Balance: joi.number().optional()
            });
            await user_wallets.validateAsync(request.body);
            
            const model: UserWalletsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'Balance')) {
                model.Balance = request.body.Balance;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<UserWalletsSearchFilters> => {
        try {
            const user_wallets = joi.object({
                                userId: joi.string().uuid().optional(),
                balance: joi.number().optional()
            });
            await user_wallets.validateAsync(request.query);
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

    private getSearchFilters = (query): UserWalletsSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var balance = query.balance ? query.balance : null;
        if (balance != null) {
             filters['Balance'] = balance;
        }

        return filters;
    };

}
