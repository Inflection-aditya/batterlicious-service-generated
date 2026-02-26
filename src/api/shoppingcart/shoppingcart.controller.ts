import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { ShoppingcartValidator } from './shoppingcart.validator';
import { ShoppingcartService } from '../../database/typeorm/services/shoppingcart.service'
import { 
    ShoppingcartCreateModel, 
    ShoppingcartSearchFilters, 
    ShoppingcartUpdateModel 
} from '../../domain.types/shoppingcart.types';

///////////////////////////////////////////////////////////////////////////////////////

export class ShoppingcartController {

    //#region member variables and constructors

    _service: ShoppingcartService = new ShoppingcartService();

    _validator: ShoppingcartValidator = new ShoppingcartValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: ShoppingcartCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add shoppingcart!');
            }
            const message = 'Shoppingcart added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Shoppingcart retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: ShoppingcartSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Shoppingcart records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { ShoppingcartRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: ShoppingcartUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Shoppingcart updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Shoppingcart deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
