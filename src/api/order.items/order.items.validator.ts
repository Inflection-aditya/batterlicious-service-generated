import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    OrderItemsCreateModel, 
    OrderItemsUpdateModel, 
    OrderItemsSearchFilters 
} from '../../domain.types/order.items.types';


///////////////////////////////////////////////////////////////////////////////////////////////

export class OrderItemsValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<OrderItemsCreateModel> => {
        try {
            const order_items = joi.object({
                                Quantity: joi.number().integer().required(),
                UnitPrice: joi.number().required(),
                TotalPrice: joi.number().required(),
                ItemName: joi.string().max(64).min(0).required(),
                OrderId: joi.string().uuid().required(),
                ProductsId: joi.string().uuid().required(),
                ProductVariantsId: joi.string().uuid().required()
            });
            await order_items.validateAsync(request.body);
            const model: OrderItemsCreateModel = {
                            Quantity: request.body.Quantity ? request.body.Quantity : null,
            UnitPrice: request.body.UnitPrice ? request.body.UnitPrice : null,
            TotalPrice: request.body.TotalPrice ? request.body.TotalPrice : null,
            ItemName: request.body.ItemName ? request.body.ItemName : null,
            OrderId: request.body.OrderId,
            ProductsId: request.body.ProductsId,
            ProductVariantsId: request.body.ProductVariantsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<OrderItemsUpdateModel> => {
        try {
            const order_items = joi.object({
                                Quantity: joi.number().integer().optional(),
                UnitPrice: joi.number().optional(),
                TotalPrice: joi.number().optional(),
                ItemName: joi.string().max(64).min(0).optional(),
                OrderId: joi.string().uuid().optional(),
                ProductsId: joi.string().uuid().optional(),
                ProductVariantsId: joi.string().uuid().optional()
            });
            await order_items.validateAsync(request.body);
            
            const model: OrderItemsUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'Quantity')) {
                model.Quantity = request.body.Quantity;
            }
            if (TypeUtils.hasProperty(request.body, 'UnitPrice')) {
                model.UnitPrice = request.body.UnitPrice;
            }
            if (TypeUtils.hasProperty(request.body, 'TotalPrice')) {
                model.TotalPrice = request.body.TotalPrice;
            }
            if (TypeUtils.hasProperty(request.body, 'ItemName')) {
                model.ItemName = request.body.ItemName;
            }
            if (TypeUtils.hasProperty(request.body, 'OrderId')) {
                model.OrderId = request.body.OrderId;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductsId')) {
                model.ProductsId = request.body.ProductsId;
            }
            if (TypeUtils.hasProperty(request.body, 'ProductVariantsId')) {
                model.ProductVariantsId = request.body.ProductVariantsId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<OrderItemsSearchFilters> => {
        try {
            const order_items = joi.object({
                                quantity: joi.number().integer().optional(),
                unitPrice: joi.number().optional(),
                totalPrice: joi.number().optional(),
                itemName: joi.string().max(64).min(0).optional(),
                orderId: joi.string().uuid().optional(),
                productsId: joi.string().uuid().optional(),
                productVariantsId: joi.string().uuid().optional()
            });
            await order_items.validateAsync(request.query);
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

    private getSearchFilters = (query): OrderItemsSearchFilters => {

        var filters = {};

        
        var quantity = query.quantity ? query.quantity : null;
        if (quantity != null) {
             filters['Quantity'] = quantity;
        }
        var unitPrice = query.unitPrice ? query.unitPrice : null;
        if (unitPrice != null) {
             filters['UnitPrice'] = unitPrice;
        }
        var totalPrice = query.totalPrice ? query.totalPrice : null;
        if (totalPrice != null) {
             filters['TotalPrice'] = totalPrice;
        }
        var itemName = query.itemName ? query.itemName : null;
        if (itemName != null) {
             filters['ItemName'] = itemName;
        }
        var orderId = query.orderId ? query.orderId : null;
        if (orderId != null) {
             filters['OrderId'] = orderId;
        }
        var productsId = query.productsId ? query.productsId : null;
        if (productsId != null) {
             filters['ProductsId'] = productsId;
        }
        var productVariantsId = query.productVariantsId ? query.productVariantsId : null;
        if (productVariantsId != null) {
             filters['ProductVariantsId'] = productVariantsId;
        }

        return filters;
    };

}
