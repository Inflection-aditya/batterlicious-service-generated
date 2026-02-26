import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    InventoryCreateModel,
    InventoryResponseDto,
    InventorySearchFilters,
    InventorySearchResults,
    InventoryUpdateModel } from '../../../domain.types/inventory.types';
import { InventoryMapper } from '../../mappers/inventory.mapper';
import { Products } from '../models/products.entity';
import { ProductVariants } from '../models/product.variants.entity';

import { Inventory } from '../models/inventory.entity';

///////////////////////////////////////////////////////////////////////

export class InventoryService extends BaseService {

    //#region Repositories

    _productsRepository: Repository<Products> = Source.getRepository(Products);

_productVariantsRepository: Repository<ProductVariants> = Source.getRepository(ProductVariants);


    _inventoryRepository: Repository<Inventory> = Source.getRepository(Inventory);

    //#endregion

    public create = async (createModel: InventoryCreateModel)
        : Promise<InventoryResponseDto> => {

        const products = await this.getProducts(createModel.ProductsId);
const productVariants = await this.getProductVariants(createModel.ProductVariantsId);


        const inventory = this._inventoryRepository.create({
            Products : products,
ProductVariants : productVariants,

            ChangeType : createModel.ChangeType,
QuantityChange : createModel.QuantityChange,
QuantityBefore : createModel.QuantityBefore,
QuantityAfter : createModel.QuantityAfter,
ReferenceType : createModel.ReferenceType,
Notes : createModel.Notes,

        });
        var record = await this._inventoryRepository.save(inventory);
        const result = InventoryMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<InventoryResponseDto> => {
        try {
            var inventory = await this._inventoryRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Products: true,
ProductVariants: true,

                }
            });
            return InventoryMapper.toResponseDto(inventory);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: InventorySearchFilters)
        : Promise<InventorySearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._inventoryRepository.findAndCount(search);
            const searchResults: InventorySearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => InventoryMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: InventoryUpdateModel)
        : Promise<InventoryResponseDto> => {
        try {
            const inventory = await this._inventoryRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!inventory) {
                ErrorHandler.throwNotFoundError('Inventory not found!');
            }
            
                if (model.ChangeType !== undefined && model.ChangeType != null) {
                    inventory.ChangeType = model.ChangeType;
                }
                
                if (model.QuantityChange !== undefined && model.QuantityChange != null) {
                    inventory.QuantityChange = model.QuantityChange;
                }
                
                if (model.QuantityBefore !== undefined && model.QuantityBefore != null) {
                    inventory.QuantityBefore = model.QuantityBefore;
                }
                
                if (model.QuantityAfter !== undefined && model.QuantityAfter != null) {
                    inventory.QuantityAfter = model.QuantityAfter;
                }
                
                if (model.ReferenceType !== undefined && model.ReferenceType != null) {
                    inventory.ReferenceType = model.ReferenceType;
                }
                
                if (model.Notes !== undefined && model.Notes != null) {
                    inventory.Notes = model.Notes;
                }
                
            
                if (model.ProductsId != null) {
                    const products = await this.getProducts(model.ProductsId);
                    inventory.Products = products;
                }
                
                if (model.ProductVariantsId != null) {
                    const productVariants = await this.getProductVariants(model.ProductVariantsId);
                    inventory.ProductVariants = productVariants;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     inventory.Client = client;
            // }
            var record = await this._inventoryRepository.save(inventory);
            const result = InventoryMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._inventoryRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._inventoryRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: InventorySearchFilters) => {

        var search : FindManyOptions<Inventory> = {
            relations : {
                // Client: true
                Products: true,
ProductVariants: true,

            },
            where : {
            },
            select : {
                id      : true,
                ChangeType: true,
QuantityChange: true,
QuantityBefore: true,
QuantityAfter: true,
ReferenceType: true,
Notes: true,

                Products: {
id: true,
ProductName: true,
ProductDescription: true,
ProductImage: true,
Price: true,
IsAvailable: true,
ProductType: true,
Quantity: true,
Weight: true,
FinalPrice: true,
},
ProductVariants: {
id: true,
VariantName: true,
VariantType: true,
PriceAdjustments: true,
StockQuantity: true,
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
        
                        if (filters.ChangeType) {
                            search.where['ChangeType'] = Like(`%${filters.ChangeType}%`);
                        }
                        
                        if (filters.QuantityChange) {
                            search.where['QuantityChange'] = Like(`%${filters.QuantityChange}%`);
                        }
                        
                        if (filters.QuantityBefore) {
                            search.where['QuantityBefore'] = Like(`%${filters.QuantityBefore}%`);
                        }
                        
                        if (filters.QuantityAfter) {
                            search.where['QuantityAfter'] = Like(`%${filters.QuantityAfter}%`);
                        }
                        
                        if (filters.ReferenceType) {
                            search.where['ReferenceType'] = Like(`%${filters.ReferenceType}%`);
                        }
                        
                        if (filters.Notes) {
                            search.where['Notes'] = Like(`%${filters.Notes}%`);
                        }
                        

        return search;
    };

    //#endregion

                private async getProducts(productsId: uuid) {
                    const products = await this._productsRepository.findOne({
                        where: {
                            id: productsId
                        }
                    });
                    if (!products) {
                        ErrorHandler.throwNotFoundError('Products cannot be found');
                    }
                    return products;
                }
                
                private async getProductVariants(productVariantsId: uuid) {
                    const productVariants = await this._productVariantsRepository.findOne({
                        where: {
                            id: productVariantsId
                        }
                    });
                    if (!productVariants) {
                        ErrorHandler.throwNotFoundError('ProductVariants cannot be found');
                    }
                    return productVariants;
                }
                
}
