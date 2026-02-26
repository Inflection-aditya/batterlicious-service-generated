import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('UserWallets API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create user-wallets', function (done) {
        loadUserWalletsCreateModel();
        const createModel = getTestData('UserWalletsCreateModel');
        agent
        .post('/api/v1/user-wallets')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_WALLETS_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Balance');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserWalletsCreateModel').UserId);
            expect(response.body.Data.Balance).to.equal(getTestData('UserWalletsCreateModel').Balance);
            
        })
        .expect(201, done);
    });
    
    it('Get user-wallets by id', function (done) {
        agent
        .get(`/api/v1/user-wallets/${getTestData('USER_WALLETS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Balance');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserWalletsCreateModel').UserId);
            expect(response.body.Data.Balance).to.equal(getTestData('UserWalletsCreateModel').Balance);
            
        })
        .expect(200, done);
    });
    
    it('Search user-wallets records', function (done) {
        loadUserWalletsQueryString();
        agent
        .get(`/api/v1/user-wallets/search${loadUserWalletsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.UserWalletsRecords).to.have.property('TotalCount');
            expect(response.body.Data.UserWalletsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.UserWalletsRecords).to.have.property('PageIndex');
            expect(response.body.Data.UserWalletsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.UserWalletsRecords).to.have.property('Order');
            expect(response.body.Data.UserWalletsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.UserWalletsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.UserWalletsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update user-wallets', function (done) {
        loadUserWalletsUpdateModel();
        const updateModel = getTestData('UserWalletsUpdateModel');
        agent
        .put(`/api/v1/user-wallets/${getTestData('USER_WALLETS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Balance');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserWalletsUpdateModel').UserId);
            expect(response.body.Data.Balance).to.equal(getTestData('UserWalletsUpdateModel').Balance);
            
        })
        .expect(200, done);
    });
    
    it('Delete user-wallets', function (done) {
        agent
        .delete(`/api/v1/user-wallets/${getTestData('USER_WALLETS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create user-wallets again', function (done) {
        loadUserWalletsCreateModel();
        const createModel = getTestData('UserWalletsCreateModel');
        agent
        .post('/api/v1/user-wallets')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_WALLETS_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('Balance');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserWalletsCreateModel').UserId);
            expect(response.body.Data.Balance).to.equal(getTestData('UserWalletsCreateModel').Balance);
            
        })
        .expect(201, done);
    });
});

export const loadUserWalletsCreateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        Balance: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'UserWalletsCreateModel');
};

export const loadUserWalletsUpdateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        Balance: faker.number.float({ min: 10, max: 100, multipleOf: 0.02 }),
        
    };
    setTestData(model, 'UserWalletsUpdateModel');
};

function loadUserWalletsQueryString() {
    const queryString = '?';
    return queryString;
}
