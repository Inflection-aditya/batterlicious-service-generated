import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    SubscriptionPlanCreateModel, 
    SubscriptionPlanUpdateModel, 
    SubscriptionPlanSearchFilters 
} from '../../domain.types/subscription.plan.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class SubscriptionPlanValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<SubscriptionPlanCreateModel> => {
        try {
            const subscription_plans = joi.object({
                                PlanName: joi.string().max(64).min(0).required(),
                Description: joi.string().max(64).min(0).required(),
                Duration: joi.number().integer().required(),
                PricePerDay: joi.number().required(),
                TotalPrice: joi.number().required()
            });
            await subscription_plans.validateAsync(request.body);
            const model: SubscriptionPlanCreateModel = {
                            PlanName: request.body.PlanName ? request.body.PlanName : null,
            Description: request.body.Description ? request.body.Description : null,
            Duration: request.body.Duration ? request.body.Duration : null,
            PricePerDay: request.body.PricePerDay ? request.body.PricePerDay : null,
            TotalPrice: request.body.TotalPrice ? request.body.TotalPrice : null,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<SubscriptionPlanUpdateModel> => {
        try {
            const subscription_plans = joi.object({
                                PlanName: joi.string().max(64).min(0).optional(),
                Description: joi.string().max(64).min(0).optional(),
                Duration: joi.number().integer().optional(),
                PricePerDay: joi.number().optional(),
                TotalPrice: joi.number().optional()
            });
            await subscription_plans.validateAsync(request.body);
            
            const model: SubscriptionPlanUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'PlanName')) {
                model.PlanName = request.body.PlanName;
            }
            if (TypeUtils.hasProperty(request.body, 'Description')) {
                model.Description = request.body.Description;
            }
            if (TypeUtils.hasProperty(request.body, 'Duration')) {
                model.Duration = request.body.Duration;
            }
            if (TypeUtils.hasProperty(request.body, 'PricePerDay')) {
                model.PricePerDay = request.body.PricePerDay;
            }
            if (TypeUtils.hasProperty(request.body, 'TotalPrice')) {
                model.TotalPrice = request.body.TotalPrice;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<SubscriptionPlanSearchFilters> => {
        try {
            const subscription_plans = joi.object({
                                planName: joi.string().max(64).min(0).optional(),
                description: joi.string().max(64).min(0).optional(),
                duration: joi.number().integer().optional(),
                pricePerDay: joi.number().optional(),
                totalPrice: joi.number().optional()
            });
            await subscription_plans.validateAsync(request.query);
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

    private getSearchFilters = (query): SubscriptionPlanSearchFilters => {

        var filters = {};

        
        var planName = query.planName ? query.planName : null;
        if (planName != null) {
             filters['PlanName'] = planName;
        }
        var description = query.description ? query.description : null;
        if (description != null) {
             filters['Description'] = description;
        }
        var duration = query.duration ? query.duration : null;
        if (duration != null) {
             filters['Duration'] = duration;
        }
        var pricePerDay = query.pricePerDay ? query.pricePerDay : null;
        if (pricePerDay != null) {
             filters['PricePerDay'] = pricePerDay;
        }
        var totalPrice = query.totalPrice ? query.totalPrice : null;
        if (totalPrice != null) {
             filters['TotalPrice'] = totalPrice;
        }

        return filters;
    };

}
