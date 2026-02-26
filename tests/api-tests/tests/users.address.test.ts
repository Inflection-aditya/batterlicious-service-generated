import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('UsersAddress API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create users-addresses', function (done) {
        loadUsersAddressCreateModel();
        const createModel = getTestData('UsersAddressCreateModel');
        agent
        .post('/api/v1/users-addresses')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USERS_ADDRESS_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('AddressType');
            expect(response.body.Data).to.have.property('AddressLine1');
            expect(response.body.Data).to.have.property('City');
            expect(response.body.Data).to.have.property('PostalCode');
            expect(response.body.Data).to.have.property('IsDefault');
            expect(response.body.Data).to.have.property('AddressLine2');
            expect(response.body.Data).to.have.property('State');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UsersAddressCreateModel').UserId);
            expect(response.body.Data.AddressType).to.equal(getTestData('UsersAddressCreateModel').AddressType);
            expect(response.body.Data.AddressLine1).to.equal(getTestData('UsersAddressCreateModel').AddressLine1);
            expect(response.body.Data.City).to.equal(getTestData('UsersAddressCreateModel').City);
            expect(response.body.Data.PostalCode).to.equal(getTestData('UsersAddressCreateModel').PostalCode);
            expect(response.body.Data.IsDefault).to.equal(getTestData('UsersAddressCreateModel').IsDefault);
            expect(response.body.Data.AddressLine2).to.equal(getTestData('UsersAddressCreateModel').AddressLine2);
            expect(response.body.Data.State).to.equal(getTestData('UsersAddressCreateModel').State);
            
        })
        .expect(201, done);
    });
    
    it('Get users-addresses by id', function (done) {
        agent
        .get(`/api/v1/users-addresses/${getTestData('USERS_ADDRESS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('AddressType');
            expect(response.body.Data).to.have.property('AddressLine1');
            expect(response.body.Data).to.have.property('City');
            expect(response.body.Data).to.have.property('PostalCode');
            expect(response.body.Data).to.have.property('IsDefault');
            expect(response.body.Data).to.have.property('AddressLine2');
            expect(response.body.Data).to.have.property('State');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UsersAddressCreateModel').UserId);
            expect(response.body.Data.AddressType).to.equal(getTestData('UsersAddressCreateModel').AddressType);
            expect(response.body.Data.AddressLine1).to.equal(getTestData('UsersAddressCreateModel').AddressLine1);
            expect(response.body.Data.City).to.equal(getTestData('UsersAddressCreateModel').City);
            expect(response.body.Data.PostalCode).to.equal(getTestData('UsersAddressCreateModel').PostalCode);
            expect(response.body.Data.IsDefault).to.equal(getTestData('UsersAddressCreateModel').IsDefault);
            expect(response.body.Data.AddressLine2).to.equal(getTestData('UsersAddressCreateModel').AddressLine2);
            expect(response.body.Data.State).to.equal(getTestData('UsersAddressCreateModel').State);
            
        })
        .expect(200, done);
    });
    
    it('Search users-addresses records', function (done) {
        loadUsersAddressQueryString();
        agent
        .get(`/api/v1/users-addresses/search${loadUsersAddressQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.UsersAddressRecords).to.have.property('TotalCount');
            expect(response.body.Data.UsersAddressRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.UsersAddressRecords).to.have.property('PageIndex');
            expect(response.body.Data.UsersAddressRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.UsersAddressRecords).to.have.property('Order');
            expect(response.body.Data.UsersAddressRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.UsersAddressRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.UsersAddressRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update users-addresses', function (done) {
        loadUsersAddressUpdateModel();
        const updateModel = getTestData('UsersAddressUpdateModel');
        agent
        .put(`/api/v1/users-addresses/${getTestData('USERS_ADDRESS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('AddressType');
            expect(response.body.Data).to.have.property('AddressLine1');
            expect(response.body.Data).to.have.property('City');
            expect(response.body.Data).to.have.property('PostalCode');
            expect(response.body.Data).to.have.property('IsDefault');
            expect(response.body.Data).to.have.property('AddressLine2');
            expect(response.body.Data).to.have.property('State');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UsersAddressUpdateModel').UserId);
            expect(response.body.Data.AddressType).to.equal(getTestData('UsersAddressUpdateModel').AddressType);
            expect(response.body.Data.AddressLine1).to.equal(getTestData('UsersAddressUpdateModel').AddressLine1);
            expect(response.body.Data.City).to.equal(getTestData('UsersAddressUpdateModel').City);
            expect(response.body.Data.PostalCode).to.equal(getTestData('UsersAddressUpdateModel').PostalCode);
            expect(response.body.Data.IsDefault).to.equal(getTestData('UsersAddressUpdateModel').IsDefault);
            expect(response.body.Data.AddressLine2).to.equal(getTestData('UsersAddressUpdateModel').AddressLine2);
            expect(response.body.Data.State).to.equal(getTestData('UsersAddressUpdateModel').State);
            
        })
        .expect(200, done);
    });
    
    it('Delete users-addresses', function (done) {
        agent
        .delete(`/api/v1/users-addresses/${getTestData('USERS_ADDRESS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create users-addresses again', function (done) {
        loadUsersAddressCreateModel();
        const createModel = getTestData('UsersAddressCreateModel');
        agent
        .post('/api/v1/users-addresses')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USERS_ADDRESS_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('AddressType');
            expect(response.body.Data).to.have.property('AddressLine1');
            expect(response.body.Data).to.have.property('City');
            expect(response.body.Data).to.have.property('PostalCode');
            expect(response.body.Data).to.have.property('IsDefault');
            expect(response.body.Data).to.have.property('AddressLine2');
            expect(response.body.Data).to.have.property('State');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UsersAddressCreateModel').UserId);
            expect(response.body.Data.AddressType).to.equal(getTestData('UsersAddressCreateModel').AddressType);
            expect(response.body.Data.AddressLine1).to.equal(getTestData('UsersAddressCreateModel').AddressLine1);
            expect(response.body.Data.City).to.equal(getTestData('UsersAddressCreateModel').City);
            expect(response.body.Data.PostalCode).to.equal(getTestData('UsersAddressCreateModel').PostalCode);
            expect(response.body.Data.IsDefault).to.equal(getTestData('UsersAddressCreateModel').IsDefault);
            expect(response.body.Data.AddressLine2).to.equal(getTestData('UsersAddressCreateModel').AddressLine2);
            expect(response.body.Data.State).to.equal(getTestData('UsersAddressCreateModel').State);
            
        })
        .expect(201, done);
    });
});

export const loadUsersAddressCreateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        AddressType: "work",
        AddressLine1: faker.location.streetAddress(),
        City: faker.location.city(),
        PostalCode: faker.lorem.sentence(3),
        IsDefault: faker.datatype.boolean(),
        AddressLine2: faker.location.streetAddress(),
        State: faker.location.state(),
        
    };
    setTestData(model, 'UsersAddressCreateModel');
};

export const loadUsersAddressUpdateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        AddressType: "work",
        AddressLine1: faker.location.streetAddress(),
        City: faker.location.city(),
        PostalCode: faker.lorem.sentence(3),
        IsDefault: faker.datatype.boolean(),
        AddressLine2: faker.location.streetAddress(),
        State: faker.location.state(),
        
    };
    setTestData(model, 'UsersAddressUpdateModel');
};

function loadUsersAddressQueryString() {
    const queryString = '?';
    return queryString;
}
