import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    OrderHistoryCreateModel,
    OrderHistoryResponseDto,
    OrderHistorySearchFilters,
    OrderHistorySearchResults,
    OrderHistoryUpdateModel } from '../../../domain.types/order.history.types';
import { OrderHistoryMapper } from '../../mappers/order.history.mapper';
import { Order } from '../models/order.entity';

import { OrderHistory } from '../models/order.history.entity';

///////////////////////////////////////////////////////////////////////

export class OrderHistoryService extends BaseService {

    //#region Repositories

    _orderRepository: Repository<Order> = Source.getRepository(Order);


    _orderHistoryRepository: Repository<OrderHistory> = Source.getRepository(OrderHistory);

    //#endregion

    public create = async (createModel: OrderHistoryCreateModel)
        : Promise<OrderHistoryResponseDto> => {

        const order = await this.getOrder(createModel.OrderId);


        const orderHistory = this._orderHistoryRepository.create({
            Order : order,

            Status : createModel.Status,
PreviousStatus : createModel.PreviousStatus,
StatusNote : createModel.StatusNote,
UpdatedBy : createModel.UpdatedBy,

        });
        var record = await this._orderHistoryRepository.save(orderHistory);
        const result = OrderHistoryMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<OrderHistoryResponseDto> => {
        try {
            var orderHistory = await this._orderHistoryRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Order: true,

                }
            });
            return OrderHistoryMapper.toResponseDto(orderHistory);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: OrderHistorySearchFilters)
        : Promise<OrderHistorySearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._orderHistoryRepository.findAndCount(search);
            const searchResults: OrderHistorySearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => OrderHistoryMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: OrderHistoryUpdateModel)
        : Promise<OrderHistoryResponseDto> => {
        try {
            const orderHistory = await this._orderHistoryRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!orderHistory) {
                ErrorHandler.throwNotFoundError('Order history not found!');
            }
            
                if (model.Status !== undefined && model.Status != null) {
                    orderHistory.Status = model.Status;
                }
                
                if (model.PreviousStatus !== undefined && model.PreviousStatus != null) {
                    orderHistory.PreviousStatus = model.PreviousStatus;
                }
                
                if (model.StatusNote !== undefined && model.StatusNote != null) {
                    orderHistory.StatusNote = model.StatusNote;
                }
                
                if (model.UpdatedBy !== undefined && model.UpdatedBy != null) {
                    orderHistory.UpdatedBy = model.UpdatedBy;
                }
                
            
                if (model.OrderId != null) {
                    const order = await this.getOrder(model.OrderId);
                    orderHistory.Order = order;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     orderHistory.Client = client;
            // }
            var record = await this._orderHistoryRepository.save(orderHistory);
            const result = OrderHistoryMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._orderHistoryRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._orderHistoryRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: OrderHistorySearchFilters) => {

        var search : FindManyOptions<OrderHistory> = {
            relations : {
                // Client: true
                Order: true,

            },
            where : {
            },
            select : {
                id      : true,
                Status: true,
PreviousStatus: true,
StatusNote: true,
UpdatedBy: true,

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
        
                        if (filters.Status) {
                            search.where['Status'] = Like(`%${filters.Status}%`);
                        }
                        
                        if (filters.PreviousStatus) {
                            search.where['PreviousStatus'] = Like(`%${filters.PreviousStatus}%`);
                        }
                        
                        if (filters.StatusNote) {
                            search.where['StatusNote'] = Like(`%${filters.StatusNote}%`);
                        }
                        
                        if (filters.UpdatedBy) {
                            search.where['UpdatedBy'] = Like(`%${filters.UpdatedBy}%`);
                        }
                        

        return search;
    };

    //#endregion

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
