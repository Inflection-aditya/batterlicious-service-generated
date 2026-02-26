import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { DeliveryPartnerValidator } from './delivery.partner.validator';
import { DeliveryPartnerService } from '../../database/typeorm/services/delivery.partner.service'
import { 
    DeliveryPartnerCreateModel, 
    DeliveryPartnerSearchFilters, 
    DeliveryPartnerUpdateModel 
} from '../../domain.types/delivery.partner.types';

///////////////////////////////////////////////////////////////////////////////////////

export class DeliveryPartnerController {

    //#region member variables and constructors

    _service: DeliveryPartnerService = new DeliveryPartnerService();

    _validator: DeliveryPartnerValidator = new DeliveryPartnerValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: DeliveryPartnerCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add delivery partner!');
            }
            const message = 'Delivery partner added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Delivery partner retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: DeliveryPartnerSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Delivery partner records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { DeliveryPartnerRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: DeliveryPartnerUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Delivery partner updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Delivery partner deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
