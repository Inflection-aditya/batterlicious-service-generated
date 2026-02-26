import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    OrderCreateModel,
    OrderResponseDto,
    OrderSearchFilters,
    OrderSearchResults,
    OrderUpdateModel } from '../../../domain.types/order.types';
import { OrderMapper } from '../../mappers/order.mapper';
import { OrderItems } from '../models/order.items.entity';
import { Vendors } from '../models/vendors.entity';
import { DeliveryPartner } from '../models/delivery.partner.entity';
import { OrderHistory } from '../models/order.history.entity';
import { UserReviews } from '../models/user.reviews.entity';
import { WalletTransactions } from '../models/wallet.transactions.entity';
import { DiscountUsage } from '../models/discount.usage.entity';
import { Discounts } from '../models/discounts.entity';

import { Order } from '../models/order.entity';

///////////////////////////////////////////////////////////////////////

export class OrderService extends BaseService {

    //#region Repositories

    _orderItemsRepository: Repository<OrderItems> = Source.getRepository(OrderItems);

_vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

_deliveryPartnerRepository: Repository<DeliveryPartner> = Source.getRepository(DeliveryPartner);

_orderHistoryRepository: Repository<OrderHistory> = Source.getRepository(OrderHistory);

_userReviewsRepository: Repository<UserReviews> = Source.getRepository(UserReviews);

_walletTransactionsRepository: Repository<WalletTransactions> = Source.getRepository(WalletTransactions);

_discountUsageRepository: Repository<DiscountUsage> = Source.getRepository(DiscountUsage);

_discountsRepository: Repository<Discounts> = Source.getRepository(Discounts);


    _orderRepository: Repository<Order> = Source.getRepository(Order);

    //#endregion

