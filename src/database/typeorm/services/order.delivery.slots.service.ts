import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    OrderDeliverySlotsCreateModel,
    OrderDeliverySlotsResponseDto,
    OrderDeliverySlotsSearchFilters,
    OrderDeliverySlotsSearchResults,
    OrderDeliverySlotsUpdateModel } from '../../../domain.types/order.delivery.slots.types';
import { OrderDeliverySlotsMapper } from '../../mappers/order.delivery.slots.mapper';
import { DeliverySlots } from '../models/delivery.slots.entity';

import { OrderDeliverySlots } from '../models/order.delivery.slots.entity';

///////////////////////////////////////////////////////////////////////

export class OrderDeliverySlotsService extends BaseService {

    //#region Repositories

    _deliverySlotsRepository: Repository<DeliverySlots> = Source.getRepository(DeliverySlots);


    _orderDeliverySlotsRepository: Repository<OrderDeliverySlots> = Source.getRepository(OrderDeliverySlots);

    //#endregion

    public create = async (createModel: OrderDeliverySlotsCreateModel)
        : Promise<OrderDeliverySlotsResponseDto> => {

        const deliverySlots = await this.getDeliverySlots(createModel.DeliverySlotsId);


        const orderDeliverySlots = this._orderDeliverySlotsRepository.create({
            DeliverySlots : deliverySlots,

            BookedAt : createModel.BookedAt,

        });
        var record = await this._orderDeliverySlotsRepository.save(orderDeliverySlots);
        const result = OrderDeliverySlotsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<OrderDeliverySlotsResponseDto> => {
        try {
            var orderDeliverySlots = await this._orderDeliverySlotsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    DeliverySlots: true,

                }
            });
            return OrderDeliverySlotsMapper.toResponseDto(orderDeliverySlots);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: OrderDeliverySlotsSearchFilters)
        : Promise<OrderDeliverySlotsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._orderDeliverySlotsRepository.findAndCount(search);
            const searchResults: OrderDeliverySlotsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => OrderDeliverySlotsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: OrderDeliverySlotsUpdateModel)
        : Promise<OrderDeliverySlotsResponseDto> => {
        try {
            const orderDeliverySlots = await this._orderDeliverySlotsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!orderDeliverySlots) {
                ErrorHandler.throwNotFoundError('Order delivery slots not found!');
            }
            
                if (model.BookedAt !== undefined && model.BookedAt != null) {
                    orderDeliverySlots.BookedAt = model.BookedAt;
                }
                
            
                if (model.DeliverySlotsId != null) {
                    const deliverySlots = await this.getDeliverySlots(model.DeliverySlotsId);
                    orderDeliverySlots.DeliverySlots = deliverySlots;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     orderDeliverySlots.Client = client;
            // }
            var record = await this._orderDeliverySlotsRepository.save(orderDeliverySlots);
            const result = OrderDeliverySlotsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._orderDeliverySlotsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._orderDeliverySlotsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: OrderDeliverySlotsSearchFilters) => {

        var search : FindManyOptions<OrderDeliverySlots> = {
            relations : {
                // Client: true
                DeliverySlots: true,

            },
            where : {
            },
            select : {
                id      : true,
                BookedAt: true,

                DeliverySlots: {
id: true,
SlotDate: true,
StartTime: true,
EndTime: true,
MaxOrders: true,
CurrentOrders: true,
IsAvailable: true,
SlotName: true,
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
        
                        if (filters.BookedAt) {
                            search.where['BookedAt'] = Like(`%${filters.BookedAt}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getDeliverySlots(deliverySlotsId: uuid) {
                    const deliverySlots = await this._deliverySlotsRepository.findOne({
                        where: {
                            id: deliverySlotsId
                        }
                    });
                    if (!deliverySlots) {
                        ErrorHandler.throwNotFoundError('DeliverySlots cannot be found');
                    }
                    return deliverySlots;
                }
                
}
