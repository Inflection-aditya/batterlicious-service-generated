import joi from 'joi';
import express from 'express';
import { ErrorHandler } from '../../common/error.handling/error.handler';
import BaseValidator from '../base.validator';
import { TypeUtils } from '../../common/utilities/type.utils';
import { 
    OrderCreateModel, 
    OrderUpdateModel, 
    OrderSearchFilters 
} from '../../domain.types/order.types';
import { OrderStatus } from '../../domain.types/enums/order.status.enum';
import { PaymentMethod } from '../../domain.types/enums/payment.method.enum';
import { PaymentStatus } from '../../domain.types/enums/payment.status.enum';


///////////////////////////////////////////////////////////////////////////////////////////////

export class OrderValidator extends BaseValidator {

    public validateCreateRequest = async (request: express.Request)
        : Promise<OrderCreateModel> => {
        try {
            const orders = joi.object({
                                UserId: joi.string().uuid().required(),
                OrderNumber: joi.string().max(64).min(0).required(),
                DeliveryAddressId: joi.string().uuid().required(),
                OrderStatus: joi.string().valid(...Object.values(OrderStatus)).required(),
                PaymentMethod: joi.string().valid(...Object.values(PaymentMethod)).required(),
                DeliveryCharges: joi.number().required(),
                TotalAmount: joi.number().required(),
                PaymentStatus: joi.string().valid(...Object.values(PaymentStatus)).required(),
                TaxAmount: joi.number().required(),
                DiscountAmount: joi.number().required(),
                SubTotal: joi.number().required(),
                EstimateddeliveryTime: joi.date().iso().required(),
                ActualDeliveryTime: joi.date().iso().required(),
                CancellationReason: joi.string().max(64).min(0).required(),
                VendorsId: joi.string().uuid().required(),
                DeliveryPartnerId: joi.string().uuid().required(),
                DiscountsId: joi.string().uuid().required()
            });
            await orders.validateAsync(request.body);
            const model: OrderCreateModel = {
                            UserId: request.body.UserId ? request.body.UserId : null,
            OrderNumber: request.body.OrderNumber ? request.body.OrderNumber : null,
            DeliveryAddressId: request.body.DeliveryAddressId ? request.body.DeliveryAddressId : null,
            OrderStatus: request.body.OrderStatus ? request.body.OrderStatus : "pending",
            PaymentMethod: request.body.PaymentMethod ? request.body.PaymentMethod : null,
            DeliveryCharges: request.body.DeliveryCharges ? request.body.DeliveryCharges : null,
            TotalAmount: request.body.TotalAmount ? request.body.TotalAmount : null,
            PaymentStatus: request.body.PaymentStatus ? request.body.PaymentStatus : "pending",
            TaxAmount: request.body.TaxAmount ? request.body.TaxAmount : null,
            DiscountAmount: request.body.DiscountAmount ? request.body.DiscountAmount : null,
            SubTotal: request.body.SubTotal ? request.body.SubTotal : null,
            EstimateddeliveryTime: request.body.EstimateddeliveryTime ? request.body.EstimateddeliveryTime : null,
            ActualDeliveryTime: request.body.ActualDeliveryTime ? request.body.ActualDeliveryTime : null,
            CancellationReason: request.body.CancellationReason ? request.body.CancellationReason : null,
            VendorsId: request.body.VendorsId,
            DeliveryPartnerId: request.body.DeliveryPartnerId,
            DiscountsId: request.body.DiscountsId,
            };
            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateUpdateRequest = async (request: express.Request)
        : Promise<OrderUpdateModel> => {
        try {
            const orders = joi.object({
                                UserId: joi.string().uuid().optional(),
                OrderNumber: joi.string().max(64).min(0).optional(),
                DeliveryAddressId: joi.string().uuid().optional(),
                OrderStatus: joi.string().valid(...Object.values(OrderStatus)).optional(),
                PaymentMethod: joi.string().valid(...Object.values(PaymentMethod)).optional(),
                DeliveryCharges: joi.number().optional(),
                TotalAmount: joi.number().optional(),
                PaymentStatus: joi.string().valid(...Object.values(PaymentStatus)).optional(),
                TaxAmount: joi.number().optional(),
                DiscountAmount: joi.number().optional(),
                SubTotal: joi.number().optional(),
                EstimateddeliveryTime: joi.date().iso().optional(),
                ActualDeliveryTime: joi.date().iso().optional(),
                CancellationReason: joi.string().max(64).min(0).optional(),
                VendorsId: joi.string().uuid().optional(),
                DeliveryPartnerId: joi.string().uuid().optional(),
                DiscountsId: joi.string().uuid().optional()
            });
            await orders.validateAsync(request.body);
            
            const model: OrderUpdateModel = {};


            if (TypeUtils.hasProperty(request.body, 'UserId')) {
                model.UserId = request.body.UserId;
            }
            if (TypeUtils.hasProperty(request.body, 'OrderNumber')) {
                model.OrderNumber = request.body.OrderNumber;
            }
            if (TypeUtils.hasProperty(request.body, 'DeliveryAddressId')) {
                model.DeliveryAddressId = request.body.DeliveryAddressId;
            }
            if (TypeUtils.hasProperty(request.body, 'OrderStatus')) {
                model.OrderStatus = request.body.OrderStatus;
            }
            if (TypeUtils.hasProperty(request.body, 'PaymentMethod')) {
                model.PaymentMethod = request.body.PaymentMethod;
            }
            if (TypeUtils.hasProperty(request.body, 'DeliveryCharges')) {
                model.DeliveryCharges = request.body.DeliveryCharges;
            }
            if (TypeUtils.hasProperty(request.body, 'TotalAmount')) {
                model.TotalAmount = request.body.TotalAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'PaymentStatus')) {
                model.PaymentStatus = request.body.PaymentStatus;
            }
            if (TypeUtils.hasProperty(request.body, 'TaxAmount')) {
                model.TaxAmount = request.body.TaxAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'DiscountAmount')) {
                model.DiscountAmount = request.body.DiscountAmount;
            }
            if (TypeUtils.hasProperty(request.body, 'SubTotal')) {
                model.SubTotal = request.body.SubTotal;
            }
            if (TypeUtils.hasProperty(request.body, 'EstimateddeliveryTime')) {
                model.EstimateddeliveryTime = request.body.EstimateddeliveryTime;
            }
            if (TypeUtils.hasProperty(request.body, 'ActualDeliveryTime')) {
                model.ActualDeliveryTime = request.body.ActualDeliveryTime;
            }
            if (TypeUtils.hasProperty(request.body, 'CancellationReason')) {
                model.CancellationReason = request.body.CancellationReason;
            }
            if (TypeUtils.hasProperty(request.body, 'VendorsId')) {
                model.VendorsId = request.body.VendorsId;
            }
            if (TypeUtils.hasProperty(request.body, 'DeliveryPartnerId')) {
                model.DeliveryPartnerId = request.body.DeliveryPartnerId;
            }
            if (TypeUtils.hasProperty(request.body, 'DiscountsId')) {
                model.DiscountsId = request.body.DiscountsId;
            }

            return model;
        } catch (error) {
            ErrorHandler.handleValidationError(error);
        }
    };

