import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    UserSubscriptionCreateModel, 
    UserSubscriptionUpdateModel, 
    UserSubscriptionSearchFilters 
} from '../../domain.types/user.subscription.types';
import { Status } from '../../domain.types/enums/status.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class UserSubscriptionValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<UserSubscriptionCreateModel> => {
        try {
            const user_subscriptions = joi.object({
                                UserId: joi.string().uuid().required(),
                DeliveryTime: joi.date().iso().required(),
                Status: joi.string().valid(...Object.values(Status)).required(),
                StartDate: joi.date().iso().required(),
                EndDate: joi.string().max(64).min(0).required(),
                SubscriptionName: joi.string().max(64).min(0).required(),
                TotalAmount: joi.number().required(),
                UsersAddressId: joi.string().uuid().required(),
                SubscriptionPlanId: joi.string().uuid().required()
            });
            await user_subscriptions.validateAsync(request.body);
            const model: UserSubscriptionCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            DeliveryTime: request.body.DeliveryTime ? request.body.DeliveryTime : null,
            Status: request.body.Status ? request.body.Status : "active",
            StartDate: request.body.StartDate ? request.body.StartDate : null,
            EndDate: request.body.EndDate ? request.body.EndDate : null,
            SubscriptionName: request.body.SubscriptionName ? request.body.SubscriptionName : null,
            TotalAmount: request.body.TotalAmount ? request.body.TotalAmount : null,
            UsersAddressId: request.body.UsersAddressId,
            SubscriptionPlanId: request.body.SubscriptionPlanId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<UserSubscriptionUpdateModel> => {
        try {
            const user_subscriptions = joi.object({
                                UserId: joi.string().uuid().optional(),
                DeliveryTime: joi.date().iso().optional(),
                Status: joi.string().valid(...Object.values(Status)).optional(),
                StartDate: joi.date().iso().optional(),
                EndDate: joi.string().max(64).min(0).optional(),
                SubscriptionName: joi.string().max(64).min(0).optional(),
                TotalAmount: joi.number().optional(),
                UsersAddressId: joi.string().uuid().optional(),
                SubscriptionPlanId: joi.string().uuid().optional()
            });
            await user_subscriptions.validateAsync(request.body);
            
            const model: UserSubscriptionUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'DeliveryTime')) {
                model.DeliveryTime = request.body.DeliveryTime;
            }
            if (TypeUtils.hasProperty(request.body, 'Status')) {
                model.Status = request.body.Status;
            }
            if (TypeUtils.hasProperty(request.body, 'StartDate')) {
                model.StartDate = request.body.StartDate;
            }
            if (TypeUtils.hasProperty(request.body, 'EndDate')) {
                model.EndDate = request.body.EndDate;
            }
            if (TypeUtils.hasProperty(request.body, 'SubscriptionName')) {
                model.SubscriptionName = request.body.SubscriptionName;
            }
            if (TypeUtils.hasProperty(request.body, 'TotalAmount')) {
                model.TotalAmount = request.body.TotalAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'UsersAddressId')) {
                model.UsersAddressId = request.body.UsersAddressId;
            }
            if (TypeUtils.hasProperty(request.body, 'SubscriptionPlanId')) {
                model.SubscriptionPlanId = request.body.SubscriptionPlanId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<UserSubscriptionSearchFilters> => {
        try {
            const user_subscriptions = joi.object({
                                userId: joi.string().uuid().optional(),
                deliveryTime: joi.date().iso().optional(),
                status: joi.string().valid(...Object.values(Status)).optional(),
                startDate: joi.date().iso().optional(),
                endDate: joi.string().max(64).min(0).optional(),
                subscriptionName: joi.string().max(64).min(0).optional(),
                totalAmount: joi.number().optional(),
                usersAddressId: joi.string().uuid().optional(),
                subscriptionPlanId: joi.string().uuid().optional()
            });
            await user_subscriptions.validateAsync(request.query);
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

    private getSearchFilters = (query): UserSubscriptionSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var deliveryTime = query.deliveryTime ? query.deliveryTime : null;
        if (deliveryTime != null) {
             filters['DeliveryTime'] = deliveryTime;
        }
        var status = query.status ? query.status : null;
        if (status != null) {
             filters['Status'] = status;
        }
        var startDate = query.startDate ? query.startDate : null;
        if (startDate != null) {
             filters['StartDate'] = startDate;
        }
        var endDate = query.endDate ? query.endDate : null;
        if (endDate != null) {
             filters['EndDate'] = endDate;
        }
        var subscriptionName = query.subscriptionName ? query.subscriptionName : null;
        if (subscriptionName != null) {
             filters['SubscriptionName'] = subscriptionName;
        }
        var totalAmount = query.totalAmount ? query.totalAmount : null;
        if (totalAmount != null) {
             filters['TotalAmount'] = totalAmount;
        }
        var usersAddressId = query.usersAddressId ? query.usersAddressId : null;
        if (usersAddressId != null) {
             filters['UsersAddressId'] = usersAddressId;
        }
        var subscriptionPlanId = query.subscriptionPlanId ? query.subscriptionPlanId : null;
        if (subscriptionPlanId != null) {
             filters['SubscriptionPlanId'] = subscriptionPlanId;
        }

        return filters;
    };

}
