import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('UserReviews API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create user-reviews', function (done) {
        loadUserReviewsCreateModel();
        const createModel = getTestData('UserReviewsCreateModel');
        agent
        .post('/api/v1/user-reviews')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_REVIEWS_ID');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('ReviewType');
            expect(response.body.Data).to.have.property('OverallRating');
            expect(response.body.Data).to.have.property('FoodQualityRating');
            expect(response.body.Data).to.have.property('PackagingRating');
            expect(response.body.Data).to.have.property('ValueRating');
            expect(response.body.Data).to.have.property('ServiceRating');
            expect(response.body.Data).to.have.property('ReviewTitle');
            expect(response.body.Data).to.have.property('ReviewText');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('UserReviewsCreateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('UserReviewsCreateModel').DeliveryPartnerId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('UserReviewsCreateModel').ProductsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('UserReviewsCreateModel').OrderId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserReviewsCreateModel').UserId);
            expect(response.body.Data.ReviewType).to.equal(getTestData('UserReviewsCreateModel').ReviewType);
            expect(response.body.Data.OverallRating).to.equal(getTestData('UserReviewsCreateModel').OverallRating);
            expect(response.body.Data.FoodQualityRating).to.equal(getTestData('UserReviewsCreateModel').FoodQualityRating);
            expect(response.body.Data.PackagingRating).to.equal(getTestData('UserReviewsCreateModel').PackagingRating);
            expect(response.body.Data.ValueRating).to.equal(getTestData('UserReviewsCreateModel').ValueRating);
            expect(response.body.Data.ServiceRating).to.equal(getTestData('UserReviewsCreateModel').ServiceRating);
            expect(response.body.Data.ReviewTitle).to.equal(getTestData('UserReviewsCreateModel').ReviewTitle);
            expect(response.body.Data.ReviewText).to.equal(getTestData('UserReviewsCreateModel').ReviewText);
            
        })
        .expect(201, done);
    });
    
    it('Get user-reviews by id', function (done) {
        agent
        .get(`/api/v1/user-reviews/${getTestData('USER_REVIEWS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('ReviewType');
            expect(response.body.Data).to.have.property('OverallRating');
            expect(response.body.Data).to.have.property('FoodQualityRating');
            expect(response.body.Data).to.have.property('PackagingRating');
            expect(response.body.Data).to.have.property('ValueRating');
            expect(response.body.Data).to.have.property('ServiceRating');
            expect(response.body.Data).to.have.property('ReviewTitle');
            expect(response.body.Data).to.have.property('ReviewText');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('UserReviewsCreateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('UserReviewsCreateModel').DeliveryPartnerId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('UserReviewsCreateModel').ProductsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('UserReviewsCreateModel').OrderId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserReviewsCreateModel').UserId);
            expect(response.body.Data.ReviewType).to.equal(getTestData('UserReviewsCreateModel').ReviewType);
            expect(response.body.Data.OverallRating).to.equal(getTestData('UserReviewsCreateModel').OverallRating);
            expect(response.body.Data.FoodQualityRating).to.equal(getTestData('UserReviewsCreateModel').FoodQualityRating);
            expect(response.body.Data.PackagingRating).to.equal(getTestData('UserReviewsCreateModel').PackagingRating);
            expect(response.body.Data.ValueRating).to.equal(getTestData('UserReviewsCreateModel').ValueRating);
            expect(response.body.Data.ServiceRating).to.equal(getTestData('UserReviewsCreateModel').ServiceRating);
            expect(response.body.Data.ReviewTitle).to.equal(getTestData('UserReviewsCreateModel').ReviewTitle);
            expect(response.body.Data.ReviewText).to.equal(getTestData('UserReviewsCreateModel').ReviewText);
            
        })
        .expect(200, done);
    });
    
    it('Search user-reviews records', function (done) {
        loadUserReviewsQueryString();
        agent
        .get(`/api/v1/user-reviews/search${loadUserReviewsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.UserReviewsRecords).to.have.property('TotalCount');
            expect(response.body.Data.UserReviewsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.UserReviewsRecords).to.have.property('PageIndex');
            expect(response.body.Data.UserReviewsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.UserReviewsRecords).to.have.property('Order');
            expect(response.body.Data.UserReviewsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.UserReviewsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.UserReviewsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update user-reviews', function (done) {
        loadUserReviewsUpdateModel();
        const updateModel = getTestData('UserReviewsUpdateModel');
        agent
        .put(`/api/v1/user-reviews/${getTestData('USER_REVIEWS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('ReviewType');
            expect(response.body.Data).to.have.property('OverallRating');
            expect(response.body.Data).to.have.property('FoodQualityRating');
            expect(response.body.Data).to.have.property('PackagingRating');
            expect(response.body.Data).to.have.property('ValueRating');
            expect(response.body.Data).to.have.property('ServiceRating');
            expect(response.body.Data).to.have.property('ReviewTitle');
            expect(response.body.Data).to.have.property('ReviewText');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('UserReviewsUpdateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('UserReviewsUpdateModel').DeliveryPartnerId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('UserReviewsUpdateModel').ProductsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('UserReviewsUpdateModel').OrderId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserReviewsUpdateModel').UserId);
            expect(response.body.Data.ReviewType).to.equal(getTestData('UserReviewsUpdateModel').ReviewType);
            expect(response.body.Data.OverallRating).to.equal(getTestData('UserReviewsUpdateModel').OverallRating);
            expect(response.body.Data.FoodQualityRating).to.equal(getTestData('UserReviewsUpdateModel').FoodQualityRating);
            expect(response.body.Data.PackagingRating).to.equal(getTestData('UserReviewsUpdateModel').PackagingRating);
            expect(response.body.Data.ValueRating).to.equal(getTestData('UserReviewsUpdateModel').ValueRating);
            expect(response.body.Data.ServiceRating).to.equal(getTestData('UserReviewsUpdateModel').ServiceRating);
            expect(response.body.Data.ReviewTitle).to.equal(getTestData('UserReviewsUpdateModel').ReviewTitle);
            expect(response.body.Data.ReviewText).to.equal(getTestData('UserReviewsUpdateModel').ReviewText);
            
        })
        .expect(200, done);
    });
    
    it('Delete user-reviews', function (done) {
        agent
        .delete(`/api/v1/user-reviews/${getTestData('USER_REVIEWS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create user-reviews again', function (done) {
        loadUserReviewsCreateModel();
        const createModel = getTestData('UserReviewsCreateModel');
        agent
        .post('/api/v1/user-reviews')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_REVIEWS_ID');
            expect(response.body.Data).to.have.property('VendorsId');
            expect(response.body.Data).to.have.property('DeliveryPartnerId');
            expect(response.body.Data).to.have.property('ProductsId');
            expect(response.body.Data).to.have.property('OrderId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('ReviewType');
            expect(response.body.Data).to.have.property('OverallRating');
            expect(response.body.Data).to.have.property('FoodQualityRating');
            expect(response.body.Data).to.have.property('PackagingRating');
            expect(response.body.Data).to.have.property('ValueRating');
            expect(response.body.Data).to.have.property('ServiceRating');
            expect(response.body.Data).to.have.property('ReviewTitle');
            expect(response.body.Data).to.have.property('ReviewText');
            
            expect(response.body.Data.VendorsId).to.equal(getTestData('UserReviewsCreateModel').VendorsId);
            expect(response.body.Data.DeliveryPartnerId).to.equal(getTestData('UserReviewsCreateModel').DeliveryPartnerId);
            expect(response.body.Data.ProductsId).to.equal(getTestData('UserReviewsCreateModel').ProductsId);
            expect(response.body.Data.OrderId).to.equal(getTestData('UserReviewsCreateModel').OrderId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserReviewsCreateModel').UserId);
            expect(response.body.Data.ReviewType).to.equal(getTestData('UserReviewsCreateModel').ReviewType);
            expect(response.body.Data.OverallRating).to.equal(getTestData('UserReviewsCreateModel').OverallRating);
            expect(response.body.Data.FoodQualityRating).to.equal(getTestData('UserReviewsCreateModel').FoodQualityRating);
            expect(response.body.Data.PackagingRating).to.equal(getTestData('UserReviewsCreateModel').PackagingRating);
            expect(response.body.Data.ValueRating).to.equal(getTestData('UserReviewsCreateModel').ValueRating);
            expect(response.body.Data.ServiceRating).to.equal(getTestData('UserReviewsCreateModel').ServiceRating);
            expect(response.body.Data.ReviewTitle).to.equal(getTestData('UserReviewsCreateModel').ReviewTitle);
            expect(response.body.Data.ReviewText).to.equal(getTestData('UserReviewsCreateModel').ReviewText);
            
        })
        .expect(201, done);
    });
});

export const loadUserReviewsCreateModel = async () => {
    const model = {
        VendorsId: getTestData("VENDORS_ID"),
        DeliveryPartnerId: getTestData("DELIVERY_PARTNER_ID"),
        ProductsId: getTestData("PRODUCTS_ID"),
        OrderId: getTestData("ORDER_ID"),
        UserId: getTestData('USER_ID'),
        ReviewType: faker.lorem.sentence(3),
        OverallRating: faker.number.int({ min: 1, max: 10000 }),
        FoodQualityRating: faker.number.int({ min: 1, max: 10000 }),
        PackagingRating: faker.number.int({ min: 1, max: 10000 }),
        ValueRating: faker.number.int({ min: 1, max: 10000 }),
        ServiceRating: faker.number.int({ min: 1, max: 10000 }),
        ReviewTitle: faker.lorem.sentence(3),
        ReviewText: faker.lorem.paragraph(),
        
    };
    setTestData(model, 'UserReviewsCreateModel');
};

export const loadUserReviewsUpdateModel = async () => {
    const model = {
        VendorsId: getTestData("VENDORS_ID"),
        DeliveryPartnerId: getTestData("DELIVERY_PARTNER_ID"),
        ProductsId: getTestData("PRODUCTS_ID"),
        OrderId: getTestData("ORDER_ID"),
        UserId: getTestData('USER_ID'),
        ReviewType: faker.lorem.sentence(3),
        OverallRating: faker.number.int({ min: 1, max: 10000 }),
        FoodQualityRating: faker.number.int({ min: 1, max: 10000 }),
        PackagingRating: faker.number.int({ min: 1, max: 10000 }),
        ValueRating: faker.number.int({ min: 1, max: 10000 }),
        ServiceRating: faker.number.int({ min: 1, max: 10000 }),
        ReviewTitle: faker.lorem.sentence(3),
        ReviewText: faker.lorem.paragraph(),
        
    };
    setTestData(model, 'UserReviewsUpdateModel');
};

function loadUserReviewsQueryString() {
    const queryString = '?';
    return queryString;
}
