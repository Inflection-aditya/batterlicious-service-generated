import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('UserSubscription API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create user-subscriptions', function (done) {
        loadUserSubscriptionCreateModel();
        const createModel = getTestData('UserSubscriptionCreateModel');
        agent
        .post('/api/v1/user-subscriptions')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_SUBSCRIPTION_ID');
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('SubscriptionPlanId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('DeliveryTime');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('StartDate');
            expect(response.body.Data).to.have.property('EndDate');
            expect(response.body.Data).to.have.property('SubscriptionName');
            expect(response.body.Data).to.have.property('TotalAmount');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('UserSubscriptionCreateModel').UsersAddressId);
            expect(response.body.Data.SubscriptionPlanId).to.equal(getTestData('UserSubscriptionCreateModel').SubscriptionPlanId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserSubscriptionCreateModel').UserId);
            expect(response.body.Data.DeliveryTime).to.equal(getTestData('UserSubscriptionCreateModel').DeliveryTime);
            expect(response.body.Data.Status).to.equal(getTestData('UserSubscriptionCreateModel').Status);
            expect(response.body.Data.StartDate).to.equal(getTestData('UserSubscriptionCreateModel').StartDate);
            expect(response.body.Data.EndDate).to.equal(getTestData('UserSubscriptionCreateModel').EndDate);
            expect(response.body.Data.SubscriptionName).to.equal(getTestData('UserSubscriptionCreateModel').SubscriptionName);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('UserSubscriptionCreateModel').TotalAmount);
            
        })
        .expect(201, done);
    });
    
    it('Get user-subscriptions by id', function (done) {
        agent
        .get(`/api/v1/user-subscriptions/${getTestData('USER_SUBSCRIPTION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('SubscriptionPlanId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('DeliveryTime');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('StartDate');
            expect(response.body.Data).to.have.property('EndDate');
            expect(response.body.Data).to.have.property('SubscriptionName');
            expect(response.body.Data).to.have.property('TotalAmount');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('UserSubscriptionCreateModel').UsersAddressId);
            expect(response.body.Data.SubscriptionPlanId).to.equal(getTestData('UserSubscriptionCreateModel').SubscriptionPlanId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserSubscriptionCreateModel').UserId);
            expect(response.body.Data.DeliveryTime).to.equal(getTestData('UserSubscriptionCreateModel').DeliveryTime);
            expect(response.body.Data.Status).to.equal(getTestData('UserSubscriptionCreateModel').Status);
            expect(response.body.Data.StartDate).to.equal(getTestData('UserSubscriptionCreateModel').StartDate);
            expect(response.body.Data.EndDate).to.equal(getTestData('UserSubscriptionCreateModel').EndDate);
            expect(response.body.Data.SubscriptionName).to.equal(getTestData('UserSubscriptionCreateModel').SubscriptionName);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('UserSubscriptionCreateModel').TotalAmount);
            
        })
        .expect(200, done);
    });
    
    it('Search user-subscriptions records', function (done) {
        loadUserSubscriptionQueryString();
        agent
        .get(`/api/v1/user-subscriptions/search${loadUserSubscriptionQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.UserSubscriptionRecords).to.have.property('TotalCount');
            expect(response.body.Data.UserSubscriptionRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.UserSubscriptionRecords).to.have.property('PageIndex');
            expect(response.body.Data.UserSubscriptionRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.UserSubscriptionRecords).to.have.property('Order');
            expect(response.body.Data.UserSubscriptionRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.UserSubscriptionRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.UserSubscriptionRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update user-subscriptions', function (done) {
        loadUserSubscriptionUpdateModel();
        const updateModel = getTestData('UserSubscriptionUpdateModel');
        agent
        .put(`/api/v1/user-subscriptions/${getTestData('USER_SUBSCRIPTION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('SubscriptionPlanId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('DeliveryTime');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('StartDate');
            expect(response.body.Data).to.have.property('EndDate');
            expect(response.body.Data).to.have.property('SubscriptionName');
            expect(response.body.Data).to.have.property('TotalAmount');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('UserSubscriptionUpdateModel').UsersAddressId);
            expect(response.body.Data.SubscriptionPlanId).to.equal(getTestData('UserSubscriptionUpdateModel').SubscriptionPlanId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserSubscriptionUpdateModel').UserId);
            expect(response.body.Data.DeliveryTime).to.equal(getTestData('UserSubscriptionUpdateModel').DeliveryTime);
            expect(response.body.Data.Status).to.equal(getTestData('UserSubscriptionUpdateModel').Status);
            expect(response.body.Data.StartDate).to.equal(getTestData('UserSubscriptionUpdateModel').StartDate);
            expect(response.body.Data.EndDate).to.equal(getTestData('UserSubscriptionUpdateModel').EndDate);
            expect(response.body.Data.SubscriptionName).to.equal(getTestData('UserSubscriptionUpdateModel').SubscriptionName);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('UserSubscriptionUpdateModel').TotalAmount);
            
        })
        .expect(200, done);
    });
    
    it('Delete user-subscriptions', function (done) {
        agent
        .delete(`/api/v1/user-subscriptions/${getTestData('USER_SUBSCRIPTION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create user-subscriptions again', function (done) {
        loadUserSubscriptionCreateModel();
        const createModel = getTestData('UserSubscriptionCreateModel');
        agent
        .post('/api/v1/user-subscriptions')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_SUBSCRIPTION_ID');
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('SubscriptionPlanId');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('DeliveryTime');
            expect(response.body.Data).to.have.property('Status');
            expect(response.body.Data).to.have.property('StartDate');
            expect(response.body.Data).to.have.property('EndDate');
            expect(response.body.Data).to.have.property('SubscriptionName');
            expect(response.body.Data).to.have.property('TotalAmount');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('UserSubscriptionCreateModel').UsersAddressId);
            expect(response.body.Data.SubscriptionPlanId).to.equal(getTestData('UserSubscriptionCreateModel').SubscriptionPlanId);
            expect(response.body.Data.UserId).to.equal(getTestData('UserSubscriptionCreateModel').UserId);
            expect(response.body.Data.DeliveryTime).to.equal(getTestData('UserSubscriptionCreateModel').DeliveryTime);
            expect(response.body.Data.Status).to.equal(getTestData('UserSubscriptionCreateModel').Status);
            expect(response.body.Data.StartDate).to.equal(getTestData('UserSubscriptionCreateModel').StartDate);
            expect(response.body.Data.EndDate).to.equal(getTestData('UserSubscriptionCreateModel').EndDate);
            expect(response.body.Data.SubscriptionName).to.equal(getTestData('UserSubscriptionCreateModel').SubscriptionName);
            expect(response.body.Data.TotalAmount).to.equal(getTestData('UserSubscriptionCreateModel').TotalAmount);
            
        })
        .expect(201, done);
    });
});

export const loadUserSubscriptionCreateModel = async () => {
    const model = {
        UsersAddressId: getTestData("USERS_ADDRESS_ID"),
        SubscriptionPlanId: getTestData("SUBSCRIPTION_PLAN_ID"),
        UserId: getTestData('USER_ID'),
        DeliveryTime: faker.date.past().toISOString(),
        Status: "paused",
        StartDate: faker.date.soon({ days: 10 }).toISOString(),
        EndDate: faker.date.soon({ days: 30 }).toISOString(),
        SubscriptionName: faker.person.fullName(),
        TotalAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'UserSubscriptionCreateModel');
};

export const loadUserSubscriptionUpdateModel = async () => {
    const model = {
        UsersAddressId: getTestData("USERS_ADDRESS_ID"),
        SubscriptionPlanId: getTestData("SUBSCRIPTION_PLAN_ID"),
        UserId: getTestData('USER_ID'),
        DeliveryTime: faker.date.past().toISOString(),
        Status: "paused",
        StartDate: faker.date.soon({ days: 10 }).toISOString(),
        EndDate: faker.date.soon({ days: 30 }).toISOString(),
        SubscriptionName: faker.person.fullName(),
        TotalAmount: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'UserSubscriptionUpdateModel');
};

function loadUserSubscriptionQueryString() {
    const queryString = '?';
    return queryString;
}
