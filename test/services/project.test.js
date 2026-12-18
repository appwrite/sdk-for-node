const { Client } = require('../../dist/client');
const { Project } = require('../../dist/services/project');

const { fetch: mockedFetch, Response } = require('undici');
jest.mock('undici', () => ({
    ...jest.requireActual('undici'),
    fetch: jest.fn(),
}));

describe('Project', () => {
    const client = new Client();
    const project = new Project(client);

    test('test method get()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.get();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method delete()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.delete();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateAuthMethod()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateAuthMethod('email-password', true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listEnvironments()', async () => {
        const data = {
            total: 5,
            environments: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listEnvironments();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createEnvironment()', async () => {
        const data = {
            $id: 'staging',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            projectId: '5e5ea5c16897e',
            name: 'Staging',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createEnvironment(
            '<ENVIRONMENT_ID>',
            '<NAME>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getEnvironment()', async () => {
        const data = {
            $id: 'staging',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            projectId: '5e5ea5c16897e',
            name: 'Staging',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getEnvironment('<ENVIRONMENT_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateEnvironment()', async () => {
        const data = {
            $id: 'staging',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            projectId: '5e5ea5c16897e',
            name: 'Staging',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateEnvironment(
            '<ENVIRONMENT_ID>',
            '<NAME>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteEnvironment()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deleteEnvironment('<ENVIRONMENT_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listKeys()', async () => {
        const data = {
            total: 5,
            keys: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listKeys();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createEphemeralKey()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My API Key',
            description: 'Used by the nightly backup job.',
            expire: '2020-10-15T06:38:00.000+00:00',
            scopes: [],
            secret: '919c2d18fb5d4...a2ae413da83346ad2',
            accessedAt: '2020-10-15T06:38:00.000+00:00',
            sdks: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createEphemeralKey([], 1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getKey()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My API Key',
            description: 'Used by the nightly backup job.',
            expire: '2020-10-15T06:38:00.000+00:00',
            scopes: [],
            secret: '919c2d18fb5d4...a2ae413da83346ad2',
            accessedAt: '2020-10-15T06:38:00.000+00:00',
            sdks: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getKey('<KEY_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateKey()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My API Key',
            description: 'Used by the nightly backup job.',
            expire: '2020-10-15T06:38:00.000+00:00',
            scopes: [],
            secret: '919c2d18fb5d4...a2ae413da83346ad2',
            accessedAt: '2020-10-15T06:38:00.000+00:00',
            sdks: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateKey('<KEY_ID>', '<NAME>', []);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteKey()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deleteKey('<KEY_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateLabels()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateLabels([]);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateLDAP()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateLDAP();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createLDAPTest()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createLDAPTest();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listMockPhones()', async () => {
        const data = {
            total: 5,
            mockNumbers: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listMockPhones();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createMockPhone()', async () => {
        const data = {
            number: '+1612842323',
            otp: '123456',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createMockPhone('+12065550100', '<OTP>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getMockPhone()', async () => {
        const data = {
            number: '+1612842323',
            otp: '123456',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getMockPhone('+12065550100');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateMockPhone()', async () => {
        const data = {
            number: '+1612842323',
            otp: '123456',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateMockPhone('+12065550100', '<OTP>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteMockPhone()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deleteMockPhone('+12065550100');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listOAuth2Providers()', async () => {
        const data = {
            total: 5,
            providers: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listOAuth2Providers();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Server()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Server(
            true,
            'https://example.com',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Amazon()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId:
                'amzn1.application-oa2-client.87400c00000000000000000000063d5b2',
            clientSecret:
                '79ffe4000000000000000000000000000000000000000000000000000002de55',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Amazon();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Apple()', async () => {
        const data = {
            $id: 'apple',
            enabled: true,
            serviceId: 'ip.appwrite.app.web',
            keyId: 'P4000000N8',
            teamId: 'D4000000R6',
            p8File: '-----BEGIN PRIVATE KEY-----MIGTAg...jy2Xbna-----END PRIVATE KEY-----',
            nativeEnabled: true,
            nativeClientIds: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Apple();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Appwrite()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '6a42000000000000b5a0',
            clientSecret:
                'b86afd000000000000000000000000000000000000000000000000000ced5f93',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Appwrite();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Atlassian()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'uQ7mZ3s0000000000000000000000000',
            clientSecret:
                'ATOA0000000000000000000000000000000000000000000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Atlassian();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Auth0()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'OaOkIA000000000000000000005KLSYq',
            clientSecret:
                'zXz0000-00000000000000000000000000000-00000000000000000000PJafnF',
            prompt: [],
            endpoint: 'example.us.auth0.com',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Auth0();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Authentik()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'dTKOPa0000000000000000000000000000e7G8hv',
            clientSecret:
                'ntQadq000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000Hp5WK',
            endpoint: 'example.authentik.com',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Authentik();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Autodesk()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '5zw90v00000000000000000000kVYXN7',
            clientSecret: '7I000000000000MW',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Autodesk();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Bird()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'oac_01m7sv000000000000008r9qt6',
            clientSecret: 'D6XGgt0000000000000000000000000000000l7JvQ8',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Bird();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Bitbucket()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            key: 'Knt70000000000ByRc',
            secret: 'NMfLZJ00000000000000000000TLQdDx',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Bitbucket();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Bitly()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'd95151000000000000000000000000000067af9b',
            clientSecret: 'a13e250000000000000000000000000000d73095',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Bitly();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Box()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'deglcs00000000000000000000x2og6y',
            clientSecret: 'OKM1f100000000000000000000eshEif',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Box();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Clerk()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '0000000000000000',
            clientSecret: '00000000000000000000000000000000',
            endpoint: 'clerk.example.com',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Clerk();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Cloudflare()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '4b866000000000000000000000c9e4e2',
            clientSecret:
                'cfoc_5Q6YRl0000000000000000000000000000000000003d214f',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Cloudflare();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Dailymotion()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            apiKey: '07a9000000000000067f',
            apiSecret: 'a399a90000000000000000000000000000d90639',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Dailymotion();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Discord()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '950722000000343754',
            clientSecret: 'YmPXnM000000000000000000002zFg5D',
            prompt: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Discord();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Disqus()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            publicKey:
                'cgegH70000000000000000000000000000000000000000000000000000Hr1nYX',
            secretKey:
                'W7Bykj00000000000000000000000000000000000000000000000000003o43w9',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Disqus();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Dropbox()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            appKey: 'jl000000000009t',
            appSecret: 'g200000000000vw',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Dropbox();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Etsy()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            keyString: 'nsgzxh0000000000008j85a2',
            sharedSecret: 'tp000000ru',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Etsy();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Facebook()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            appId: '260600000007694',
            appSecret: '2d0b2800000000000000000000d38af4',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Facebook();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Figma()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'byay5H0000000000VtiI40',
            clientSecret: 'yEpOYn0000000000000000004iIsU5',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Figma();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2FusionAuth()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'b2222c00-0000-0000-0000-000000862097',
            clientSecret: 'Jx4s0C0000000000000000000000000000000wGqLsc',
            endpoint: 'example.fusionauth.io',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2FusionAuth();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2GitHub()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'e4d87900000000540733',
            clientSecret: '5e07c00000000000000000000000000000198bcc',
            prompt: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2GitHub();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Gitlab()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            applicationId:
                'd41ffe0000000000000000000000000000000000000000000000000000d5e252',
            secret: 'gloas-838cfa0000000000000000000000000000000000000000000000000000ecbb38',
            endpoint: 'https://gitlab.com',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Gitlab();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Google()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId:
                '120000000095-92ifjb00000000000000000000g7ijfb.apps.googleusercontent.com',
            clientSecret: 'GOCSPX-2k8gsR0000000000000000VNahJj',
            prompt: [],
            nativeEnabled: true,
            nativeClientIds: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Google();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2HuggingFace()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '2ab9cff9-d711-40ad-a91e-b08a49c42d24',
            clientSecret: 'oauth_app_secret_wcLhRtl000000000000000000000xbNdLt',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2HuggingFace();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Instagram()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000000000000000000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Instagram();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Kakao()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '839ff5000000000000000000013206de',
            clientSecret: 'jLNVOK00000000000000000000yJebea',
            prompt: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Kakao();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Keycloak()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'appwrite-o0000000st-app',
            clientSecret: 'jdjrJd00000000000000000000HUsaZO',
            endpoint: 'keycloak.example.com',
            realmName: 'appwrite-realm',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Keycloak();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Kick()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '01KQ7C00000000000001MFHS32',
            clientSecret:
                '34ac5600000000000000000000000000000000000000000000000000e830c8b',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Kick();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Line()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '1650000000',
            clientSecret: 'a1b2c3d4e5f600000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Line();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Linear()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '5e1c0000000000000000000000000000',
            clientSecret: '9f8e7d6c5b4a00000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Linear();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Linkedin()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '770000000000dv',
            primaryClientSecret: 'WPL_AP1.2Bf0000000000000./HtlYw==',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Linkedin();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Microsoft()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            applicationId: '00001111-aaaa-2222-bbbb-3333cccc4444',
            applicationSecret: 'A1bC2dE3fH4iJ5kL6mN7oP8qR9sT0u',
            prompt: [],
            tenant: 'common',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Microsoft();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Naver()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'jK8pQ0000000000000Zv',
            clientSecret: '9f42A0000000000c1dEb',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Naver();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Netlify()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000000000000000000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Netlify();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Notion()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            oauthClientId: '341d8700-0000-0000-0000-000000446ee3',
            oauthClientSecret:
                'secret_dLUr4b000000000000000000000000000000lFHAa9',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Notion();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Oidc()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'qibI2x0000000000000000000000000006L2YFoG',
            clientSecret:
                'Ah68ed000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000003qpcHV',
            prompt: [],
            wellKnownURL:
                'https://myoauth.com/.well-known/openid-configuration',
            authorizationURL: 'https://myoauth.com/oauth2/authorize',
            tokenURL: 'https://myoauth.com/oauth2/token',
            userInfoURL: 'https://myoauth.com/oauth2/userinfo',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Oidc();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Okta()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '0oa00000000000000698',
            clientSecret:
                'Kiq0000000000000000000000000000000000000-00000000000H2L5-3SJ-vRV',
            prompt: [],
            domain: 'trial-6400025.okta.com',
            authorizationServerId: 'aus000000000000000h7z',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Okta();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Patreon()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000000000000000000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Patreon();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Paypal()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId:
                'AdhIEG7-000000000000-0000000000000000000000000000000-0000000000000000000000-2pyB',
            secretKey:
                'EH8KCXtew--000000000000000000000000000000000000000_C-1_5UP_000000000000000CB7KDp',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Paypal();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2PaypalSandbox()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId:
                'AdhIEG7-000000000000-0000000000000000000000000000000-0000000000000000000000-2pyB',
            secretKey:
                'EH8KCXtew--000000000000000000000000000000000000000_C-1_5UP_000000000000000CB7KDp',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2PaypalSandbox();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Podio()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'appwrite-oauth-test-app',
            clientSecret:
                'Rn247T0000000000000000000000000000000000000000000000000000W2zWTN',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Podio();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Railway()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000000000000000000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Railway();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Reddit()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'aBcD0000000000000000aB',
            clientSecret: 'xYz00000000000000000000000000a',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Reddit();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Resend()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
            clientSecret:
                '9c1e4b00000000000000000000000000000000000000000000000000a72d5f4',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Resend();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Roblox()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '1234567890123456789',
            clientSecret:
                'RBX-0000000000000000000000000000000000000000000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Roblox();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Salesforce()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            customerKey:
                '3MVG9I0000000000000000000000000000000000000000000000000000000000000000000000000C5Aejq',
            customerSecret: '3w000000000000e2',
            prompt: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Salesforce();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Slack()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '23000000089.15000000000023',
            clientSecret: '81656000000000000000000000f3d2fd',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Slack();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Spotify()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '6ec271000000000000000000009beace',
            clientSecret: 'db068a000000000000000000008b5b9f',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Spotify();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Strava()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000000000000000000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Strava();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Stripe()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'ca_UKibXX0000000000000000000006byvR',
            apiSecretKey:
                'sk_51SfOd000000000000000000000000000000000000000000000000000000000000000000000000000000000000000QGWYfp',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Stripe();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Supabase()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000-0000-0000-0000-000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Supabase();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2TikTok()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'awz000000000tyw0',
            clientSecret: '6wXewM00000000000000000000yXnite',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2TikTok();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Tradeshift()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            oauth2ClientId: 'appwrite-test-org.appwrite-test-app',
            oauth2ClientSecret: '7cb52700-0000-0000-0000-000000ca5b83',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Tradeshift();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2TradeshiftSandbox()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            oauth2ClientId: 'appwrite-test-org.appwrite-test-app',
            oauth2ClientSecret: '7cb52700-0000-0000-0000-000000ca5b83',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2TradeshiftSandbox();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Twitch()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'vvi0in000000000000000000ikmt9p',
            clientSecret: 'pmapue000000000000000000zylw3v',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Twitch();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Vercel()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'cl_0000000000000000000000000000000',
            clientSecret: 'vc_0000000000000000000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Vercel();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Vipps()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '9a3a4b3e-0000-0000-0000-0f1a6d1c3b2e',
            clientSecret: 'Ay1jb000000000000000000000000000000Vx3k',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Vipps();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2VippsSandbox()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '9a3a4b3e-0000-0000-0000-0f1a6d1c3b2e',
            clientSecret: 'Ay1jb000000000000000000000000000000Vx3k',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2VippsSandbox();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2VK()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '00000000000000000000000000000000',
            clientSecret: '00000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2VK();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Webflow()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId:
                '8bb20000000000000000000000000000000000000000000000000000000040dd',
            clientSecret:
                '59bf00000000000000000000000000000000000000000000000000000000fe59',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Webflow();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2WordPress()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '130005',
            clientSecret:
                'PlBfJS0000000000000000000000000000000000000000000000000000EdUZJk',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2WordPress();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2WorkOS()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'client_01H0000000000000000000000',
            clientSecret:
                'wos0000000000000000000000000000000000000000000000000000000000000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2WorkOS();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2X()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            customerKey: 'slzZV0000000000000NFLaWT',
            secretKey: 'tkEPkp00000000000000000000000000000000000000FTxbI9',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2X();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Yahoo()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId:
                'dj0yJm000000000000000000000000000000000000000000000000000000000000000000000000000000000000Z4PWRm',
            clientSecret: 'cf978f0000000000000000000000000000c5e2e9',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Yahoo();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Yandex()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '6a8a6a0000000000000000000091483c',
            clientSecret: 'bbf98500000000000000000000c75a63',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Yandex();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Zoho()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '1000.83C178000000000000000000RPNX0B',
            clientSecret: 'fb5cac000000000000000000000000000000a68f6e',
            prompt: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Zoho();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOAuth2Zoom()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: 'QMAC00000000000000w0AQ',
            clientSecret: 'GAWsG4000000000000000000007U01ON',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateOAuth2Zoom();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getOAuth2Provider()', async () => {
        const data = {
            $id: 'github',
            enabled: true,
            clientId: '9a3a4b3e-0000-0000-0000-0f1a6d1c3b2e',
            clientSecret: 'Ay1jb000000000000000000000000000000Vx3k',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getOAuth2Provider('amazon');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deletePasswords()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deletePasswords();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listPlatforms()', async () => {
        const data = {
            total: 5,
            platforms: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listPlatforms();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createAndroidPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            applicationId: 'com.company.appname',
            fingerprints: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createAndroidPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<APPLICATION_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateAndroidPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            applicationId: 'com.company.appname',
            fingerprints: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateAndroidPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<APPLICATION_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createApplePlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            bundleIdentifier: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createApplePlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<BUNDLE_IDENTIFIER>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateApplePlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            bundleIdentifier: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateApplePlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<BUNDLE_IDENTIFIER>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createLinuxPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            packageName: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createLinuxPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<PACKAGE_NAME>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateLinuxPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            packageName: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateLinuxPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<PACKAGE_NAME>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createWebPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            hostname: 'app.example.com',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createWebPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            'app.example.com',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateWebPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            hostname: 'app.example.com',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateWebPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            'app.example.com',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createWindowsPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            packageIdentifierName: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createWindowsPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<PACKAGE_IDENTIFIER_NAME>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateWindowsPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            packageIdentifierName: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateWindowsPlatform(
            '<PLATFORM_ID>',
            '<NAME>',
            '<PACKAGE_IDENTIFIER_NAME>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getPlatform()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'My Web App',
            type: 'web',
            packageName: 'com.company.appname',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getPlatform('<PLATFORM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deletePlatform()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deletePlatform('<PLATFORM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listPolicies()', async () => {
        const data = {
            total: 10,
            policies: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listPolicies();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateAccountDevicesPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateAccountDevicesPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateDenyAliasedEmailPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateDenyAliasedEmailPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateDenyCorporateEmailPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateDenyCorporateEmailPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateDenyDisposableEmailPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateDenyDisposableEmailPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateDenyFreeEmailPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateDenyFreeEmailPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateDenyRealtimeGuestsPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateDenyRealtimeGuestsPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateMembershipPrivacyPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateMembershipPrivacyPolicy();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateMFAFactorsPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateMFAFactorsPolicy();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasskeyPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasskeyPolicy('<RP_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasswordDictionaryPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasswordDictionaryPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasswordHistoryPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasswordHistoryPolicy(1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasswordPersonalDataPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasswordPersonalDataPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasswordPwnedPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasswordPwnedPolicy();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasswordRotationPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasswordRotationPolicy();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePasswordStrengthPolicy()', async () => {
        const data = {
            $id: 'password-dictionary',
            min: 12,
            uppercase: true,
            lowercase: true,
            number: true,
            symbols: true,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePasswordStrengthPolicy();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSessionAlertPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateSessionAlertPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSessionDurationPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateSessionDurationPolicy(1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSessionInvalidationPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateSessionInvalidationPolicy(true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSessionLimitPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateSessionLimitPolicy(1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateUserLimitPolicy()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateUserLimitPolicy(1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getPolicy()', async () => {
        const data = {
            $id: 'password-dictionary',
            retention: true,
            regions: [],
            training: true,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getPolicy('password-dictionary');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getPrefs()', async () => {
        const data = {};
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getPrefs();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePrefs()', async () => {
        const data = {};
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updatePrefs({});

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateProtocol()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateProtocol('rest', true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateService()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateService('account', true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteSessions()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deleteSessions();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSMTP()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'New Project',
            teamId: '1592981250',
            region: 'fra',
            smtpEnabled: true,
            smtpSenderName: 'John Appwrite',
            smtpSenderEmail: 'john@appwrite.io',
            smtpReplyToName: 'Support Team',
            smtpReplyToEmail: 'support@appwrite.io',
            smtpHost: 'mail.appwrite.io',
            smtpPort: 25,
            smtpUsername: 'emailuser',
            smtpPassword: 'smtp-password',
            smtpSecure: 'tls',
            ldapEnabled: true,
            ldapHosts: [],
            ldapPort: 636,
            ldapEncryption: 'ldaps',
            ldapVerification: true,
            ldapCertificate: '',
            ldapTimeout: 10,
            ldapBaseDn: 'ou=people,dc=example,dc=com',
            ldapBindDn: 'cn=appwrite,ou=services,dc=example,dc=com',
            ldapBindPassword: 'ldap-password',
            ldapUserFilter: '(uid={username})',
            ldapRequiredGroupDn: 'cn=staff,ou=groups,dc=example,dc=com',
            ldapIdAttribute: 'entryUUID',
            ldapEmailAttribute: 'mail',
            ldapNameAttribute: 'cn',
            ldapPhoneAttribute: 'mobile',
            pingCount: 1,
            pingedAt: '2020-10-15T06:38:00.000+00:00',
            labels: [],
            status: 'active',
            onboarding: {},
            authMethods: [],
            services: [],
            protocols: [],
            blocks: [],
            consoleAccessedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateSMTP();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createSMTPTest()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createSMTPTest([]);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listEmailTemplates()', async () => {
        const data = {
            total: 5,
            templates: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listEmailTemplates();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateEmailTemplate()', async () => {
        const data = {
            templateId: 'verification',
            locale: 'en_us',
            message: 'Click on the link to verify your account.',
            senderName: 'My User',
            senderEmail: 'mail@appwrite.io',
            replyToEmail: 'emails@appwrite.io',
            replyToName: 'Support Team',
            subject: 'Please verify your email address',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateEmailTemplate('verification');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getEmailTemplate()', async () => {
        const data = {
            templateId: 'verification',
            locale: 'en_us',
            message: 'Click on the link to verify your account.',
            senderName: 'My User',
            senderEmail: 'mail@appwrite.io',
            replyToEmail: 'emails@appwrite.io',
            replyToName: 'Support Team',
            subject: 'Please verify your email address',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getEmailTemplate('verification');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listVariables()', async () => {
        const data = {
            total: 5,
            variables: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listVariables();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createVariable()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            key: 'API_KEY',
            description: 'Stripe secret key used at checkout.',
            value: 'myPa\\$\\$word1',
            secret: true,
            resourceType: 'function',
            resourceId: 'myAwesomeFunction',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createVariable(
            '<VARIABLE_ID>',
            '<KEY>',
            '<VALUE>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getVariable()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            key: 'API_KEY',
            description: 'Stripe secret key used at checkout.',
            value: 'myPa\\$\\$word1',
            secret: true,
            resourceType: 'function',
            resourceId: 'myAwesomeFunction',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getVariable('<VARIABLE_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateVariable()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            key: 'API_KEY',
            description: 'Stripe secret key used at checkout.',
            value: 'myPa\\$\\$word1',
            secret: true,
            resourceType: 'function',
            resourceId: 'myAwesomeFunction',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateVariable('<VARIABLE_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteVariable()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deleteVariable('<VARIABLE_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listVideoProfiles()', async () => {
        const data = {
            total: 5,
            profiles: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.listVideoProfiles();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createVideoProfile()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: '360p',
            codec: 'h264',
            videoBitRate: 890000,
            audioBitRate: 64000,
            width: 640,
            height: 360,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.createVideoProfile(
            '<PROFILE_ID>',
            '<NAME>',
            1,
            1,
            1,
            1,
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getVideoProfile()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: '360p',
            codec: 'h264',
            videoBitRate: 890000,
            audioBitRate: 64000,
            width: 640,
            height: 360,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.getVideoProfile('<PROFILE_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateVideoProfile()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: '360p',
            codec: 'h264',
            videoBitRate: 890000,
            audioBitRate: 64000,
            width: 640,
            height: 360,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.updateVideoProfile('<PROFILE_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteVideoProfile()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await project.deleteVideoProfile('<PROFILE_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
});
