import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    ProductVariantsCreateModel,
    ProductVariantsResponseDto,
    ProductVariantsSearchFilters,
    ProductVariantsSearchResults,
    ProductVariantsUpdateModel } from '../../../domain.types/product.variants.types';
import { ProductVariantsMapper } from '../../mappers/product.variants.mapper';
import { Products } from '../models/products.entity';
import { Shoppingcart } from '../models/shoppingcart.entity';
import { OrderItems } from '../models/order.items.entity';
import { Inventory } from '../models/inventory.entity';

import { ProductVariants } from '../models/product.variants.entity';

///////////////////////////////////////////////////////////////////////

export class ProductVariantsService extends BaseService {

    //#region Repositories

    _productsRepository: Repository<Products> = Source.getRepository(Products);

_shoppingcartRepository: Repository<Shoppingcart> = Source.getRepository(Shoppingcart);

_orderItemsRepository: Repository<OrderItems> = Source.getRepository(OrderItems);

_inventoryRepository: Repository<Inventory> = Source.getRepository(Inventory);


    _productVariantsRepository: Repository<ProductVariants> = Source.getRepository(ProductVariants);

    //#endregion

    public create = async (createModel: ProductVariantsCreateModel)
        : Promise<ProductVariantsResponseDto> => {

        const products = await this.getProducts(createModel.ProductsId);


        const productVariants = this._productVariantsRepository.create({
            Products : products,

            VariantName : createModel.VariantName,
VariantType : createModel.VariantType,
PriceAdjustments : createModel.PriceAdjustments,
StockQuantity : createModel.StockQuantity,

        });
        var record = await this._productVariantsRepository.save(productVariants);
        const result = ProductVariantsMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<ProductVariantsResponseDto> => {
        try {
            var productVariants = await this._productVariantsRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Products: true,

                }
            });
            return ProductVariantsMapper.toResponseDto(productVariants);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: ProductVariantsSearchFilters)
        : Promise<ProductVariantsSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._productVariantsRepository.findAndCount(search);
            const searchResults: ProductVariantsSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => ProductVariantsMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: ProductVariantsUpdateModel)
        : Promise<ProductVariantsResponseDto> => {
        try {
            const productVariants = await this._productVariantsRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!productVariants) {
                ErrorHandler.throwNotFoundError('Product variants not found!');
            }
            
                if (model.VariantName !== undefined && model.VariantName != null) {
                    productVariants.VariantName = model.VariantName;
                }
                
                if (model.VariantType !== undefined && model.VariantType != null) {
                    productVariants.VariantType = model.VariantType;
                }
                
                if (model.PriceAdjustments !== undefined && model.PriceAdjustments != null) {
                    productVariants.PriceAdjustments = model.PriceAdjustments;
                }
                
                if (model.StockQuantity !== undefined && model.StockQuantity != null) {
                    productVariants.StockQuantity = model.StockQuantity;
                }
                
            
                if (model.ProductsId != null) {
                    const products = await this.getProducts(model.ProductsId);
                    productVariants.Products = products;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     productVariants.Client = client;
            // }
            var record = await this._productVariantsRepository.save(productVariants);
            const result = ProductVariantsMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._productVariantsRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._productVariantsRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: ProductVariantsSearchFilters) => {

        var search : FindManyOptions<ProductVariants> = {
            relations : {
                // Client: true
                Products: true,

            },
            where : {
            },
            select : {
                id      : true,
                VariantName: true,
VariantType: true,
PriceAdjustments: true,
StockQuantity: true,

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

                // Client       : {
                //     id  : true,
                //     Name: true,
                //     Code: true,
                // },
                CreatedAt  : true,
                UpdatedAt  : true,
            }
        };
        
                        if (filters.VariantName) {
                            search.where['VariantName'] = Like(`%${filters.VariantName}%`);
                        }
                        
                        if (filters.VariantType) {
                            search.where['VariantType'] = Like(`%${filters.VariantType}%`);
                        }
                        
                        if (filters.PriceAdjustments) {
                            search.where['PriceAdjustments'] = Like(`%${filters.PriceAdjustments}%`);
                        }
                        
                        if (filters.StockQuantity) {
                            search.where['StockQuantity'] = Like(`%${filters.StockQuantity}%`);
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
                
}
