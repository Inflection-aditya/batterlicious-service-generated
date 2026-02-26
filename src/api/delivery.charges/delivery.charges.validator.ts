import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    DeliveryChargesCreateModel, 
    DeliveryChargesUpdateModel, 
    DeliveryChargesSearchFilters 
} from '../../domain.types/delivery.charges.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class DeliveryChargesValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<DeliveryChargesCreateModel> => {
        try {
            const delivery_charges = joi.object({
                                ServiceType: joi.string().max(64).min(0).required(),
                MinDistance: joi.number().integer().required(),
                MaxDistance: joi.number().integer().required(),
                BaseCharge: joi.number().required(),
                PerKmCharge: joi.number().required()
            });
            await delivery_charges.validateAsync(request.body);
            const model: DeliveryChargesCreateModel = {
                            ServiceType: request.body.ServiceType ? request.body.ServiceType : null,
            MinDistance: request.body.MinDistance ? request.body.MinDistance : 0,
            MaxDistance: request.body.MaxDistance ? request.body.MaxDistance : null,
            BaseCharge: request.body.BaseCharge ? request.body.BaseCharge : null,
            PerKmCharge: request.body.PerKmCharge ? request.body.PerKmCharge : null,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<DeliveryChargesUpdateModel> => {
        try {
            const delivery_charges = joi.object({
                                ServiceType: joi.string().max(64).min(0).optional(),
                MinDistance: joi.number().integer().optional(),
                MaxDistance: joi.number().integer().optional(),
                BaseCharge: joi.number().optional(),
                PerKmCharge: joi.number().optional()
            });
            await delivery_charges.validateAsync(request.body);
            
            const model: DeliveryChargesUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'ServiceType')) {
                model.ServiceType = request.body.ServiceType;
            }
            if (TypeUtils.hasProperty(request.body, 'MinDistance')) {
                model.MinDistance = request.body.MinDistance;
            }
            if (TypeUtils.hasProperty(request.body, 'MaxDistance')) {
                model.MaxDistance = request.body.MaxDistance;
            }
            if (TypeUtils.hasProperty(request.body, 'BaseCharge')) {
                model.BaseCharge = request.body.BaseCharge;
            }
            if (TypeUtils.hasProperty(request.body, 'PerKmCharge')) {
                model.PerKmCharge = request.body.PerKmCharge;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<DeliveryChargesSearchFilters> => {
        try {
            const delivery_charges = joi.object({
                                serviceType: joi.string().max(64).min(0).optional(),
                minDistance: joi.number().integer().optional(),
                maxDistance: joi.number().integer().optional(),
                baseCharge: joi.number().optional(),
                perKmCharge: joi.number().optional()
            });
            await delivery_charges.validateAsync(request.query);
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

    private getSearchFilters = (query): DeliveryChargesSearchFilters => {

        var filters = {};

        
        var serviceType = query.serviceType ? query.serviceType : null;
        if (serviceType != null) {
             filters['ServiceType'] = serviceType;
        }
        var minDistance = query.minDistance ? query.minDistance : null;
        if (minDistance != null) {
             filters['MinDistance'] = minDistance;
        }
        var maxDistance = query.maxDistance ? query.maxDistance : null;
        if (maxDistance != null) {
             filters['MaxDistance'] = maxDistance;
        }
        var baseCharge = query.baseCharge ? query.baseCharge : null;
        if (baseCharge != null) {
             filters['BaseCharge'] = baseCharge;
        }
        var perKmCharge = query.perKmCharge ? query.perKmCharge : null;
        if (perKmCharge != null) {
             filters['PerKmCharge'] = perKmCharge;
        }

        return filters;
    };

}
