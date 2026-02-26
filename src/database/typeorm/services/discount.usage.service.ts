import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    DiscountUsageCreateModel,
    DiscountUsageResponseDto,
    DiscountUsageSearchFilters,
    DiscountUsageSearchResults,
    DiscountUsageUpdateModel } from '../../../domain.types/discount.usage.types';
import { DiscountUsageMapper } from '../../mappers/discount.usage.mapper';
import { Discounts } from '../models/discounts.entity';
import { Order } from '../models/order.entity';

import { DiscountUsage } from '../models/discount.usage.entity';

///////////////////////////////////////////////////////////////////////

export class DiscountUsageService extends BaseService {

    //#region Repositories

    _discountsRepository: Repository<Discounts> = Source.getRepository(Discounts);

_orderRepository: Repository<Order> = Source.getRepository(Order);


    _discountUsageRepository: Repository<DiscountUsage> = Source.getRepository(DiscountUsage);

    //#endregion

    public create = async (createModel: DiscountUsageCreateModel)
        : Promise<DiscountUsageResponseDto> => {

        const discounts = await this.getDiscounts(createModel.DiscountsId);
const order = await this.getOrder(createModel.OrderId);


        const discountUsage = this._discountUsageRepository.create({
            Discounts : discounts,
Order : order,

            DiscountAmount : createModel.DiscountAmount,
UsedAt : createModel.UsedAt,

        });
        var record = await this._discountUsageRepository.save(discountUsage);
        const result = DiscountUsageMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<DiscountUsageResponseDto> => {
        try {
            var discountUsage = await this._discountUsageRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Discounts: true,
Order: true,

                }
            });
            return DiscountUsageMapper.toResponseDto(discountUsage);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: DiscountUsageSearchFilters)
        : Promise<DiscountUsageSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._discountUsageRepository.findAndCount(search);
            const searchResults: DiscountUsageSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => DiscountUsageMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: DiscountUsageUpdateModel)
        : Promise<DiscountUsageResponseDto> => {
        try {
            const discountUsage = await this._discountUsageRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!discountUsage) {
                ErrorHandler.throwNotFoundError('Discount usage not found!');
            }
            
                if (model.DiscountAmount !== undefined && model.DiscountAmount != null) {
                    discountUsage.DiscountAmount = model.DiscountAmount;
                }
                
                if (model.UsedAt !== undefined && model.UsedAt != null) {
                    discountUsage.UsedAt = model.UsedAt;
                }
                
            
                if (model.DiscountsId != null) {
                    const discounts = await this.getDiscounts(model.DiscountsId);
                    discountUsage.Discounts = discounts;
                }
                
                if (model.OrderId != null) {
                    const order = await this.getOrder(model.OrderId);
                    discountUsage.Order = order;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     discountUsage.Client = client;
            // }
            var record = await this._discountUsageRepository.save(discountUsage);
            const result = DiscountUsageMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._discountUsageRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._discountUsageRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: DiscountUsageSearchFilters) => {

        var search : FindManyOptions<DiscountUsage> = {
            relations : {
                // Client: true
                Discounts: true,
Order: true,

            },
            where : {
            },
            select : {
                id      : true,
                DiscountAmount: true,
UsedAt: true,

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
Order: {
id: true,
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
        
                        if (filters.DiscountAmount) {
                            search.where['DiscountAmount'] = Like(`%${filters.DiscountAmount}%`);
                        }
                        
                        if (filters.UsedAt) {
                            search.where['UsedAt'] = Like(`%${filters.UsedAt}%`);
                        }
                        

        return search;
    };

    //#endregion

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
                
                private async getOrder(orderId: uuid) {
                    const order = await this._orderRepository.findOne({
                        where: {
                            id: orderId
                        }
                    });
                    if (!order) {
                        ErrorHandler.throwNotFoundError('Order cannot be found');
                    }
                    return order;
                }
                
}