    public create = async (createModel: OrderCreateModel)
        : Promise<OrderResponseDto> => {

        const vendors = await this.getVendors(createModel.VendorsId);
const deliveryPartner = await this.getDeliveryPartner(createModel.DeliveryPartnerId);
const discounts = await this.getDiscounts(createModel.DiscountsId);


        const order = this._orderRepository.create({
            Vendors : vendors,
DeliveryPartner : deliveryPartner,
Discounts : discounts,

            UserId : createModel.UserId,
OrderNumber : createModel.OrderNumber,
DeliveryAddressId : createModel.DeliveryAddressId,
PaymentMethod : createModel.PaymentMethod,
DeliveryCharges : createModel.DeliveryCharges,
TotalAmount : createModel.TotalAmount,
PaymentStatus : createModel.PaymentStatus,
TaxAmount : createModel.TaxAmount,
DiscountAmount : createModel.DiscountAmount,
SubTotal : createModel.SubTotal,
EstimateddeliveryTime : createModel.EstimateddeliveryTime,
ActualDeliveryTime : createModel.ActualDeliveryTime,
CancellationReason : createModel.CancellationReason,

        });
        var record = await this._orderRepository.save(order);
        const result = OrderMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<OrderResponseDto> => {
        try {
            var order = await this._orderRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Vendors: true,
DeliveryPartner: true,
Discounts: true,

                }
            });
            return OrderMapper.toResponseDto(order);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: OrderSearchFilters)
        : Promise<OrderSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._orderRepository.findAndCount(search);
            const searchResults: OrderSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => OrderMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: OrderUpdateModel)
        : Promise<OrderResponseDto> => {
        try {
            const order = await this._orderRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!order) {
                ErrorHandler.throwNotFoundError('Order not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    order.UserId = model.UserId;
                }
                
                if (model.OrderNumber !== undefined && model.OrderNumber != null) {
                    order.OrderNumber = model.OrderNumber;
                }
                
                if (model.DeliveryAddressId !== undefined && model.DeliveryAddressId != null) {
                    order.DeliveryAddressId = model.DeliveryAddressId;
                }
                
                if (model.PaymentMethod !== undefined && model.PaymentMethod != null) {
                    order.PaymentMethod = model.PaymentMethod;
                }
                
                if (model.DeliveryCharges !== undefined && model.DeliveryCharges != null) {
                    order.DeliveryCharges = model.DeliveryCharges;
                }
                
                if (model.TotalAmount !== undefined && model.TotalAmount != null) {
                    order.TotalAmount = model.TotalAmount;
                }
                
                if (model.PaymentStatus !== undefined && model.PaymentStatus != null) {
                    order.PaymentStatus = model.PaymentStatus;
                }
                
                if (model.TaxAmount !== undefined && model.TaxAmount != null) {
                    order.TaxAmount = model.TaxAmount;
                }
                
                if (model.DiscountAmount !== undefined && model.DiscountAmount != null) {
                    order.DiscountAmount = model.DiscountAmount;
                }
                
                if (model.SubTotal !== undefined && model.SubTotal != null) {
                    order.SubTotal = model.SubTotal;
                }
                
                if (model.EstimateddeliveryTime !== undefined && model.EstimateddeliveryTime != null) {
                    order.EstimateddeliveryTime = model.EstimateddeliveryTime;
                }
                
                if (model.ActualDeliveryTime !== undefined && model.ActualDeliveryTime != null) {
                    order.ActualDeliveryTime = model.ActualDeliveryTime;
                }
                
                if (model.CancellationReason !== undefined && model.CancellationReason != null) {
                    order.CancellationReason = model.CancellationReason;
                }
                
            
                if (model.VendorsId != null) {
                    const vendors = await this.getVendors(model.VendorsId);
                    order.Vendors = vendors;
                }
                
                if (model.DeliveryPartnerId != null) {
                    const deliveryPartner = await this.getDeliveryPartner(model.DeliveryPartnerId);
                    order.DeliveryPartner = deliveryPartner;
                }
                
                if (model.DiscountsId != null) {
                    const discounts = await this.getDiscounts(model.DiscountsId);
                    order.Discounts = discounts;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     order.Client = client;
            // }
            var record = await this._orderRepository.save(order);
            const result = OrderMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._orderRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._orderRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: OrderSearchFilters) => {

        var search : FindManyOptions<Order> = {
            relations : {
                // Client: true
                Vendors: true,
DeliveryPartner: true,
Discounts: true,

            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
OrderNumber: true,
DeliveryAddressId: true,
OrderStatus: true,
PaymentMethod: true,
DeliveryCharges: true,
TotalAmount: true,
PaymentStatus: true,
TaxAmount: true,
DiscountAmount: true,
SubTotal: true,
EstimateddeliveryTime: true,
ActualDeliveryTime: true,
CancellationReason: true,

                Vendors: {
id: true,
BusinessName: true,
BusinessType: true,
Description: true,
Logo: true,
ContactPhone: true,
ContactEmail: true,
OpeningHours: true,
Rating: true,
},
DeliveryPartner: {
id: true,
PartnerName: true,
PartnerType: true,
Phone: true,
Email: true,
VehicleType: true,
VehicleNo: true,
LicenseNo: true,
CoverageAreas: true,
Rating: true,
},
Discounts: {
id: true,
DiscountName: true,
DiscountType: true,
DiscountValue: true,
MaxDiscountAmount: true,
MinPurchaseAmount: true,
ApplicableTo: true,
CounponCode: true,
UsageLimit: true,
ValidFrom: true,
ValidTo: true,
},

                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.UserId) {
                            search.where['UserId'] = Like(`%${filters.UserId}%`);
                        }
                        
                        if (filters.OrderNumber) {
                            search.where['OrderNumber'] = Like(`%${filters.OrderNumber}%`);
                        }
                        
                        if (filters.DeliveryAddressId) {
                            search.where['DeliveryAddressId'] = Like(`%${filters.DeliveryAddressId}%`);
                        }
                        
                        if (filters.OrderStatus) {
                            search.where['OrderStatus'] = Like(`%${filters.OrderStatus}%`);
                        }
                        
                        if (filters.PaymentMethod) {
                            search.where['PaymentMethod'] = Like(`%${filters.PaymentMethod}%`);
                        }
                        
                        if (filters.DeliveryCharges) {
                            search.where['DeliveryCharges'] = Like(`%${filters.DeliveryCharges}%`);
                        }
                        
                        if (filters.TotalAmount) {
                            search.where['TotalAmount'] = Like(`%${filters.TotalAmount}%`);
                        }
                        
                        if (filters.PaymentStatus) {
                            search.where['PaymentStatus'] = Like(`%${filters.PaymentStatus}%`);
                        }
                        
                        if (filters.TaxAmount) {
                            search.where['TaxAmount'] = Like(`%${filters.TaxAmount}%`);
                        }
                        
                        if (filters.DiscountAmount) {
                            search.where['DiscountAmount'] = Like(`%${filters.DiscountAmount}%`);
                        }
                        
                        if (filters.SubTotal) {
                            search.where['SubTotal'] = Like(`%${filters.SubTotal}%`);
                        }
                        
                        if (filters.EstimateddeliveryTime) {
                            search.where['EstimateddeliveryTime'] = Like(`%${filters.EstimateddeliveryTime}%`);
                        }
                        
                        if (filters.ActualDeliveryTime) {
                            search.where['ActualDeliveryTime'] = Like(`%${filters.ActualDeliveryTime}%`);
                        }
                        
                        if (filters.CancellationReason) {
                            search.where['CancellationReason'] = Like(`%${filters.CancellationReason}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getVendors(vendorsId: uuid) {
                    const vendors = await this._vendorsRepository.findOne({
                        where: {
                            id: vendorsId
                        }
                    });
                    if (!vendors) {
                        ErrorHandler.throwNotFoundError('Vendors cannot be found');
                    }
                    return vendors;
                }
                
                private async getDeliveryPartner(deliveryPartnerId: uuid) {
                    const deliveryPartner = await this._deliveryPartnerRepository.findOne({
                        where: {
                            id: deliveryPartnerId
                        }
                    });
                    if (!deliveryPartner) {
                        ErrorHandler.throwNotFoundError('DeliveryPartner cannot be found');
                    }
                    return deliveryPartner;
                }
                
                private async getDiscounts(discountsId: uuid) {
                    const discounts = await this._discountsRepository.findOne({
                        where: {
                            id: discountsId
                        }
                    });
                    if (!discounts) {
                        ErrorHandler.throwNotFoundError('Discounts cannot be found');
                    }
                    return discounts;
                }
                
}
