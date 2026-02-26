import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    OrderDeliverySlotsCreateModel, 
    OrderDeliverySlotsUpdateModel, 
    OrderDeliverySlotsSearchFilters 
} from '../../domain.types/order.delivery.slots.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class OrderDeliverySlotsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<OrderDeliverySlotsCreateModel> => {
        try {
            const order_delivery_slots = joi.object({
                                BookedAt: joi.date().iso().required(),
                DeliverySlotsId: joi.string().uuid().required()
            });
            await order_delivery_slots.validateAsync(request.body);
            const model: OrderDeliverySlotsCreateModel = {
                            BookedAt: request.body.BookedAt ? request.body.BookedAt : null,
            DeliverySlotsId: request.body.DeliverySlotsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<OrderDeliverySlotsUpdateModel> => {
        try {
            const order_delivery_slots = joi.object({
                                BookedAt: joi.date().iso().optional(),
                DeliverySlotsId: joi.string().uuid().optional()
            });
            await order_delivery_slots.validateAsync(request.body);
            
            const model: OrderDeliverySlotsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'BookedAt')) {
                model.BookedAt = request.body.BookedAt;
            }
            if (TypeUtils.hasProperty(request.body, 'DeliverySlotsId')) {
                model.DeliverySlotsId = request.body.DeliverySlotsId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<OrderDeliverySlotsSearchFilters> => {
        try {
            const order_delivery_slots = joi.object({
                                bookedAt: joi.date().iso().optional(),
                deliverySlotsId: joi.string().uuid().optional()
            });
            await order_delivery_slots.validateAsync(request.query);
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

    private getSearchFilters = (query): OrderDeliverySlotsSearchFilters => {

        var filters = {};

        
        var bookedAt = query.bookedAt ? query.bookedAt : null;
        if (bookedAt != null) {
             filters['BookedAt'] = bookedAt;
        }
        var deliverySlotsId = query.deliverySlotsId ? query.deliverySlotsId : null;
        if (deliverySlotsId != null) {
             filters['DeliverySlotsId'] = deliverySlotsId;
        }

        return filters;
    };

}
