import express from 'express';
import { ResponseHandler } from '../../common/handlers/response.handler';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import { uuid } from '../../domain.types/miscellaneous/system.types';
import { ProductCategoriesValidator } from './product.categories.validator';
import { ProductCategoriesService } from '../../database/typeorm/services/product.categories.service'
import { 
    ProductCategoriesCreateModel, 
    ProductCategoriesSearchFilters, 
    ProductCategoriesUpdateModel 
} from '../../domain.types/product.categories.types';

///////////////////////////////////////////////////////////////////////////////////////

export class ProductCategoriesController {

    //#region member variables and constructors

    _service: ProductCategoriesService = new ProductCategoriesService();

    _validator: ProductCategoriesValidator = new ProductCategoriesValidator();

    //#endregion

    create = async (request: express.Request, response: express.Response) => {
        try {
            var model: ProductCategoriesCreateModel = await this._validator.validateCreateRequest(request);
            const record = await this._service.create(model);
            if (record === null) {
                ErrorHandler.throwInternalServerError('Unable to add product categories!');
            }
            const message = 'Product categories added successfully!';
            return ResponseHandler.success(request, response, message, 201, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    getById = async (request: express.Request, response: express.Response) => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const record = await this._service.getById(id);
            const message = 'Product categories retrieved successfully!';
            return ResponseHandler.success(request, response, message, 200, record);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    search = async (request: express.Request, response: express.Response) => {
        try {
            var filters: ProductCategoriesSearchFilters = await this._validator.validateSearchRequest(request);
            const searchResults = await this._service.search(filters);
            const message = 'Product categories records retrieved successfully!';
            ResponseHandler.success(request, response, message, 200,  { ProductCategoriesRecords: searchResults});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    update = async (request: express.Request, response: express.Response) => {
        try {
            const id = await this._validator.requestParamAsUUID(request, 'id');
            var model: ProductCategoriesUpdateModel = await this._validator.validateUpdateRequest(request);
            const updatedRecord = await this._service.update(id, model);
            const message = 'Product categories updated successfully!';
            ResponseHandler.success(request, response, message, 200, updatedRecord);
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

    delete = async (request: express.Request, response: express.Response): Promise < void > => {
        try {
            var id: uuid = await this._validator.requestParamAsUUID(request, 'id');
            const result = await this._service.delete(id);
            const message = 'Product categories deleted successfully!';
            ResponseHandler.success(request, response, message, 200, {deleted: result});
        } catch (error) {
            ResponseHandler.handleError(request, response, error);
        }
    };

}
