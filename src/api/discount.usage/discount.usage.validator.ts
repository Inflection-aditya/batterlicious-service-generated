import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    DiscountUsageCreateModel, 
    DiscountUsageUpdateModel, 
    DiscountUsageSearchFilters 
} from '../../domain.types/discount.usage.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class DiscountUsageValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<DiscountUsageCreateModel> => {
        try {
            const discount_usages = joi.object({
                                DiscountAmount: joi.number().required(),
                UsedAt: joi.date().iso().required(),
                DiscountsId: joi.string().uuid().required(),
                OrderId: joi.string().uuid().required()
            });
            await discount_usages.validateAsync(request.body);
            const model: DiscountUsageCreateModel = {
                            DiscountAmount: request.body.DiscountAmount ? request.body.DiscountAmount : null,
            UsedAt: request.body.UsedAt ? request.body.UsedAt : null,
            DiscountsId: request.body.DiscountsId,
            OrderId: request.body.OrderId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<DiscountUsageUpdateModel> => {
        try {
            const discount_usages = joi.object({
                                DiscountAmount: joi.number().optional(),
                UsedAt: joi.date().iso().optional(),
                DiscountsId: joi.string().uuid().optional(),
                OrderId: joi.string().uuid().optional()
            });
            await discount_usages.validateAsync(request.body);
            
            const model: DiscountUsageUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'DiscountAmount')) {
                model.DiscountAmount = request.body.DiscountAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'UsedAt')) {
                model.UsedAt = request.body.UsedAt;
            }
            if (TypeUtils.hasProperty(request.body, 'DiscountsId')) {
                model.DiscountsId = request.body.DiscountsId;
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
        : Promise<DiscountUsageSearchFilters> => {
        try {
            const discount_usages = joi.object({
                                discountAmount: joi.number().optional(),
                usedAt: joi.date().iso().optional(),
                discountsId: joi.string().uuid().optional(),
                orderId: joi.string().uuid().optional()
            });
            await discount_usages.validateAsync(request.query);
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

    private getSearchFilters = (query): DiscountUsageSearchFilters => {

        var filters = {};

        
        var discountAmount = query.discountAmount ? query.discountAmount : null;
        if (discountAmount != null) {
             filters['DiscountAmount'] = discountAmount;
        }
        var usedAt = query.usedAt ? query.usedAt : null;
        if (usedAt != null) {
             filters['UsedAt'] = usedAt;
        }
        var discountsId = query.discountsId ? query.discountsId : null;
        if (discountsId != null) {
             filters['DiscountsId'] = discountsId;
        }
        var orderId = query.orderId ? query.orderId : null;
        if (orderId != null) {
             filters['OrderId'] = orderId;
        }

        return filters;
    };

}
