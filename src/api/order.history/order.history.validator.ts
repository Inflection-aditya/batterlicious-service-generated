import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    OrderHistoryCreateModel, 
    OrderHistoryUpdateModel, 
    OrderHistorySearchFilters 
} from '../../domain.types/order.history.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class OrderHistoryValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<OrderHistoryCreateModel> => {
        try {
            const order_histories = joi.object({
                                Status: joi.string().max(64).min(0).required(),
                PreviousStatus: joi.string().max(64).min(0).required(),
                StatusNote: joi.string().max(64).min(0).required(),
                UpdatedBy: joi.string().max(64).min(0).required(),
                OrderId: joi.string().uuid().required()
            });
            await order_histories.validateAsync(request.body);
            const model: OrderHistoryCreateModel = {
                            Status: request.body.Status ? request.body.Status : null,
            PreviousStatus: request.body.PreviousStatus ? request.body.PreviousStatus : null,
            StatusNote: request.body.StatusNote ? request.body.StatusNote : null,
            UpdatedBy: request.body.UpdatedBy ? request.body.UpdatedBy : null,
            OrderId: request.body.OrderId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<OrderHistoryUpdateModel> => {
        try {
            const order_histories = joi.object({
                                Status: joi.string().max(64).min(0).optional(),
                PreviousStatus: joi.string().max(64).min(0).optional(),
                StatusNote: joi.string().max(64).min(0).optional(),
                UpdatedBy: joi.string().max(64).min(0).optional(),
                OrderId: joi.string().uuid().optional()
            });
            await order_histories.validateAsync(request.body);
            
            const model: OrderHistoryUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'Status')) {
                model.Status = request.body.Status;
            }
            if (TypeUtils.hasProperty(request.body, 'PreviousStatus')) {
                model.PreviousStatus = request.body.PreviousStatus;
            }
            if (TypeUtils.hasProperty(request.body, 'StatusNote')) {
                model.StatusNote = request.body.StatusNote;
            }
            if (TypeUtils.hasProperty(request.body, 'UpdatedBy')) {
                model.UpdatedBy = request.body.UpdatedBy;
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
        : Promise<OrderHistorySearchFilters> => {
        try {
            const order_histories = joi.object({
                                status: joi.string().max(64).min(0).optional(),
                previousStatus: joi.string().max(64).min(0).optional(),
                statusNote: joi.string().max(64).min(0).optional(),
                updatedBy: joi.string().max(64).min(0).optional(),
                orderId: joi.string().uuid().optional()
            });
            await order_histories.validateAsync(request.query);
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

    private getSearchFilters = (query): OrderHistorySearchFilters => {

        var filters = {};

        
        var status = query.status ? query.status : null;
        if (status != null) {
             filters['Status'] = status;
        }
        var previousStatus = query.previousStatus ? query.previousStatus : null;
        if (previousStatus != null) {
             filters['PreviousStatus'] = previousStatus;
        }
        var statusNote = query.statusNote ? query.statusNote : null;
        if (statusNote != null) {
             filters['StatusNote'] = statusNote;
        }
        var updatedBy = query.updatedBy ? query.updatedBy : null;
        if (updatedBy != null) {
             filters['UpdatedBy'] = updatedBy;
        }
        var orderId = query.orderId ? query.orderId : null;
        if (orderId != null) {
             filters['OrderId'] = orderId;
        }

        return filters;
    };

}
