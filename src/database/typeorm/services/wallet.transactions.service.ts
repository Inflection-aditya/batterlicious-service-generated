import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    WalletTransactionsCreateModel,
    WalletTransactionsResponseDto,
    WalletTransactionsSearchFilters,
    WalletTransactionsSearchResults,
    WalletTransactionsUpdateModel } from '../../../domain.types/wallet.transactions.types';
import { WalletTransactionsMapper } from '../../mappers/wallet.transactions.mapper';
import { UserWallets } from '../models/user.wallets.entity';
import { Order } from '../models/order.entity';

import { WalletTransactions } from '../models/wallet.transactions.entity';

///////////////////////////////////////////////////////////////////////

export class WalletTransactionsService extends BaseService {

    //#region Repositories

    _userWalletsRepository: Repository<UserWallets> = Source.getRepository(UserWallets);

_orderRepository: Repository<Order> = Source.getRepository(Order);


    _walletTransactionsRepository: Repository<WalletTransactions> = Source.getRepository(WalletTransactions);

    //#endregion

    public create = async (createModel: WalletTransactionsCreateModel)
        : Promise<WalletTransactionsResponseDto> => {

        const userWallets = await this.getUserWallets(createModel.UserWalletsId);
const order = await this.getOrder(createModel.OrderId);


        const walletTransactions = this._walletTransactionsRepository.create({
            UserWallets : userWallets,
Order : order,

            TransactionType : createModel.TransactionType,
Amount : createModel.Amount,
Description : createModel.Description,
ReferenceOrderId : createModel.ReferenceOrderId,
PaymentMethod : createModel.PaymentMethod,
TransactionStatus : createModel.TransactionStatus,

        });
        var record = await this._walletTransactionsRepository.save(walletTransactions);
        const result = WalletTransactionsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<WalletTransactionsResponseDto> => {
        try {
            var walletTransactions = await this._walletTransactionsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    UserWallets: true,
Order: true,

                }
            });
            return WalletTransactionsMapper.toResponseDto(walletTransactions);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: WalletTransactionsSearchFilters)
        : Promise<WalletTransactionsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._walletTransactionsRepository.findAndCount(search);
            const searchResults: WalletTransactionsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => WalletTransactionsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: WalletTransactionsUpdateModel)
        : Promise<WalletTransactionsResponseDto> => {
        try {
            const walletTransactions = await this._walletTransactionsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!walletTransactions) {
                ErrorHandler.throwNotFoundError('Wallet transactions not found!');
            }
            
                if (model.TransactionType !== undefined && model.TransactionType != null) {
                    walletTransactions.TransactionType = model.TransactionType;
                }
                
                if (model.Amount !== undefined && model.Amount != null) {
                    walletTransactions.Amount = model.Amount;
                }
                
                if (model.Description !== undefined && model.Description != null) {
                    walletTransactions.Description = model.Description;
                }
                
                if (model.ReferenceOrderId !== undefined && model.ReferenceOrderId != null) {
                    walletTransactions.ReferenceOrderId = model.ReferenceOrderId;
                }
                
                if (model.PaymentMethod !== undefined && model.PaymentMethod != null) {
                    walletTransactions.PaymentMethod = model.PaymentMethod;
                }
                
                if (model.TransactionStatus !== undefined && model.TransactionStatus != null) {
                    walletTransactions.TransactionStatus = model.TransactionStatus;
                }
                
            
                if (model.UserWalletsId != null) {
                    const userWallets = await this.getUserWallets(model.UserWalletsId);
                    walletTransactions.UserWallets = userWallets;
                }
                
                if (model.OrderId != null) {
                    const order = await this.getOrder(model.OrderId);
                    walletTransactions.Order = order;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     walletTransactions.Client = client;
            // }
            var record = await this._walletTransactionsRepository.save(walletTransactions);
            const result = WalletTransactionsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._walletTransactionsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._walletTransactionsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: WalletTransactionsSearchFilters) => {

        var search : FindManyOptions<WalletTransactions> = {
            relations : {
                // Client: true
                UserWallets: true,
Order: true,

            },
            where : {
            },
            select : {
                id      : true,
                TransactionType: true,
Amount: true,
Description: true,
ReferenceOrderId: true,
PaymentMethod: true,
TransactionStatus: true,

                UserWallets: {
id: true,
UserId: true,
Balance: true,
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
        
                        if (filters.TransactionType) {
                            search.where['TransactionType'] = Like(`%${filters.TransactionType}%`);
                        }
                        
                        if (filters.Amount) {
                            search.where['Amount'] = Like(`%${filters.Amount}%`);
                        }
                        
                        if (filters.Description) {
                            search.where['Description'] = Like(`%${filters.Description}%`);
                        }
                        
                        if (filters.ReferenceOrderId) {
                            search.where['ReferenceOrderId'] = Like(`%${filters.ReferenceOrderId}%`);
                        }
                        
                        if (filters.PaymentMethod) {
                            search.where['PaymentMethod'] = Like(`%${filters.PaymentMethod}%`);
                        }
                        
                        if (filters.TransactionStatus) {
                            search.where['TransactionStatus'] = Like(`%${filters.TransactionStatus}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getUserWallets(userWalletsId: uuid) {
                    const userWallets = await this._userWalletsRepository.findOne({
                        where: {
                            id: userWalletsId
                        }
                    });
                    if (!userWallets) {
                        ErrorHandler.throwNotFoundError('UserWallets cannot be found');
                    }
                    return userWallets;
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