    public validateSearchRequest = async (request: express.Request)
        : Promise<OrderSearchFilters> => {
        try {
            const orders = joi.object({
                                userId: joi.string().uuid().optional(),
                orderNumber: joi.string().max(64).min(0).optional(),
                deliveryAddressId: joi.string().uuid().optional(),
                orderStatus: joi.string().valid(...Object.values(OrderStatus)).optional(),
                paymentMethod: joi.string().valid(...Object.values(PaymentMethod)).optional(),
                deliveryCharges: joi.number().optional(),
                totalAmount: joi.number().optional(),
                paymentStatus: joi.string().valid(...Object.values(PaymentStatus)).optional(),
                taxAmount: joi.number().optional(),
                discountAmount: joi.number().optional(),
                subTotal: joi.number().optional(),
                estimateddeliveryTime: joi.date().iso().optional(),
                actualDeliveryTime: joi.date().iso().optional(),
                cancellationReason: joi.string().max(64).min(0).optional(),
                vendorsId: joi.string().uuid().optional(),
                deliveryPartnerId: joi.string().uuid().optional(),
                discountsId: joi.string().uuid().optional()
            });
            await orders.validateAsync(request.query);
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

    private getSearchFilters = (query): OrderSearchFilters => {

        var filters = {};

        
        var userId = query.userId ? query.userId : null;
        if (userId != null) {
             filters['UserId'] = userId;
        }
        var orderNumber = query.orderNumber ? query.orderNumber : null;
        if (orderNumber != null) {
             filters['OrderNumber'] = orderNumber;
        }
        var deliveryAddressId = query.deliveryAddressId ? query.deliveryAddressId : null;
        if (deliveryAddressId != null) {
             filters['DeliveryAddressId'] = deliveryAddressId;
        }
        var orderStatus = query.orderStatus ? query.orderStatus : null;
        if (orderStatus != null) {
             filters['OrderStatus'] = orderStatus;
        }
        var paymentMethod = query.paymentMethod ? query.paymentMethod : null;
        if (paymentMethod != null) {
             filters['PaymentMethod'] = paymentMethod;
        }
        var deliveryCharges = query.deliveryCharges ? query.deliveryCharges : null;
        if (deliveryCharges != null) {
             filters['DeliveryCharges'] = deliveryCharges;
        }
        var totalAmount = query.totalAmount ? query.totalAmount : null;
        if (totalAmount != null) {
             filters['TotalAmount'] = totalAmount;
        }
        var paymentStatus = query.paymentStatus ? query.paymentStatus : null;
        if (paymentStatus != null) {
             filters['PaymentStatus'] = paymentStatus;
        }
        var taxAmount = query.taxAmount ? query.taxAmount : null;
        if (taxAmount != null) {
             filters['TaxAmount'] = taxAmount;
        }
        var discountAmount = query.discountAmount ? query.discountAmount : null;
        if (discountAmount != null) {
             filters['DiscountAmount'] = discountAmount;
        }
        var subTotal = query.subTotal ? query.subTotal : null;
        if (subTotal != null) {
             filters['SubTotal'] = subTotal;
        }
        var estimateddeliveryTime = query.estimateddeliveryTime ? query.estimateddeliveryTime : null;
        if (estimateddeliveryTime != null) {
             filters['EstimateddeliveryTime'] = estimateddeliveryTime;
        }
        var actualDeliveryTime = query.actualDeliveryTime ? query.actualDeliveryTime : null;
        if (actualDeliveryTime != null) {
             filters['ActualDeliveryTime'] = actualDeliveryTime;
        }
        var cancellationReason = query.cancellationReason ? query.cancellationReason : null;
        if (cancellationReason != null) {
             filters['CancellationReason'] = cancellationReason;
        }
        var vendorsId = query.vendorsId ? query.vendorsId : null;
        if (vendorsId != null) {
             filters['VendorsId'] = vendorsId;
        }
        var deliveryPartnerId = query.deliveryPartnerId ? query.deliveryPartnerId : null;
        if (deliveryPartnerId != null) {
             filters['DeliveryPartnerId'] = deliveryPartnerId;
        }
        var discountsId = query.discountsId ? query.discountsId : null;
        if (discountsId != null) {
             filters['DiscountsId'] = discountsId;
        }

        return filters;
    };

}
