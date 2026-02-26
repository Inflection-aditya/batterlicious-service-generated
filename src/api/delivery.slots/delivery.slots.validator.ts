import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    DeliverySlotsCreateModel, 
    DeliverySlotsUpdateModel, 
    DeliverySlotsSearchFilters 
} from '../../domain.types/delivery.slots.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class DeliverySlotsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<DeliverySlotsCreateModel> => {
        try {
            const delivery_slots = joi.object({
                                SlotDate: joi.date().iso().required(),
                StartTime: joi.date().iso().required(),
                EndTime: joi.date().iso().required(),
                MaxOrders: joi.number().integer().required(),
                CurrentOrders: joi.number().integer().required(),
                IsAvailable: joi.boolean().required(),
                SlotName: joi.string().max(64).min(0).required()
            });
            await delivery_slots.validateAsync(request.body);
            const model: DeliverySlotsCreateModel = {
                            SlotDate: request.body.SlotDate ? request.body.SlotDate : null,
            StartTime: request.body.StartTime ? request.body.StartTime : null,
            EndTime: request.body.EndTime ? request.body.EndTime : null,
            MaxOrders: request.body.MaxOrders ? request.body.MaxOrders : 50,
            CurrentOrders: request.body.CurrentOrders ? request.body.CurrentOrders : 0,
            IsAvailable: request.body.IsAvailable ? request.body.IsAvailable : true,
            SlotName: request.body.SlotName ? request.body.SlotName : null,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<DeliverySlotsUpdateModel> => {
        try {
            const delivery_slots = joi.object({
                                SlotDate: joi.date().iso().optional(),
                StartTime: joi.date().iso().optional(),
                EndTime: joi.date().iso().optional(),
                MaxOrders: joi.number().integer().optional(),
                CurrentOrders: joi.number().integer().optional(),
                IsAvailable: joi.boolean().optional(),
                SlotName: joi.string().max(64).min(0).optional()
            });
            await delivery_slots.validateAsync(request.body);
            
            const model: DeliverySlotsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'SlotDate')) {
                model.SlotDate = request.body.SlotDate;
            }
            if (TypeUtils.hasProperty(request.body, 'StartTime')) {
                model.StartTime = request.body.StartTime;
            }
            if (TypeUtils.hasProperty(request.body, 'EndTime')) {
                model.EndTime = request.body.EndTime;
            }
            if (TypeUtils.hasProperty(request.body, 'MaxOrders')) {
                model.MaxOrders = request.body.MaxOrders;
            }
            if (TypeUtils.hasProperty(request.body, 'CurrentOrders')) {
                model.CurrentOrders = request.body.CurrentOrders;
            }
            if (TypeUtils.hasProperty(request.body, 'IsAvailable')) {
                model.IsAvailable = request.body.IsAvailable;
            }
            if (TypeUtils.hasProperty(request.body, 'SlotName')) {
                model.SlotName = request.body.SlotName;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<DeliverySlotsSearchFilters> => {
        try {
            const delivery_slots = joi.object({
                                slotDate: joi.date().iso().optional(),
                startTime: joi.date().iso().optional(),
                endTime: joi.date().iso().optional(),
                maxOrders: joi.number().integer().optional(),
                currentOrders: joi.number().integer().optional(),
                isAvailable: joi.boolean().optional(),
                slotName: joi.string().max(64).min(0).optional()
            });
            await delivery_slots.validateAsync(request.query);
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

    private getSearchFilters = (query): DeliverySlotsSearchFilters => {

        var filters = {};

        
        var slotDate = query.slotDate ? query.slotDate : null;
        if (slotDate != null) {
             filters['SlotDate'] = slotDate;
        }
        var startTime = query.startTime ? query.startTime : null;
        if (startTime != null) {
             filters['StartTime'] = startTime;
        }
        var endTime = query.endTime ? query.endTime : null;
        if (endTime != null) {
             filters['EndTime'] = endTime;
        }
        var maxOrders = query.maxOrders ? query.maxOrders : null;
        if (maxOrders != null) {
             filters['MaxOrders'] = maxOrders;
        }
        var currentOrders = query.currentOrders ? query.currentOrders : null;
        if (currentOrders != null) {
             filters['CurrentOrders'] = currentOrders;
        }
        var isAvailable = query.isAvailable ? query.isAvailable : null;
        if (isAvailable != null) {
             filters['IsAvailable'] = isAvailable;
        }
        var slotName = query.slotName ? query.slotName : null;
        if (slotName != null) {
             filters['SlotName'] = slotName;
        }

        return filters;
    };

}
