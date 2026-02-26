import request from 'supertest';
import { expect } from 'chai';
import { describe, it } from 'mocha';
import { faker } from '@faker-js/faker';
import Application from '../../../src/app';
import { setTestData, getTestData } from '../init';

const infra = Application.instance();

describe('UserNotification API tests', function () {
    var agent = request.agent(infra._expressApp);
    
    it('Create user-notifications', function (done) {
        loadUserNotificationCreateModel();
        const createModel = getTestData('UserNotificationCreateModel');
        agent
        .post('/api/v1/user-notifications')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_NOTIFICATION_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('NotificationType');
            expect(response.body.Data).to.have.property('Title');
            expect(response.body.Data).to.have.property('Message');
            expect(response.body.Data).to.have.property('IsRead');
            expect(response.body.Data).to.have.property('IsPushSent');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserNotificationCreateModel').UserId);
            expect(response.body.Data.NotificationType).to.equal(getTestData('UserNotificationCreateModel').NotificationType);
            expect(response.body.Data.Title).to.equal(getTestData('UserNotificationCreateModel').Title);
            expect(response.body.Data.Message).to.equal(getTestData('UserNotificationCreateModel').Message);
            expect(response.body.Data.IsRead).to.equal(getTestData('UserNotificationCreateModel').IsRead);
            expect(response.body.Data.IsPushSent).to.equal(getTestData('UserNotificationCreateModel').IsPushSent);
            
        })
        .expect(201, done);
    });
    
    it('Get user-notifications by id', function (done) {
        agent
        .get(`/api/v1/user-notifications/${getTestData('USER_NOTIFICATION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('NotificationType');
            expect(response.body.Data).to.have.property('Title');
            expect(response.body.Data).to.have.property('Message');
            expect(response.body.Data).to.have.property('IsRead');
            expect(response.body.Data).to.have.property('IsPushSent');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserNotificationCreateModel').UserId);
            expect(response.body.Data.NotificationType).to.equal(getTestData('UserNotificationCreateModel').NotificationType);
            expect(response.body.Data.Title).to.equal(getTestData('UserNotificationCreateModel').Title);
            expect(response.body.Data.Message).to.equal(getTestData('UserNotificationCreateModel').Message);
            expect(response.body.Data.IsRead).to.equal(getTestData('UserNotificationCreateModel').IsRead);
            expect(response.body.Data.IsPushSent).to.equal(getTestData('UserNotificationCreateModel').IsPushSent);
            
        })
        .expect(200, done);
    });
    
    it('Search user-notifications records', function (done) {
        loadUserNotificationQueryString();
        agent
        .get(`/api/v1/user-notifications/search${loadUserNotificationQueryString()}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body.Data.UserNotificationRecords).to.have.property('TotalCount');
            expect(response.body.Data.UserNotificationRecords).to.have.property('RetrievedCount');
            expect(response.body.Data.UserNotificationRecords).to.have.property('PageIndex');
            expect(response.body.Data.UserNotificationRecords).to.have.property('ItemsPerPage');
            expect(response.body.Data.UserNotificationRecords).to.have.property('Order');
            expect(response.body.Data.UserNotificationRecords.TotalCount).to.be.greaterThan(0);
            expect(response.body.Data.UserNotificationRecords.RetrievedCount).to.be.greaterThan(0);
            expect(response.body.Data.UserNotificationRecords.Items.length).to.be.greaterThan(0);
        })
        .expect(200, done);
    });
    
    it('Update user-notifications', function (done) {
        loadUserNotificationUpdateModel();
        const updateModel = getTestData('UserNotificationUpdateModel');
        agent
        .put(`/api/v1/user-notifications/${getTestData('USER_NOTIFICATION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(updateModel)
        .expect((response) => {
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('NotificationType');
            expect(response.body.Data).to.have.property('Title');
            expect(response.body.Data).to.have.property('Message');
            expect(response.body.Data).to.have.property('IsRead');
            expect(response.body.Data).to.have.property('IsPushSent');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserNotificationUpdateModel').UserId);
            expect(response.body.Data.NotificationType).to.equal(getTestData('UserNotificationUpdateModel').NotificationType);
            expect(response.body.Data.Title).to.equal(getTestData('UserNotificationUpdateModel').Title);
            expect(response.body.Data.Message).to.equal(getTestData('UserNotificationUpdateModel').Message);
            expect(response.body.Data.IsRead).to.equal(getTestData('UserNotificationUpdateModel').IsRead);
            expect(response.body.Data.IsPushSent).to.equal(getTestData('UserNotificationUpdateModel').IsPushSent);
            
        })
        .expect(200, done);
    });
    
    it('Delete user-notifications', function (done) {
        agent
        .delete(`/api/v1/user-notifications/${getTestData('USER_NOTIFICATION_ID')}`)
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .expect((response) => {
            expect(response.body).to.have.property('Status');
            expect(response.body.Status).to.equal('success');
        })
        .expect(200, done);
    });
    
    it('Create user-notifications again', function (done) {
        loadUserNotificationCreateModel();
        const createModel = getTestData('UserNotificationCreateModel');
        agent
        .post('/api/v1/user-notifications')
        .set('Content-Type', 'application/json')
        .set('Authorization', `Bearer ${getTestData('JWT_ACCESS_TOKEN') || process.env.JWT_ACCESS_TOKEN}`)
        .send(createModel)
        .expect((response) => {
            setTestData(response.body.Data.id, 'USER_NOTIFICATION_ID');
            expect(response.body.Data).to.have.property('UserId');
            expect(response.body.Data).to.have.property('NotificationType');
            expect(response.body.Data).to.have.property('Title');
            expect(response.body.Data).to.have.property('Message');
            expect(response.body.Data).to.have.property('IsRead');
            expect(response.body.Data).to.have.property('IsPushSent');
            
            expect(response.body.Data.UserId).to.equal(getTestData('UserNotificationCreateModel').UserId);
            expect(response.body.Data.NotificationType).to.equal(getTestData('UserNotificationCreateModel').NotificationType);
            expect(response.body.Data.Title).to.equal(getTestData('UserNotificationCreateModel').Title);
            expect(response.body.Data.Message).to.equal(getTestData('UserNotificationCreateModel').Message);
            expect(response.body.Data.IsRead).to.equal(getTestData('UserNotificationCreateModel').IsRead);
            expect(response.body.Data.IsPushSent).to.equal(getTestData('UserNotificationCreateModel').IsPushSent);
            
        })
        .expect(201, done);
    });
});

export const loadUserNotificationCreateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        NotificationType: "subscription",
        Title: faker.lorem.sentence(3),
        Message: faker.lorem.sentence(3),
        IsRead: faker.datatype.boolean(),
        IsPushSent: faker.datatype.boolean(),
        
    };
    setTestData(model, 'UserNotificationCreateModel');
};

export const loadUserNotificationUpdateModel = async () => {
    const model = {
        UserId: getTestData('USER_ID'),
        NotificationType: "subscription",
        Title: faker.lorem.sentence(3),
        Message: faker.lorem.sentence(3),
        IsRead: faker.datatype.boolean(),
        IsPushSent: faker.datatype.boolean(),
        
    };
    setTestData(model, 'UserNotificationUpdateModel');
};

function loadUserNotificationQueryString() {
    const queryString = '?';
    return queryString;
}
