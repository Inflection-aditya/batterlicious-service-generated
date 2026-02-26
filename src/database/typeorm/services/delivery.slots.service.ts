import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    DeliverySlotsCreateModel,
    DeliverySlotsResponseDto,
    DeliverySlotsSearchFilters,
    DeliverySlotsSearchResults,
    DeliverySlotsUpdateModel } from '../../../domain.types/delivery.slots.types';
import { DeliverySlotsMapper } from '../../mappers/delivery.slots.mapper';
import { OrderDeliverySlots } from '../models/order.delivery.slots.entity';

import { DeliverySlots } from '../models/delivery.slots.entity';

///////////////////////////////////////////////////////////////////////

export class DeliverySlotsService extends BaseService {

    //#region Repositories

    _orderDeliverySlotsRepository: Repository<OrderDeliverySlots> = Source.getRepository(OrderDeliverySlots);


    _deliverySlotsRepository: Repository<DeliverySlots> = Source.getRepository(DeliverySlots);

    //#endregion

    public create = async (createModel: DeliverySlotsCreateModel)
        : Promise<DeliverySlotsResponseDto> => {

        

        const deliverySlots = this._deliverySlotsRepository.create({
            
            SlotDate : createModel.SlotDate,
StartTime : createModel.StartTime,
EndTime : createModel.EndTime,
MaxOrders : createModel.MaxOrders,
CurrentOrders : createModel.CurrentOrders,
IsAvailable : createModel.IsAvailable,
SlotName : createModel.SlotName,

        });
        var record = await this._deliverySlotsRepository.save(deliverySlots);
        const result = DeliverySlotsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<DeliverySlotsResponseDto> => {
        try {
            var deliverySlots = await this._deliverySlotsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    
                }
            });
            return DeliverySlotsMapper.toResponseDto(deliverySlots);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: DeliverySlotsSearchFilters)
        : Promise<DeliverySlotsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._deliverySlotsRepository.findAndCount(search);
            const searchResults: DeliverySlotsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => DeliverySlotsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: DeliverySlotsUpdateModel)
        : Promise<DeliverySlotsResponseDto> => {
        try {
            const deliverySlots = await this._deliverySlotsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!deliverySlots) {
                ErrorHandler.throwNotFoundError('Delivery slots not found!');
            }
            
                if (model.SlotDate !== undefined && model.SlotDate != null) {
                    deliverySlots.SlotDate = model.SlotDate;
                }
                
                if (model.StartTime !== undefined && model.StartTime != null) {
                    deliverySlots.StartTime = model.StartTime;
                }
                
                if (model.EndTime !== undefined && model.EndTime != null) {
                    deliverySlots.EndTime = model.EndTime;
                }
                
                if (model.MaxOrders !== undefined && model.MaxOrders != null) {
                    deliverySlots.MaxOrders = model.MaxOrders;
                }
                
                if (model.CurrentOrders !== undefined && model.CurrentOrders != null) {
                    deliverySlots.CurrentOrders = model.CurrentOrders;
                }
                
                if (model.IsAvailable !== undefined && model.IsAvailable != null) {
                    deliverySlots.IsAvailable = model.IsAvailable;
                }
                
                if (model.SlotName !== undefined && model.SlotName != null) {
                    deliverySlots.SlotName = model.SlotName;
                }
                
            
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     deliverySlots.Client = client;
            // }
            var record = await this._deliverySlotsRepository.save(deliverySlots);
            const result = DeliverySlotsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._deliverySlotsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._deliverySlotsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: DeliverySlotsSearchFilters) => {

        var search : FindManyOptions<DeliverySlots> = {
            relations : {
                // Client: true
                
            },
            where : {
            },
            select : {
                id      : true,
                SlotDate: true,
StartTime: true,
EndTime: true,
MaxOrders: true,
CurrentOrders: true,
IsAvailable: true,
SlotName: true,

                
                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.SlotDate) {
                            search.where['SlotDate'] = Like(`%${filters.SlotDate}%`);
                        }
                        
                        if (filters.StartTime) {
                            search.where['StartTime'] = Like(`%${filters.StartTime}%`);
                        }
                        
                        if (filters.EndTime) {
                            search.where['EndTime'] = Like(`%${filters.EndTime}%`);
                        }
                        
                        if (filters.MaxOrders) {
                            search.where['MaxOrders'] = Like(`%${filters.MaxOrders}%`);
                        }
                        
                        if (filters.CurrentOrders) {
                            search.where['CurrentOrders'] = Like(`%${filters.CurrentOrders}%`);
                        }
                        
                        if (filters.IsAvailable) {
                            search.where['IsAvailable'] = Like(`%${filters.IsAvailable}%`);
                        }
                        
                        if (filters.SlotName) {
                            search.where['SlotName'] = Like(`%${filters.SlotName}%`);
                        }
                        

        return search;
    };

    //#endregion

}
