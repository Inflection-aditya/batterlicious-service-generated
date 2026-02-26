import { FindManyOptions, Like, Repository } from 'typeorm';
import { logger } from '../../../logger/logger';
import { ErrorHandler } from '../../../common/error.handling/error.handler';
import { uuid } from '../../../domain.types/miscellaneous/system.types';
import { Source } from '../typeorm.database.connector';


import { BaseService } from './base.service';
import {
    ShoppingcartCreateModel,
    ShoppingcartResponseDto,
    ShoppingcartSearchFilters,
    ShoppingcartSearchResults,
    ShoppingcartUpdateModel } from '../../../domain.types/shoppingcart.types';
import { ShoppingcartMapper } from '../../mappers/shoppingcart.mapper';
import { Products } from '../models/products.entity';
import { Vendors } from '../models/vendors.entity';
import { ProductVariants } from '../models/product.variants.entity';

import { Shoppingcart } from '../models/shoppingcart.entity';

///////////////////////////////////////////////////////////////////////

export class ShoppingcartService extends BaseService {

    //#region Repositories

    _productsRepository: Repository<Products> = Source.getRepository(Products);

_vendorsRepository: Repository<Vendors> = Source.getRepository(Vendors);

_productVariantsRepository: Repository<ProductVariants> = Source.getRepository(ProductVariants);


    _shoppingcartRepository: Repository<Shoppingcart> = Source.getRepository(Shoppingcart);

    //#endregion

    public create = async (createModel: ShoppingcartCreateModel)
        : Promise<ShoppingcartResponseDto> => {

        const products = await this.getProducts(createModel.ProductsId);
const vendors = await this.getVendors(createModel.VendorsId);
const productVariants = await this.getProductVariants(createModel.ProductVariantsId);


        const shoppingcart = this._shoppingcartRepository.create({
            Products : products,
Vendors : vendors,
ProductVariants : productVariants,

            UserId : createModel.UserId,
Quantity : createModel.Quantity,
UnitPrice : createModel.UnitPrice,
SpecialInstructions : createModel.SpecialInstructions,
AddedAt : createModel.AddedAt,

        });
        var record = await this._shoppingcartRepository.save(shoppingcart);
        const result = ShoppingcartMapper.toResponseDto(record);

        return result;
    };

    public getById = async (id: uuid): Promise<ShoppingcartResponseDto> => {
        try {
            var shoppingcart = await this._shoppingcartRepository.findOne({
                where : {
                    id : id
                },
                relations: {
                    // Client: true
                    Products: true,
Vendors: true,
ProductVariants: true,

                }
            });
            return ShoppingcartMapper.toResponseDto(shoppingcart);
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public search = async (filters: ShoppingcartSearchFilters)
        : Promise<ShoppingcartSearchResults> => {
        try {
            var search = this.getSearchObject(filters);
            var { search, pageIndex, limit, order, orderByColumn } = this.addSortingAndPagination(search, filters);
            const [list, count] = await this._shoppingcartRepository.findAndCount(search);
            const searchResults: ShoppingcartSearchResults = {
                TotalCount     : count,
                RetrievedCount : list.length,
                PageIndex      : pageIndex,
                ItemsPerPage   : limit,
                Order          : order === 'DESC' ? 'descending' : 'ascending',
                OrderedBy      : orderByColumn,
                Items          : list.map(x => ShoppingcartMapper.toResponseDto(x)),
            };
            return searchResults;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwDbAccessError('DB Error: Unable to search records!', error);
        }
    };

    public update = async (id: uuid, model: ShoppingcartUpdateModel)
        : Promise<ShoppingcartResponseDto> => {
        try {
            const shoppingcart = await this._shoppingcartRepository.findOne({
                where : {
                    id : id
                }
            });
            if (!shoppingcart) {
                ErrorHandler.throwNotFoundError('Shoppingcart not found!');
            }
            
                if (model.UserId !== undefined && model.UserId != null) {
                    shoppingcart.UserId = model.UserId;
                }
                
                if (model.Quantity !== undefined && model.Quantity != null) {
                    shoppingcart.Quantity = model.Quantity;
                }
                
                if (model.UnitPrice !== undefined && model.UnitPrice != null) {
                    shoppingcart.UnitPrice = model.UnitPrice;
                }
                
                if (model.SpecialInstructions !== undefined && model.SpecialInstructions != null) {
                    shoppingcart.SpecialInstructions = model.SpecialInstructions;
                }
                
                if (model.AddedAt !== undefined && model.AddedAt != null) {
                    shoppingcart.AddedAt = model.AddedAt;
                }
                
            
                if (model.ProductsId != null) {
                    const products = await this.getProducts(model.ProductsId);
                    shoppingcart.Products = products;
                }
                
                if (model.VendorsId != null) {
                    const vendors = await this.getVendors(model.VendorsId);
                    shoppingcart.Vendors = vendors;
                }
                
                if (model.ProductVariantsId != null) {
                    const productVariants = await this.getProductVariants(model.ProductVariantsId);
                    shoppingcart.ProductVariants = productVariants;
                }
                
            // if (model.ClientId != null) {
            //     const client = await this.getClient(model.ClientId);
            //     shoppingcart.Client = client;
            // }
            var record = await this._shoppingcartRepository.save(shoppingcart);
            const result = ShoppingcartMapper.toResponseDto(record);

            return result;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    public delete = async (id: string): Promise<boolean> => {
        try {
            var record = await this._shoppingcartRepository.findOne({
                where : {
                    id : id
                }
            });
            var result = await this._shoppingcartRepository.remove(record);

            return result != null;
        } catch (error) {
            logger.error(error.message);
            ErrorHandler.throwInternalServerError(error.message, error);
        }
    };

    //#region Privates

    private getSearchObject = (filters: ShoppingcartSearchFilters) => {

        var search : FindManyOptions<Shoppingcart> = {
            relations : {
                // Client: true
                Products: true,
Vendors: true,
ProductVariants: true,

            },
            where : {
            },
            select : {
                id      : true,
                UserId: true,
Quantity: true,
UnitPrice: true,
SpecialInstructions: true,
AddedAt: true,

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
        
                        if (filters.UserId) {
                            search.where['UserId'] = Like(`%${filters.UserId}%`);
                        }
                        
                        if (filters.Quantity) {
                            search.where['Quantity'] = Like(`%${filters.Quantity}%`);
                        }
                        
                        if (filters.UnitPrice) {
                            search.where['UnitPrice'] = Like(`%${filters.UnitPrice}%`);
                        }
                        
                        if (filters.SpecialInstructions) {
                            search.where['SpecialInstructions'] = Like(`%${filters.SpecialInstructions}%`);
                        }
                        
                        if (filters.AddedAt) {
                            search.where['AddedAt'] = Like(`%${filters.AddedAt}%`);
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
