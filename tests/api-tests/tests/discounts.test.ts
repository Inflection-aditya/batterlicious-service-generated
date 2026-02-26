import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('Discounts API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create discounts', function (done) {
        loadDiscountsCreateModel();
        const createModel = getTestData('DiscountsCreateModel');
        agent
        .post('/api/v1/discounts')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DISCOUNTS_ID');
            expect(response.body.Data).to.have.property('ProductCategoriesId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DiscountName');
            expect(response.body.Data).to.have.property('DiscountType');
            expect(response.body.Data).to.have.property('DiscountValue');
            expect(response.body.Data).to.have.property('MaxDiscountAmount');
            expect(response.body.Data).to.have.property('MinPurchaseAmount');
            expect(response.body.Data).to.have.property('ApplicableTo');
            expect(response.body.Data).to.have.property('CounponCode');
            expect(response.body.Data).to.have.property('UsageLimit');
            expect(response.body.Data).to.have.property('ValidFrom');
            expect(response.body.Data).to.have.property('ValidTo');
            
            expect(response.body.Data.ProductCategoriesId).to.equal(getTestData('DiscountsCreateModel').ProductCategoriesId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('DiscountsCreateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('DiscountsCreateModel').VendorsId);
            expect(response.body.Data.DiscountName).to.equal(getTestData('DiscountsCreateModel').DiscountName);
            expect(response.body.Data.DiscountType).to.equal(getTestData('DiscountsCreateModel').DiscountType);
            expect(response.body.Data.DiscountValue).to.equal(getTestData('DiscountsCreateModel').DiscountValue);
            expect(response.body.Data.MaxDiscountAmount).to.equal(getTestData('DiscountsCreateModel').MaxDiscountAmount);
            expect(response.body.Data.MinPurchaseAmount).to.equal(getTestData('DiscountsCreateModel').MinPurchaseAmount);
            expect(response.body.Data.ApplicableTo).to.equal(getTestData('DiscountsCreateModel').ApplicableTo);
            expect(response.body.Data.CounponCode).to.equal(getTestData('DiscountsCreateModel').CounponCode);
            expect(response.body.Data.UsageLimit).to.equal(getTestData('DiscountsCreateModel').UsageLimit);
            expect(response.body.Data.ValidFrom).to.equal(getTestData('DiscountsCreateModel').ValidFrom);
            expect(response.body.Data.ValidTo).to.equal(getTestData('DiscountsCreateModel').ValidTo);
            
        })
        .expect(201, done);
    });
    
    it('Get discounts by id', function (done) {
        agent
        .get(`/api/v1/discounts/${getTestData('DISCOUNTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductCategoriesId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DiscountName');
            expect(response.body.Data).to.have.property('DiscountType');
            expect(response.body.Data).to.have.property('DiscountValue');
            expect(response.body.Data).to.have.property('MaxDiscountAmount');
            expect(response.body.Data).to.have.property('MinPurchaseAmount');
            expect(response.body.Data).to.have.property('ApplicableTo');
            expect(response.body.Data).to.have.property('CounponCode');
            expect(response.body.Data).to.have.property('UsageLimit');
            expect(response.body.Data).to.have.property('ValidFrom');
            expect(response.body.Data).to.have.property('ValidTo');
            
            expect(response.body.Data.ProductCategoriesId).to.equal(getTestData('DiscountsCreateModel').ProductCategoriesId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('DiscountsCreateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('DiscountsCreateModel').VendorsId);
            expect(response.body.Data.DiscountName).to.equal(getTestData('DiscountsCreateModel').DiscountName);
            expect(response.body.Data.DiscountType).to.equal(getTestData('DiscountsCreateModel').DiscountType);
            expect(response.body.Data.DiscountValue).to.equal(getTestData('DiscountsCreateModel').DiscountValue);
            expect(response.body.Data.MaxDiscountAmount).to.equal(getTestData('DiscountsCreateModel').MaxDiscountAmount);
            expect(response.body.Data.MinPurchaseAmount).to.equal(getTestData('DiscountsCreateModel').MinPurchaseAmount);
            expect(response.body.Data.ApplicableTo).to.equal(getTestData('DiscountsCreateModel').ApplicableTo);
            expect(response.body.Data.CounponCode).to.equal(getTestData('DiscountsCreateModel').CounponCode);
            expect(response.body.Data.UsageLimit).to.equal(getTestData('DiscountsCreateModel').UsageLimit);
            expect(response.body.Data.ValidFrom).to.equal(getTestData('DiscountsCreateModel').ValidFrom);
            expect(response.body.Data.ValidTo).to.equal(getTestData('DiscountsCreateModel').ValidTo);
            
        })
        .expect(200, done);
    });
    
    it('Search discounts records', function (done) {
        loadDiscountsQueryString();
        agent
        .get(`/api/v1/discounts/search${loadDiscountsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.DiscountsRecords).to.have.property('TotalCount');
            expect(response.body.Data.DiscountsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.DiscountsRecords).to.have.property('PageIndex');
            expect(response.body.Data.DiscountsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.DiscountsRecords).to.have.property('Order');
            expect(response.body.Data.DiscountsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.DiscountsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.DiscountsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update discounts', function (done) {
        loadDiscountsUpdateModel();
        const updateModel = getTestData('DiscountsUpdateModel');
        agent
        .put(`/api/v1/discounts/${getTestData('DISCOUNTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('ProductCategoriesId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DiscountName');
            expect(response.body.Data).to.have.property('DiscountType');
            expect(response.body.Data).to.have.property('DiscountValue');
            expect(response.body.Data).to.have.property('MaxDiscountAmount');
            expect(response.body.Data).to.have.property('MinPurchaseAmount');
            expect(response.body.Data).to.have.property('ApplicableTo');
            expect(response.body.Data).to.have.property('CounponCode');
            expect(response.body.Data).to.have.property('UsageLimit');
            expect(response.body.Data).to.have.property('ValidFrom');
            expect(response.body.Data).to.have.property('ValidTo');
            
            expect(response.body.Data.ProductCategoriesId).to.equal(getTestData('DiscountsUpdateModel').ProductCategoriesId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('DiscountsUpdateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('DiscountsUpdateModel').VendorsId);
            expect(response.body.Data.DiscountName).to.equal(getTestData('DiscountsUpdateModel').DiscountName);
            expect(response.body.Data.DiscountType).to.equal(getTestData('DiscountsUpdateModel').DiscountType);
            expect(response.body.Data.DiscountValue).to.equal(getTestData('DiscountsUpdateModel').DiscountValue);
            expect(response.body.Data.MaxDiscountAmount).to.equal(getTestData('DiscountsUpdateModel').MaxDiscountAmount);
            expect(response.body.Data.MinPurchaseAmount).to.equal(getTestData('DiscountsUpdateModel').MinPurchaseAmount);
            expect(response.body.Data.ApplicableTo).to.equal(getTestData('DiscountsUpdateModel').ApplicableTo);
            expect(response.body.Data.CounponCode).to.equal(getTestData('DiscountsUpdateModel').CounponCode);
            expect(response.body.Data.UsageLimit).to.equal(getTestData('DiscountsUpdateModel').UsageLimit);
            expect(response.body.Data.ValidFrom).to.equal(getTestData('DiscountsUpdateModel').ValidFrom);
            expect(response.body.Data.ValidTo).to.equal(getTestData('DiscountsUpdateModel').ValidTo);
            
        })
        .expect(200, done);
    });
    
    it('Delete discounts', function (done) {
        agent
        .delete(`/api/v1/discounts/${getTestData('DISCOUNTS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create discounts again', function (done) {
        loadDiscountsCreateModel();
        const createModel = getTestData('DiscountsCreateModel');
        agent
        .post('/api/v1/discounts')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'DISCOUNTS_ID');
            expect(response.body.Data).to.have.property('ProductCategoriesId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DiscountName');
            expect(response.body.Data).to.have.property('DiscountType');
            expect(response.body.Data).to.have.property('DiscountValue');
            expect(response.body.Data).to.have.property('MaxDiscountAmount');
            expect(response.body.Data).to.have.property('MinPurchaseAmount');
            expect(response.body.Data).to.have.property('ApplicableTo');
            expect(response.body.Data).to.have.property('CounponCode');
            expect(response.body.Data).to.have.property('UsageLimit');
            expect(response.body.Data).to.have.property('ValidFrom');
            expect(response.body.Data).to.have.property('ValidTo');
            
            expect(response.body.Data.ProductCategoriesId).to.equal(getTestData('DiscountsCreateModel').ProductCategoriesId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('DiscountsCreateModel').ProductsId);
            expect(response.body.Data.VendorsId).to.equal(getTestData('DiscountsCreateModel').VendorsId);
            expect(response.body.Data.DiscountName).to.equal(getTestData('DiscountsCreateModel').DiscountName);
            expect(response.body.Data.DiscountType).to.equal(getTestData('DiscountsCreateModel').DiscountType);
            expect(response.body.Data.DiscountValue).to.equal(getTestData('DiscountsCreateModel').DiscountValue);
            expect(response.body.Data.MaxDiscountAmount).to.equal(getTestData('DiscountsCreateModel').MaxDiscountAmount);
            expect(response.body.Data.MinPurchaseAmount).to.equal(getTestData('DiscountsCreateModel').MinPurchaseAmount);
            expect(response.body.Data.ApplicableTo).to.equal(getTestData('DiscountsCreateModel').ApplicableTo);
            expect(response.body.Data.CounponCode).to.equal(getTestData('DiscountsCreateModel').CounponCode);
            expect(response.body.Data.UsageLimit).to.equal(getTestData('DiscountsCreateModel').UsageLimit);
            expect(response.body.Data.ValidFrom).to.equal(getTestData('DiscountsCreateModel').ValidFrom);
            expect(response.body.Data.ValidTo).to.equal(getTestData('DiscountsCreateModel').ValidTo);
            
        })
        .expect(201, done);
    });
});

export const loadDiscountsCreateModel = async () => {
    const model = {
        ProductCategoriesId: getTestData("PRODUCT_CATEGORIES_ID"),
        ProductsId: getTestData("PRODUCTS_ID"),
        VendorsId: getTestData("VENDORS_ID"),
        DiscountName: faker.person.fullName(),
        DiscountType: "FreeShipping",
        DiscountValue: faker.number.int({ min: 1, max: 10000 }),
        MaxDiscountAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        MinPurchaseAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        ApplicableTo: faker.lorem.sentence(3),
        CounponCode: faker.lorem.sentence(3),
        UsageLimit: faker.number.int({ min: 1, max: 10000 }),
        ValidFrom: faker.date.past().toISOString(),
        ValidTo: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'DiscountsCreateModel');
};

export const loadDiscountsUpdateModel = async () => {
    const model = {
        ProductCategoriesId: getTestData("PRODUCT_CATEGORIES_ID"),
        ProductsId: getTestData("PRODUCTS_ID"),
        VendorsId: getTestData("VENDORS_ID"),
        DiscountName: faker.person.fullName(),
        DiscountType: "FreeShipping",
        DiscountValue: faker.number.int({ min: 1, max: 10000 }),
        MaxDiscountAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        MinPurchaseAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        ApplicableTo: faker.lorem.sentence(3),
        CounponCode: faker.lorem.sentence(3),
        UsageLimit: faker.number.int({ min: 1, max: 10000 }),
        ValidFrom: faker.date.past().toISOString(),
        ValidTo: faker.lorem.sentence(3),
        
    };
    setTestData(model, 'DiscountsUpdateModel');
};

function loadDiscountsQueryString() {
    const queryString = '?';
    return queryString;
}
