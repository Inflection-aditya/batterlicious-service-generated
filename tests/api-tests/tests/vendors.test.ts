import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('Vendors API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create vendors', function (done) {
        loadVendorsCreateModel();
        const createModel = getTestData('VendorsCreateModel');
        agent
        .post('/api/v1/vendors')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'VENDORS_ID');
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('BusinessName');
            expect(response.body.Data).to.have.property('BusinessType');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Logo');
            expect(response.body.Data).to.have.property('ContactPhone');
            expect(response.body.Data).to.have.property('ContactEmail');
            expect(response.body.Data).to.have.property('OpeningHours');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('VendorsCreateModel').UsersAddressId);
            expect(response.body.Data.BusinessName).to.equal(getTestData('VendorsCreateModel').BusinessName);
            expect(response.body.Data.BusinessType).to.equal(getTestData('VendorsCreateModel').BusinessType);
            expect(response.body.Data.Description).to.equal(getTestData('VendorsCreateModel').Description);
            expect(response.body.Data.Logo).to.equal(getTestData('VendorsCreateModel').Logo);
            expect(response.body.Data.ContactPhone).to.equal(getTestData('VendorsCreateModel').ContactPhone);
            expect(response.body.Data.ContactEmail).to.equal(getTestData('VendorsCreateModel').ContactEmail);
            expect(response.body.Data.OpeningHours).to.equal(getTestData('VendorsCreateModel').OpeningHours);
            expect(response.body.Data.Rating).to.equal(getTestData('VendorsCreateModel').Rating);
            
        })
        .expect(201, done);
    });
    
    it('Get vendors by id', function (done) {
        agent
        .get(`/api/v1/vendors/${getTestData('VENDORS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('BusinessName');
            expect(response.body.Data).to.have.property('BusinessType');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Logo');
            expect(response.body.Data).to.have.property('ContactPhone');
            expect(response.body.Data).to.have.property('ContactEmail');
            expect(response.body.Data).to.have.property('OpeningHours');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('VendorsCreateModel').UsersAddressId);
            expect(response.body.Data.BusinessName).to.equal(getTestData('VendorsCreateModel').BusinessName);
            expect(response.body.Data.BusinessType).to.equal(getTestData('VendorsCreateModel').BusinessType);
            expect(response.body.Data.Description).to.equal(getTestData('VendorsCreateModel').Description);
            expect(response.body.Data.Logo).to.equal(getTestData('VendorsCreateModel').Logo);
            expect(response.body.Data.ContactPhone).to.equal(getTestData('VendorsCreateModel').ContactPhone);
            expect(response.body.Data.ContactEmail).to.equal(getTestData('VendorsCreateModel').ContactEmail);
            expect(response.body.Data.OpeningHours).to.equal(getTestData('VendorsCreateModel').OpeningHours);
            expect(response.body.Data.Rating).to.equal(getTestData('VendorsCreateModel').Rating);
            
        })
        .expect(200, done);
    });
    
    it('Search vendors records', function (done) {
        loadVendorsQueryString();
        agent
        .get(`/api/v1/vendors/search${loadVendorsQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.VendorsRecords).to.have.property('TotalCount');
            expect(response.body.Data.VendorsRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.VendorsRecords).to.have.property('PageIndex');
            expect(response.body.Data.VendorsRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.VendorsRecords).to.have.property('Order');
            expect(response.body.Data.VendorsRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.VendorsRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.VendorsRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update vendors', function (done) {
        loadVendorsUpdateModel();
        const updateModel = getTestData('VendorsUpdateModel');
        agent
        .put(`/api/v1/vendors/${getTestData('VENDORS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('BusinessName');
            expect(response.body.Data).to.have.property('BusinessType');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Logo');
            expect(response.body.Data).to.have.property('ContactPhone');
            expect(response.body.Data).to.have.property('ContactEmail');
            expect(response.body.Data).to.have.property('OpeningHours');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('VendorsUpdateModel').UsersAddressId);
            expect(response.body.Data.BusinessName).to.equal(getTestData('VendorsUpdateModel').BusinessName);
            expect(response.body.Data.BusinessType).to.equal(getTestData('VendorsUpdateModel').BusinessType);
            expect(response.body.Data.Description).to.equal(getTestData('VendorsUpdateModel').Description);
            expect(response.body.Data.Logo).to.equal(getTestData('VendorsUpdateModel').Logo);
            expect(response.body.Data.ContactPhone).to.equal(getTestData('VendorsUpdateModel').ContactPhone);
            expect(response.body.Data.ContactEmail).to.equal(getTestData('VendorsUpdateModel').ContactEmail);
            expect(response.body.Data.OpeningHours).to.equal(getTestData('VendorsUpdateModel').OpeningHours);
            expect(response.body.Data.Rating).to.equal(getTestData('VendorsUpdateModel').Rating);
            
        })
        .expect(200, done);
    });
    
    it('Delete vendors', function (done) {
        agent
        .delete(`/api/v1/vendors/${getTestData('VENDORS_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create vendors again', function (done) {
        loadVendorsCreateModel();
        const createModel = getTestData('VendorsCreateModel');
        agent
        .post('/api/v1/vendors')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'VENDORS_ID');
            expect(response.body.Data).to.have.property('UsersAddressId');
            expect(response.body.Data).to.have.property('BusinessName');
            expect(response.body.Data).to.have.property('BusinessType');
            expect(response.body.Data).to.have.property('Description');
            expect(response.body.Data).to.have.property('Logo');
            expect(response.body.Data).to.have.property('ContactPhone');
            expect(response.body.Data).to.have.property('ContactEmail');
            expect(response.body.Data).to.have.property('OpeningHours');
            expect(response.body.Data).to.have.property('Rating');
            
            expect(response.body.Data.UsersAddressId).to.equal(getTestData('VendorsCreateModel').UsersAddressId);
            expect(response.body.Data.BusinessName).to.equal(getTestData('VendorsCreateModel').BusinessName);
            expect(response.body.Data.BusinessType).to.equal(getTestData('VendorsCreateModel').BusinessType);
            expect(response.body.Data.Description).to.equal(getTestData('VendorsCreateModel').Description);
            expect(response.body.Data.Logo).to.equal(getTestData('VendorsCreateModel').Logo);
            expect(response.body.Data.ContactPhone).to.equal(getTestData('VendorsCreateModel').ContactPhone);
            expect(response.body.Data.ContactEmail).to.equal(getTestData('VendorsCreateModel').ContactEmail);
            expect(response.body.Data.OpeningHours).to.equal(getTestData('VendorsCreateModel').OpeningHours);
            expect(response.body.Data.Rating).to.equal(getTestData('VendorsCreateModel').Rating);
            
        })
        .expect(201, done);
    });
});

export const loadVendorsCreateModel = async () => {
    const model = {
        UsersAddressId: getTestData("USERS_ADDRESS_ID"),
        BusinessName: faker.person.fullName(),
        BusinessType: faker.lorem.sentence(3),
        Description: faker.word.words({ count: { min: 1, max: 2 } }),
        Logo: faker.lorem.sentence(3),
        ContactPhone: faker.phone.number(),
        ContactEmail: faker.internet.email(),
        OpeningHours: faker.lorem.sentence(3),
        Rating: faker.number.int({ min: 1, max: 10000 }),
        
    };
    setTestData(model, 'VendorsCreateModel');
};

export const loadVendorsUpdateModel = async () => {
    const model = {
        UsersAddressId: getTestData("USERS_ADDRESS_ID"),
        BusinessName: faker.person.fullName(),
        BusinessType: faker.lorem.sentence(3),
        Description: faker.word.words({ count: { min: 1, max: 2 } }),
        Logo: faker.lorem.sentence(3),
        ContactPhone: faker.phone.number(),
        ContactEmail: faker.internet.email(),
        OpeningHours: faker.lorem.sentence(3),
        Rating: faker.number.int({ min: 1, max: 10000 }),
        
    };
    setTestData(model, 'VendorsUpdateModel');
};

function loadVendorsQueryString() {
    const queryString = '?';
    return queryString;
}
