import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { DiscountUsageValidator } from './discount.usage.validator';
import { DiscountUsageService } from '../../database/typeorm/services/discount.usage.service'
import { 
    DiscountUsageCreateModel, 
    DiscountUsageSearchFilters, 
    DiscountUsageUpdateModel 
} from '../../domain.types/discount.usage.types';

///////////////////////////////////////////////////////////////////////////////////////

export class DiscountUsageController {

    //#region member variables and constructors

    _service: DiscountUsageService = new DiscountUsageService();

    _validator: DiscountUsageValidator = new DiscountUsageValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: DiscountUsageCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add discount usage!');
            }
            const message = 'Discount usage added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Discount usage retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: DiscountUsageSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Discount usage records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { DiscountUsageRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: DiscountUsageUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Discount usage updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Discount usage deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
