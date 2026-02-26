import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    PaymentMethodsCreateModel, 
    PaymentMethodsUpdateModel, 
    PaymentMethodsSearchFilters 
} from '../../domain.types/payment.methods.types';
import { PaymentMethod } from '../../domain.types/enums/payment.method.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class PaymentMethodsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<PaymentMethodsCreateModel> => {
        try {
            const payment_methods = joi.object({
                                UserId: joi.string().uuid().required(),
                MethodType: joi.string().valid(...Object.values(PaymentMethod)).required(),
                MethodName: joi.string().max(64).min(0).required(),
                IsDefualt: joi.boolean().required(),
                IsActive: joi.boolean().required()
            });
            await payment_methods.validateAsync(request.body);
            const model: PaymentMethodsCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            MethodType: request.body.MethodType ? request.body.MethodType : null,
            MethodName: request.body.MethodName ? request.body.MethodName : null,
            IsDefualt: request.body.IsDefualt ? request.body.IsDefualt : false,
            IsActive: request.body.IsActive ? request.body.IsActive : true,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<PaymentMethodsUpdateModel> => {
        try {
            const payment_methods = joi.object({
                                UserId: joi.string().uuid().optional(),
                MethodType: joi.string().valid(...Object.values(PaymentMethod)).optional(),
                MethodName: joi.string().max(64).min(0).optional(),
                IsDefualt: joi.boolean().optional(),
                IsActive: joi.boolean().optional()
            });
            await payment_methods.validateAsync(request.body);
            
            const model: PaymentMethodsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'MethodType')) {
                model.MethodType = request.body.MethodType;
            }
            if (TypeUtils.hasProperty(request.body, 'MethodName')) {
                model.MethodName = request.body.MethodName;
            }
            if (TypeUtils.hasProperty(request.body, 'IsDefualt')) {
                model.IsDefualt = request.body.IsDefualt;
            }
            if (TypeUtils.hasProperty(request.body, 'IsActive')) {
                model.IsActive = request.body.IsActive;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<PaymentMethodsSearchFilters> => {
        try {
            const payment_methods = joi.object({
                                userId: joi.string().uuid().optional(),
                methodType: joi.string().valid(...Object.values(PaymentMethod)).optional(),
                methodName: joi.string().max(64).min(0).optional(),
                isDefualt: joi.boolean().optional(),
                isActive: joi.boolean().optional()
            });
            await payment_methods.validateAsync(request.query);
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

    private getSearchFilters = (query): PaymentMethodsSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var methodType = query.methodType ? query.methodType : null;
        if (methodType != null) {
             filters['MethodType'] = methodType;
        }
        var methodName = query.methodName ? query.methodName : null;
        if (methodName != null) {
             filters['MethodName'] = methodName;
        }
        var isDefualt = query.isDefualt ? query.isDefualt : null;
        if (isDefualt != null) {
             filters['IsDefualt'] = isDefualt;
        }
        var isActive = query.isActive ? query.isActive : null;
        if (isActive != null) {
             filters['IsActive'] = isActive;
        }

        return filters;
    };

}
