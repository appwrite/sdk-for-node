const { Client } = require('../../dist/client');
const { Teams } = require('../../dist/services/teams');

const { fetch: mockedFetch, Response } = require('undici');
jest.mock('undici', () => ({
    ...jest.requireActual('undici'),
    fetch: jest.fn(),
}));

describe('Teams', () => {
    const client = new Client();
    const teams = new Teams(client);

    test('test method list()', async () => {
        const data = {
            total: 5,
            teams: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.list();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method create()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'VIP',
            total: 7,
            prefs: {},
            ssoRequired: true,
            ssoDuration: 86400,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.create('<TEAM_ID>', '<NAME>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method get()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'VIP',
            total: 7,
            prefs: {},
            ssoRequired: true,
            ssoDuration: 86400,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.get('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateName()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'VIP',
            total: 7,
            prefs: {},
            ssoRequired: true,
            ssoDuration: 86400,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateName('<TEAM_ID>', '<NAME>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method delete()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.delete('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listInstallations()', async () => {
        const data = {
            total: 5,
            installations: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.listInstallations('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createInstallation()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            appId: '5e5ea5c16897e',
            teamId: '5e5ea5c16897e',
            scopes: [],
            authorizationDetails: [],
            createdById: '5e5ea5c16897e',
            createdByName: 'Walter White',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.createInstallation(
            '<TEAM_ID>',
            '<APP_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getInstallation()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            appId: '5e5ea5c16897e',
            teamId: '5e5ea5c16897e',
            scopes: [],
            authorizationDetails: [],
            createdById: '5e5ea5c16897e',
            createdByName: 'Walter White',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.getInstallation(
            '<TEAM_ID>',
            '<INSTALLATION_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateInstallation()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            appId: '5e5ea5c16897e',
            teamId: '5e5ea5c16897e',
            scopes: [],
            authorizationDetails: [],
            createdById: '5e5ea5c16897e',
            createdByName: 'Walter White',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateInstallation(
            '<TEAM_ID>',
            '<INSTALLATION_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteInstallation()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.deleteInstallation(
            '<TEAM_ID>',
            '<INSTALLATION_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listMemberships()', async () => {
        const data = {
            total: 5,
            memberships: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.listMemberships('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createMembership()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            userId: '5e5ea5c16897e',
            userName: 'John Doe',
            userEmail: 'john@appwrite.io',
            userPhone: '+1 555 555 5555',
            teamId: '5e5ea5c16897e',
            teamName: 'VIP',
            invited: '2020-10-15T06:38:00.000+00:00',
            joined: '2020-10-15T06:38:00.000+00:00',
            confirm: true,
            mfa: true,
            userAccessedAt: '2020-10-15T06:38:00.000+00:00',
            roles: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.createMembership('<TEAM_ID>', []);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getMembership()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            userId: '5e5ea5c16897e',
            userName: 'John Doe',
            userEmail: 'john@appwrite.io',
            userPhone: '+1 555 555 5555',
            teamId: '5e5ea5c16897e',
            teamName: 'VIP',
            invited: '2020-10-15T06:38:00.000+00:00',
            joined: '2020-10-15T06:38:00.000+00:00',
            confirm: true,
            mfa: true,
            userAccessedAt: '2020-10-15T06:38:00.000+00:00',
            roles: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.getMembership(
            '<TEAM_ID>',
            '<MEMBERSHIP_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateMembership()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            userId: '5e5ea5c16897e',
            userName: 'John Doe',
            userEmail: 'john@appwrite.io',
            userPhone: '+1 555 555 5555',
            teamId: '5e5ea5c16897e',
            teamName: 'VIP',
            invited: '2020-10-15T06:38:00.000+00:00',
            joined: '2020-10-15T06:38:00.000+00:00',
            confirm: true,
            mfa: true,
            userAccessedAt: '2020-10-15T06:38:00.000+00:00',
            roles: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateMembership(
            '<TEAM_ID>',
            '<MEMBERSHIP_ID>',
            [],
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteMembership()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.deleteMembership(
            '<TEAM_ID>',
            '<MEMBERSHIP_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateMembershipStatus()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            userId: '5e5ea5c16897e',
            userName: 'John Doe',
            userEmail: 'john@appwrite.io',
            userPhone: '+1 555 555 5555',
            teamId: '5e5ea5c16897e',
            teamName: 'VIP',
            invited: '2020-10-15T06:38:00.000+00:00',
            joined: '2020-10-15T06:38:00.000+00:00',
            confirm: true,
            mfa: true,
            userAccessedAt: '2020-10-15T06:38:00.000+00:00',
            roles: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateMembershipStatus(
            '<TEAM_ID>',
            '<MEMBERSHIP_ID>',
            '<USER_ID>',
            '<SECRET>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getPrefs()', async () => {
        const data = {};
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.getPrefs('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updatePrefs()', async () => {
        const data = {};
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updatePrefs('<TEAM_ID>', {});

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listSSODomains()', async () => {
        const data = {
            total: 5,
            domains: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.listSSODomains('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createSSODomain()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            teamId: '5e5ea5c16897e',
            domain: 'example.com',
            status: 'verified',
            recordName: '_5e5ea5c15117e.example.com',
            recordValue: 'team:5e5ea5c16897e',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.createSSODomain(
            '<TEAM_ID>',
            'example.com',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getSSODomain()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            teamId: '5e5ea5c16897e',
            domain: 'example.com',
            status: 'verified',
            recordName: '_5e5ea5c15117e.example.com',
            recordValue: 'team:5e5ea5c16897e',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.getSSODomain('<TEAM_ID>', '<DOMAIN_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteSSODomain()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.deleteSSODomain(
            '<TEAM_ID>',
            '<DOMAIN_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSSODomainStatus()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            teamId: '5e5ea5c16897e',
            domain: 'example.com',
            status: 'verified',
            recordName: '_5e5ea5c15117e.example.com',
            recordValue: 'team:5e5ea5c16897e',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateSSODomainStatus(
            '<TEAM_ID>',
            '<DOMAIN_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listSSOProviders()', async () => {
        const data = {
            total: 5,
            providers: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.listSSOProviders('<TEAM_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createOidcSsoProvider()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            teamId: '5e5ea5c16897e',
            type: 'oidc',
            name: 'Okta',
            roles: [],
            enabled: true,
            oidcClientId: '0oa8k2f9xQe1Vb3Zd5d7',
            oidcClientSecretSet: true,
            oidcWellKnownURL:
                'https://example.okta.com/.well-known/openid-configuration',
            oidcAuthorizationURL: '',
            oidcTokenURL: '',
            oidcUserInfoURL: '',
            samlMetadataURL:
                'https://example.okta.com/app/exk1a2b3c4/sso/saml/metadata',
            samlEntityId: '',
            samlSSOURL: '',
            samlCertificate: '',
            samlSPEntityId:
                'https://cloud.appwrite.io/v1/account/sessions/sso/saml/metadata/5e5ea5c16897e',
            samlACSURL:
                'https://cloud.appwrite.io/v1/account/sessions/sso/saml/callback',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.createOidcSsoProvider(
            '<TEAM_ID>',
            '<NAME>',
            [],
            '<CLIENT_ID>',
            '<CLIENT_SECRET>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateOidcSsoProvider()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            teamId: '5e5ea5c16897e',
            type: 'oidc',
            name: 'Okta',
            roles: [],
            enabled: true,
            oidcClientId: '0oa8k2f9xQe1Vb3Zd5d7',
            oidcClientSecretSet: true,
            oidcWellKnownURL:
                'https://example.okta.com/.well-known/openid-configuration',
            oidcAuthorizationURL: '',
            oidcTokenURL: '',
            oidcUserInfoURL: '',
            samlMetadataURL:
                'https://example.okta.com/app/exk1a2b3c4/sso/saml/metadata',
            samlEntityId: '',
            samlSSOURL: '',
            samlCertificate: '',
            samlSPEntityId:
                'https://cloud.appwrite.io/v1/account/sessions/sso/saml/metadata/5e5ea5c16897e',
            samlACSURL:
                'https://cloud.appwrite.io/v1/account/sessions/sso/saml/callback',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateOidcSsoProvider(
            '<TEAM_ID>',
            '<PROVIDER_ID>',
            '<NAME>',
            [],
            '<CLIENT_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getSSOProvider()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            teamId: '5e5ea5c16897e',
            type: 'oidc',
            name: 'Okta',
            roles: [],
            enabled: true,
            oidcClientId: '0oa8k2f9xQe1Vb3Zd5d7',
            oidcClientSecretSet: true,
            oidcWellKnownURL:
                'https://example.okta.com/.well-known/openid-configuration',
            oidcAuthorizationURL: '',
            oidcTokenURL: '',
            oidcUserInfoURL: '',
            samlMetadataURL:
                'https://example.okta.com/app/exk1a2b3c4/sso/saml/metadata',
            samlEntityId: '',
            samlSSOURL: '',
            samlCertificate: '',
            samlSPEntityId:
                'https://cloud.appwrite.io/v1/account/sessions/sso/saml/metadata/5e5ea5c16897e',
            samlACSURL:
                'https://cloud.appwrite.io/v1/account/sessions/sso/saml/callback',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.getSSOProvider(
            '<TEAM_ID>',
            '<PROVIDER_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteSSOProvider()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.deleteSSOProvider(
            '<TEAM_ID>',
            '<PROVIDER_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateSSORequired()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            name: 'VIP',
            total: 7,
            prefs: {},
            ssoRequired: true,
            ssoDuration: 86400,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await teams.updateSSORequired('<TEAM_ID>', true);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
});
