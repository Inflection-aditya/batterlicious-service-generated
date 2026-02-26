import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('ProductVariants API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create product-variants', function (done) {
        loadProductVariantsCreateModel();
        const createModel = getTestData('ProductVariantsCreateModel');
        agent
        .post('/api/v1/product-variants')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PRODUCT_VARIANTS_ID');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VariantName');
            expect(response.body.Data).to.have.property('VariantType');
            expect(response.body.Data).to.have.property('PriceAdjustments');
            expect(response.body.Data).to.have.property('StockQuantity');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ProductVariantsCreateModel').ProductsId);
            expect(response.body.Data.VariantName).to.equal(getTestData('ProductVariantsCreateModel').VariantName);
            expect(response.body.Data.VariantType).to.equal(getTestData('ProductVariantsCreateModel').VariantType);
            expect(response.body.Data.PriceAdjustments).to.equal(getTestData('ProductVariantsCreateModel').PriceAdjustments);
            expect(response.body.Data.StockQuantity).to.equal(getTestData('ProductVariantsCreateModel').StockQuantity);
            
        })
        .expect(201, done);
    });
    
    it('Get product-variants by id', function (done) {
        agent
        .get(`/api/v1/product-variants/${getTestData('PRODUCT_VARIANTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VariantName');
            expect(response.body.Data).to.have.property('VariantType');
            expect(response.body.Data).to.have.property('PriceAdjustments');
            expect(response.body.Data).to.have.property('StockQuantity');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ProductVariantsCreateModel').ProductsId);
            expect(response.body.Data.VariantName).to.equal(getTestData('ProductVariantsCreateModel').VariantName);
            expect(response.body.Data.VariantType).to.equal(getTestData('ProductVariantsCreateModel').VariantType);
            expect(response.body.Data.PriceAdjustments).to.equal(getTestData('ProductVariantsCreateModel').PriceAdjustments);
            expect(response.body.Data.StockQuantity).to.equal(getTestData('ProductVariantsCreateModel').StockQuantity);
            
        })
        .expect(200, done);
    });
    
    it('Search product-variants records', function (done) {
        loadProductVariantsQueryString();
        agent
        .get(`/api/v1/product-variants/search${loadProductVariantsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.ProductVariantsRecords).to.have.property('TotalCount');
            expect(response.body.Data.ProductVariantsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.ProductVariantsRecords).to.have.property('PageIndex');
            expect(response.body.Data.ProductVariantsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.ProductVariantsRecords).to.have.property('Order');
            expect(response.body.Data.ProductVariantsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.ProductVariantsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.ProductVariantsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update product-variants', function (done) {
        loadProductVariantsUpdateModel();
        const updateModel = getTestData('ProductVariantsUpdateModel');
        agent
        .put(`/api/v1/product-variants/${getTestData('PRODUCT_VARIANTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VariantName');
            expect(response.body.Data).to.have.property('VariantType');
            expect(response.body.Data).to.have.property('PriceAdjustments');
            expect(response.body.Data).to.have.property('StockQuantity');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ProductVariantsUpdateModel').ProductsId);
            expect(response.body.Data.VariantName).to.equal(getTestData('ProductVariantsUpdateModel').VariantName);
            expect(response.body.Data.VariantType).to.equal(getTestData('ProductVariantsUpdateModel').VariantType);
            expect(response.body.Data.PriceAdjustments).to.equal(getTestData('ProductVariantsUpdateModel').PriceAdjustments);
            expect(response.body.Data.StockQuantity).to.equal(getTestData('ProductVariantsUpdateModel').StockQuantity);
            
        })
        .expect(200, done);
    });
    
    it('Delete product-variants', function (done) {
        agent
        .delete(`/api/v1/product-variants/${getTestData('PRODUCT_VARIANTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create product-variants again', function (done) {
        loadProductVariantsCreateModel();
        const createModel = getTestData('ProductVariantsCreateModel');
        agent
        .post('/api/v1/product-variants')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'PRODUCT_VARIANTS_ID');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VariantName');
            expect(response.body.Data).to.have.property('VariantType');
            expect(response.body.Data).to.have.property('PriceAdjustments');
            expect(response.body.Data).to.have.property('StockQuantity');
            
            expect(response.body.Data.ProductsId).to.equal(getTestData('ProductVariantsCreateModel').ProductsId);
            expect(response.body.Data.VariantName).to.equal(getTestData('ProductVariantsCreateModel').VariantName);
            expect(response.body.Data.VariantType).to.equal(getTestData('ProductVariantsCreateModel').VariantType);
            expect(response.body.Data.PriceAdjustments).to.equal(getTestData('ProductVariantsCreateModel').PriceAdjustments);
            expect(response.body.Data.StockQuantity).to.equal(getTestData('ProductVariantsCreateModel').StockQuantity);
            
        })
        .expect(201, done);
    });
});

export const loadProductVariantsCreateModel = async () => {
    const model = {
        ProductsId: getTestData("PRODUCTS_ID"),
        VariantName: faker.person.fullName(),
        VariantType: faker.lorem.sentence(3),
        PriceAdjustments: faker.lorem.sentence(3),
        StockQuantity: faker.number.int({ min: 1, max: 10000 }),
        
    };
    setTestData(model, 'ProductVariantsCreateModel');
};

export const loadProductVariantsUpdateModel = async () => {
    const model = {
        ProductsId: getTestData("PRODUCTS_ID"),
        VariantName: faker.person.fullName(),
        VariantType: faker.lorem.sentence(3),
        PriceAdjustments: faker.lorem.sentence(3),
        StockQuantity: faker.number.int({ min: 1, max: 10000 }),
        
    };
    setTestData(model, 'ProductVariantsUpdateModel');
};

function loadProductVariantsQueryString() {
    const queryString = '?';
    return queryString;
}
