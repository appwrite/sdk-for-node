import {
    AppwriteException,
    Client,
    type Payload,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

import { MessagePriority } from '../enums/message-priority';
import { SmtpEncryption } from '../enums/smtp-encryption';
export class Messaging {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get a list of all messages from the current Appwrite project.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: scheduledAt, deliveredAt, deliveredTotal, status, description, providerType, users, targets
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MessageList>}
     */
    listMessages(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.MessageList>;
    /**
     * Get a list of all messages from the current Appwrite project.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: scheduledAt, deliveredAt, deliveredTotal, status, description, providerType, users, targets
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MessageList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listMessages(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.MessageList>;
    listMessages(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.MessageList> {
        let params: { queries?: string[]; search?: string; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean,
            };
        }

        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        const apiPath = '/messaging/messages';
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'messageList',
            models: {
                messageList: {
                    defaults: {
                        total: 0,
                        messages: [],
                    },
                    properties: {
                        messages: {
                            items: 'message',
                        },
                    },
                },
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new email message.
     *
     * @param {string} params.messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.subject - Email Subject.
     * @param {string} params.content - Email Content.
     * @param {string[]} params.topics - List of Topic IDs.
     * @param {string[]} params.users - List of User IDs.
     * @param {string[]} params.targets - List of Targets IDs.
     * @param {string[]} params.cc - Array of target IDs to be added as CC.
     * @param {string[]} params.bcc - Array of target IDs to be added as BCC.
     * @param {string[] | null} params.attachments - Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {boolean} params.draft - Is message a draft
     * @param {boolean} params.html - Is content of type HTML
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {string} params.replyToEmail - Email address to reply to. If not set, defaults to the sender email address.
     * @param {string} params.replyToName - Name of the reply to recipient. If not set, defaults to the sender name.
     * @param {string[]} params.emails - List of email addresses to send the message to. Use this to deliver to recipients that are not backed by an Appwrite user, target, or topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    createEmail(params: {
        messageId: string;
        subject: string;
        content: string;
        topics?: string[];
        users?: string[];
        targets?: string[];
        cc?: string[];
        bcc?: string[];
        attachments?: string[] | null;
        draft?: boolean;
        html?: boolean;
        scheduledAt?: string | null;
        replyToEmail?: string;
        replyToName?: string;
        emails?: string[];
    }): Promise<Models.Message>;
    /**
     * Create a new email message.
     *
     * @param {string} messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} subject - Email Subject.
     * @param {string} content - Email Content.
     * @param {string[]} topics - List of Topic IDs.
     * @param {string[]} users - List of User IDs.
     * @param {string[]} targets - List of Targets IDs.
     * @param {string[]} cc - Array of target IDs to be added as CC.
     * @param {string[]} bcc - Array of target IDs to be added as BCC.
     * @param {string[] | null} attachments - Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {boolean} draft - Is message a draft
     * @param {boolean} html - Is content of type HTML
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {string} replyToEmail - Email address to reply to. If not set, defaults to the sender email address.
     * @param {string} replyToName - Name of the reply to recipient. If not set, defaults to the sender name.
     * @param {string[]} emails - List of email addresses to send the message to. Use this to deliver to recipients that are not backed by an Appwrite user, target, or topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createEmail(
        messageId: string,
        subject: string,
        content: string,
        topics?: string[],
        users?: string[],
        targets?: string[],
        cc?: string[],
        bcc?: string[],
        attachments?: string[] | null,
        draft?: boolean,
        html?: boolean,
        scheduledAt?: string | null,
        replyToEmail?: string,
        replyToName?: string,
        emails?: string[],
    ): Promise<Models.Message>;
    createEmail(
        paramsOrFirst:
            | {
                  messageId: string;
                  subject: string;
                  content: string;
                  topics?: string[];
                  users?: string[];
                  targets?: string[];
                  cc?: string[];
                  bcc?: string[];
                  attachments?: string[] | null;
                  draft?: boolean;
                  html?: boolean;
                  scheduledAt?: string | null;
                  replyToEmail?: string;
                  replyToName?: string;
                  emails?: string[];
              }
            | string,
        ...rest: [
            string?,
            string?,
            string[]?,
            string[]?,
            string[]?,
            string[]?,
            string[]?,
            (string[] | null)?,
            boolean?,
            boolean?,
            (string | null)?,
            string?,
            string?,
            string[]?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            subject: string;
            content: string;
            topics?: string[];
            users?: string[];
            targets?: string[];
            cc?: string[];
            bcc?: string[];
            attachments?: string[] | null;
            draft?: boolean;
            html?: boolean;
            scheduledAt?: string | null;
            replyToEmail?: string;
            replyToName?: string;
            emails?: string[];
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                subject: string;
                content: string;
                topics?: string[];
                users?: string[];
                targets?: string[];
                cc?: string[];
                bcc?: string[];
                attachments?: string[] | null;
                draft?: boolean;
                html?: boolean;
                scheduledAt?: string | null;
                replyToEmail?: string;
                replyToName?: string;
                emails?: string[];
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                subject: rest[0] as string,
                content: rest[1] as string,
                topics: rest[2] as string[],
                users: rest[3] as string[],
                targets: rest[4] as string[],
                cc: rest[5] as string[],
                bcc: rest[6] as string[],
                attachments: rest[7] as string[] | null,
                draft: rest[8] as boolean,
                html: rest[9] as boolean,
                scheduledAt: rest[10] as string | null,
                replyToEmail: rest[11] as string,
                replyToName: rest[12] as string,
                emails: rest[13] as string[],
            };
        }

        const messageId = params.messageId;
        const subject = params.subject;
        const content = params.content;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const cc = params.cc;
        const bcc = params.bcc;
        const attachments = params.attachments;
        const draft = params.draft;
        const html = params.html;
        const scheduledAt = params.scheduledAt;
        const replyToEmail = params.replyToEmail;
        const replyToName = params.replyToName;
        const emails = params.emails;
        if (typeof messageId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        if (typeof subject === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "subject"',
            );
        }
        if (typeof content === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "content"',
            );
        }
        const apiPath = '/messaging/messages/email';
        const apiPayload: Payload = {};
        if (typeof messageId !== 'undefined') {
            apiPayload['messageId'] = messageId;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
        }
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof cc !== 'undefined') {
            apiPayload['cc'] = cc;
        }
        if (typeof bcc !== 'undefined') {
            apiPayload['bcc'] = bcc;
        }
        if (typeof attachments !== 'undefined') {
            apiPayload['attachments'] = attachments;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof html !== 'undefined') {
            apiPayload['html'] = html;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof emails !== 'undefined') {
            apiPayload['emails'] = emails;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an email message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} params.messageId - Message ID.
     * @param {string[] | null} params.topics - List of Topic IDs.
     * @param {string[] | null} params.users - List of User IDs.
     * @param {string[] | null} params.targets - List of Targets IDs.
     * @param {string | null} params.subject - Email Subject.
     * @param {string | null} params.content - Email Content.
     * @param {boolean | null} params.draft - Is message a draft
     * @param {boolean | null} params.html - Is content of type HTML
     * @param {string[] | null} params.cc - Array of target IDs to be added as CC.
     * @param {string[] | null} params.bcc - Array of target IDs to be added as BCC.
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {string[] | null} params.attachments - Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {string | null} params.replyToEmail - Email address to reply to. Pass an empty string to restore the provider or sender default.
     * @param {string | null} params.replyToName - Name of the reply to recipient. Pass an empty string to restore the provider or sender default.
     * @param {string[] | null} params.emails - List of email addresses to send the message to. Use this to deliver to recipients that are not backed by an Appwrite user, target, or topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    updateEmail(params: {
        messageId: string;
        topics?: string[] | null;
        users?: string[] | null;
        targets?: string[] | null;
        subject?: string | null;
        content?: string | null;
        draft?: boolean | null;
        html?: boolean | null;
        cc?: string[] | null;
        bcc?: string[] | null;
        scheduledAt?: string | null;
        attachments?: string[] | null;
        replyToEmail?: string | null;
        replyToName?: string | null;
        emails?: string[] | null;
    }): Promise<Models.Message>;
    /**
     * Update an email message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} messageId - Message ID.
     * @param {string[] | null} topics - List of Topic IDs.
     * @param {string[] | null} users - List of User IDs.
     * @param {string[] | null} targets - List of Targets IDs.
     * @param {string | null} subject - Email Subject.
     * @param {string | null} content - Email Content.
     * @param {boolean | null} draft - Is message a draft
     * @param {boolean | null} html - Is content of type HTML
     * @param {string[] | null} cc - Array of target IDs to be added as CC.
     * @param {string[] | null} bcc - Array of target IDs to be added as BCC.
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {string[] | null} attachments - Array of compound ID strings of bucket IDs and file IDs to be attached to the email. They should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {string | null} replyToEmail - Email address to reply to. Pass an empty string to restore the provider or sender default.
     * @param {string | null} replyToName - Name of the reply to recipient. Pass an empty string to restore the provider or sender default.
     * @param {string[] | null} emails - List of email addresses to send the message to. Use this to deliver to recipients that are not backed by an Appwrite user, target, or topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateEmail(
        messageId: string,
        topics?: string[] | null,
        users?: string[] | null,
        targets?: string[] | null,
        subject?: string | null,
        content?: string | null,
        draft?: boolean | null,
        html?: boolean | null,
        cc?: string[] | null,
        bcc?: string[] | null,
        scheduledAt?: string | null,
        attachments?: string[] | null,
        replyToEmail?: string | null,
        replyToName?: string | null,
        emails?: string[] | null,
    ): Promise<Models.Message>;
    updateEmail(
        paramsOrFirst:
            | {
                  messageId: string;
                  topics?: string[] | null;
                  users?: string[] | null;
                  targets?: string[] | null;
                  subject?: string | null;
                  content?: string | null;
                  draft?: boolean | null;
                  html?: boolean | null;
                  cc?: string[] | null;
                  bcc?: string[] | null;
                  scheduledAt?: string | null;
                  attachments?: string[] | null;
                  replyToEmail?: string | null;
                  replyToName?: string | null;
                  emails?: string[] | null;
              }
            | string,
        ...rest: [
            (string[] | null)?,
            (string[] | null)?,
            (string[] | null)?,
            (string | null)?,
            (string | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (string[] | null)?,
            (string[] | null)?,
            (string | null)?,
            (string[] | null)?,
            (string | null)?,
            (string | null)?,
            (string[] | null)?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            topics?: string[] | null;
            users?: string[] | null;
            targets?: string[] | null;
            subject?: string | null;
            content?: string | null;
            draft?: boolean | null;
            html?: boolean | null;
            cc?: string[] | null;
            bcc?: string[] | null;
            scheduledAt?: string | null;
            attachments?: string[] | null;
            replyToEmail?: string | null;
            replyToName?: string | null;
            emails?: string[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                topics?: string[] | null;
                users?: string[] | null;
                targets?: string[] | null;
                subject?: string | null;
                content?: string | null;
                draft?: boolean | null;
                html?: boolean | null;
                cc?: string[] | null;
                bcc?: string[] | null;
                scheduledAt?: string | null;
                attachments?: string[] | null;
                replyToEmail?: string | null;
                replyToName?: string | null;
                emails?: string[] | null;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                topics: rest[0] as string[] | null,
                users: rest[1] as string[] | null,
                targets: rest[2] as string[] | null,
                subject: rest[3] as string | null,
                content: rest[4] as string | null,
                draft: rest[5] as boolean | null,
                html: rest[6] as boolean | null,
                cc: rest[7] as string[] | null,
                bcc: rest[8] as string[] | null,
                scheduledAt: rest[9] as string | null,
                attachments: rest[10] as string[] | null,
                replyToEmail: rest[11] as string | null,
                replyToName: rest[12] as string | null,
                emails: rest[13] as string[] | null,
            };
        }

        const messageId = params.messageId;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const subject = params.subject;
        const content = params.content;
        const draft = params.draft;
        const html = params.html;
        const cc = params.cc;
        const bcc = params.bcc;
        const scheduledAt = params.scheduledAt;
        const attachments = params.attachments;
        const replyToEmail = params.replyToEmail;
        const replyToName = params.replyToName;
        const emails = params.emails;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/email/{messageId}'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof subject !== 'undefined') {
            apiPayload['subject'] = subject;
        }
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof html !== 'undefined') {
            apiPayload['html'] = html;
        }
        if (typeof cc !== 'undefined') {
            apiPayload['cc'] = cc;
        }
        if (typeof bcc !== 'undefined') {
            apiPayload['bcc'] = bcc;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        if (typeof attachments !== 'undefined') {
            apiPayload['attachments'] = attachments;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof emails !== 'undefined') {
            apiPayload['emails'] = emails;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new push notification.
     *
     * @param {string} params.messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.title - Title for push notification.
     * @param {string} params.body - Body for push notification.
     * @param {string[]} params.topics - List of Topic IDs.
     * @param {string[]} params.users - List of User IDs.
     * @param {string[]} params.targets - List of Targets IDs.
     * @param {object | null} params.data - Additional key-value pair data for push notification.
     * @param {string} params.action - Action for push notification.
     * @param {string} params.image - Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {string} params.icon - Icon for push notification. Available only for Android and Web Platform.
     * @param {string} params.sound - Sound for push notification. Available only for Android and iOS Platform.
     * @param {string} params.color - Color for push notification. Available only for Android Platform.
     * @param {string} params.tag - Tag for push notification. Available only for Android Platform.
     * @param {number} params.badge - Badge for push notification. Available only for iOS Platform.
     * @param {boolean} params.draft - Is message a draft
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {boolean} params.contentAvailable - If set to true, the notification will be delivered in the background. Available only for iOS Platform.
     * @param {boolean} params.critical - If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.
     * @param {MessagePriority} params.priority - Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.
     * @param {string} params.channelId - ID of the notification channel to deliver the notification on. The app must have already created a channel with this ID, otherwise the channel from the app manifest is used. Available only for Android Platform.
     * @param {boolean} params.mutableContent - If set to true, iOS runs the app's notification service extension before showing the notification, so it can change the content. Pushes with an image always set it. Available only for iOS Platform.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    createPush(params: {
        messageId: string;
        title?: string;
        body?: string;
        topics?: string[];
        users?: string[];
        targets?: string[];
        data?: object | null;
        action?: string;
        image?: string;
        icon?: string;
        sound?: string;
        color?: string;
        tag?: string;
        badge?: number;
        draft?: boolean;
        scheduledAt?: string | null;
        contentAvailable?: boolean;
        critical?: boolean;
        priority?: MessagePriority;
        channelId?: string;
        mutableContent?: boolean;
    }): Promise<Models.Message>;
    /**
     * Create a new push notification.
     *
     * @param {string} messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} title - Title for push notification.
     * @param {string} body - Body for push notification.
     * @param {string[]} topics - List of Topic IDs.
     * @param {string[]} users - List of User IDs.
     * @param {string[]} targets - List of Targets IDs.
     * @param {object | null} data - Additional key-value pair data for push notification.
     * @param {string} action - Action for push notification.
     * @param {string} image - Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {string} icon - Icon for push notification. Available only for Android and Web Platform.
     * @param {string} sound - Sound for push notification. Available only for Android and iOS Platform.
     * @param {string} color - Color for push notification. Available only for Android Platform.
     * @param {string} tag - Tag for push notification. Available only for Android Platform.
     * @param {number} badge - Badge for push notification. Available only for iOS Platform.
     * @param {boolean} draft - Is message a draft
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {boolean} contentAvailable - If set to true, the notification will be delivered in the background. Available only for iOS Platform.
     * @param {boolean} critical - If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.
     * @param {MessagePriority} priority - Set the notification priority. "normal" will consider device state and may not deliver notifications immediately. "high" will always attempt to immediately deliver the notification.
     * @param {string} channelId - ID of the notification channel to deliver the notification on. The app must have already created a channel with this ID, otherwise the channel from the app manifest is used. Available only for Android Platform.
     * @param {boolean} mutableContent - If set to true, iOS runs the app's notification service extension before showing the notification, so it can change the content. Pushes with an image always set it. Available only for iOS Platform.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createPush(
        messageId: string,
        title?: string,
        body?: string,
        topics?: string[],
        users?: string[],
        targets?: string[],
        data?: object | null,
        action?: string,
        image?: string,
        icon?: string,
        sound?: string,
        color?: string,
        tag?: string,
        badge?: number,
        draft?: boolean,
        scheduledAt?: string | null,
        contentAvailable?: boolean,
        critical?: boolean,
        priority?: MessagePriority,
        channelId?: string,
        mutableContent?: boolean,
    ): Promise<Models.Message>;
    createPush(
        paramsOrFirst:
            | {
                  messageId: string;
                  title?: string;
                  body?: string;
                  topics?: string[];
                  users?: string[];
                  targets?: string[];
                  data?: object | null;
                  action?: string;
                  image?: string;
                  icon?: string;
                  sound?: string;
                  color?: string;
                  tag?: string;
                  badge?: number;
                  draft?: boolean;
                  scheduledAt?: string | null;
                  contentAvailable?: boolean;
                  critical?: boolean;
                  priority?: MessagePriority;
                  channelId?: string;
                  mutableContent?: boolean;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string[]?,
            string[]?,
            string[]?,
            (object | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            number?,
            boolean?,
            (string | null)?,
            boolean?,
            boolean?,
            MessagePriority?,
            string?,
            boolean?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            title?: string;
            body?: string;
            topics?: string[];
            users?: string[];
            targets?: string[];
            data?: object | null;
            action?: string;
            image?: string;
            icon?: string;
            sound?: string;
            color?: string;
            tag?: string;
            badge?: number;
            draft?: boolean;
            scheduledAt?: string | null;
            contentAvailable?: boolean;
            critical?: boolean;
            priority?: MessagePriority;
            channelId?: string;
            mutableContent?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                title?: string;
                body?: string;
                topics?: string[];
                users?: string[];
                targets?: string[];
                data?: object | null;
                action?: string;
                image?: string;
                icon?: string;
                sound?: string;
                color?: string;
                tag?: string;
                badge?: number;
                draft?: boolean;
                scheduledAt?: string | null;
                contentAvailable?: boolean;
                critical?: boolean;
                priority?: MessagePriority;
                channelId?: string;
                mutableContent?: boolean;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                title: rest[0] as string,
                body: rest[1] as string,
                topics: rest[2] as string[],
                users: rest[3] as string[],
                targets: rest[4] as string[],
                data: rest[5] as object | null,
                action: rest[6] as string,
                image: rest[7] as string,
                icon: rest[8] as string,
                sound: rest[9] as string,
                color: rest[10] as string,
                tag: rest[11] as string,
                badge: rest[12] as number,
                draft: rest[13] as boolean,
                scheduledAt: rest[14] as string | null,
                contentAvailable: rest[15] as boolean,
                critical: rest[16] as boolean,
                priority: rest[17] as MessagePriority,
                channelId: rest[18] as string,
                mutableContent: rest[19] as boolean,
            };
        }

        const messageId = params.messageId;
        const title = params.title;
        const body = params.body;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const data = params.data;
        const action = params.action;
        const image = params.image;
        const icon = params.icon;
        const sound = params.sound;
        const color = params.color;
        const tag = params.tag;
        const badge = params.badge;
        const draft = params.draft;
        const scheduledAt = params.scheduledAt;
        const contentAvailable = params.contentAvailable;
        const critical = params.critical;
        const priority = params.priority;
        const channelId = params.channelId;
        const mutableContent = params.mutableContent;
        if (typeof messageId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/push';
        const apiPayload: Payload = {};
        if (typeof messageId !== 'undefined') {
            apiPayload['messageId'] = messageId;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof data !== 'undefined') {
            apiPayload['data'] = data;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof image !== 'undefined') {
            apiPayload['image'] = image;
        }
        if (typeof icon !== 'undefined') {
            apiPayload['icon'] = icon;
        }
        if (typeof sound !== 'undefined') {
            apiPayload['sound'] = sound;
        }
        if (typeof color !== 'undefined') {
            apiPayload['color'] = color;
        }
        if (typeof tag !== 'undefined') {
            apiPayload['tag'] = tag;
        }
        if (typeof badge !== 'undefined') {
            apiPayload['badge'] = badge;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        if (typeof contentAvailable !== 'undefined') {
            apiPayload['contentAvailable'] = contentAvailable;
        }
        if (typeof critical !== 'undefined') {
            apiPayload['critical'] = critical;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channelId'] = channelId;
        }
        if (typeof mutableContent !== 'undefined') {
            apiPayload['mutableContent'] = mutableContent;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a push notification by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} params.messageId - Message ID.
     * @param {string[] | null} params.topics - List of Topic IDs.
     * @param {string[] | null} params.users - List of User IDs.
     * @param {string[] | null} params.targets - List of Targets IDs.
     * @param {string | null} params.title - Title for push notification.
     * @param {string | null} params.body - Body for push notification.
     * @param {object | null} params.data - Additional Data for push notification.
     * @param {string | null} params.action - Action for push notification.
     * @param {string | null} params.image - Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {string | null} params.icon - Icon for push notification. Available only for Android and Web platforms.
     * @param {string | null} params.sound - Sound for push notification. Available only for Android and iOS platforms.
     * @param {string | null} params.color - Color for push notification. Available only for Android platforms.
     * @param {string | null} params.tag - Tag for push notification. Available only for Android platforms.
     * @param {number | null} params.badge - Badge for push notification. Available only for iOS platforms.
     * @param {boolean | null} params.draft - Is message a draft
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {boolean | null} params.contentAvailable - If set to true, the notification will be delivered in the background. Available only for iOS Platform.
     * @param {boolean | null} params.critical - If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.
     * @param {MessagePriority | null} params.priority - Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.
     * @param {string | null} params.channelId - ID of the notification channel to deliver the notification on. The app must have already created a channel with this ID, otherwise the channel from the app manifest is used. Pass an empty string to clear it. Available only for Android platforms.
     * @param {boolean | null} params.mutableContent - If set to true, iOS runs the app's notification service extension before showing the notification, so it can change the content. Pushes with an image always set it. Available only for iOS Platform.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    updatePush(params: {
        messageId: string;
        topics?: string[] | null;
        users?: string[] | null;
        targets?: string[] | null;
        title?: string | null;
        body?: string | null;
        data?: object | null;
        action?: string | null;
        image?: string | null;
        icon?: string | null;
        sound?: string | null;
        color?: string | null;
        tag?: string | null;
        badge?: number | null;
        draft?: boolean | null;
        scheduledAt?: string | null;
        contentAvailable?: boolean | null;
        critical?: boolean | null;
        priority?: MessagePriority | null;
        channelId?: string | null;
        mutableContent?: boolean | null;
    }): Promise<Models.Message>;
    /**
     * Update a push notification by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} messageId - Message ID.
     * @param {string[] | null} topics - List of Topic IDs.
     * @param {string[] | null} users - List of User IDs.
     * @param {string[] | null} targets - List of Targets IDs.
     * @param {string | null} title - Title for push notification.
     * @param {string | null} body - Body for push notification.
     * @param {object | null} data - Additional Data for push notification.
     * @param {string | null} action - Action for push notification.
     * @param {string | null} image - Image for push notification. Must be a compound bucket ID to file ID of a jpeg, png, or bmp image in Appwrite Storage. It should be formatted as <BUCKET_ID>:<FILE_ID>.
     * @param {string | null} icon - Icon for push notification. Available only for Android and Web platforms.
     * @param {string | null} sound - Sound for push notification. Available only for Android and iOS platforms.
     * @param {string | null} color - Color for push notification. Available only for Android platforms.
     * @param {string | null} tag - Tag for push notification. Available only for Android platforms.
     * @param {number | null} badge - Badge for push notification. Available only for iOS platforms.
     * @param {boolean | null} draft - Is message a draft
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @param {boolean | null} contentAvailable - If set to true, the notification will be delivered in the background. Available only for iOS Platform.
     * @param {boolean | null} critical - If set to true, the notification will be marked as critical. This requires the app to have the critical notification entitlement. Available only for iOS Platform.
     * @param {MessagePriority | null} priority - Set the notification priority. "normal" will consider device battery state and may send notifications later. "high" will always attempt to immediately deliver the notification.
     * @param {string | null} channelId - ID of the notification channel to deliver the notification on. The app must have already created a channel with this ID, otherwise the channel from the app manifest is used. Pass an empty string to clear it. Available only for Android platforms.
     * @param {boolean | null} mutableContent - If set to true, iOS runs the app's notification service extension before showing the notification, so it can change the content. Pushes with an image always set it. Available only for iOS Platform.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updatePush(
        messageId: string,
        topics?: string[] | null,
        users?: string[] | null,
        targets?: string[] | null,
        title?: string | null,
        body?: string | null,
        data?: object | null,
        action?: string | null,
        image?: string | null,
        icon?: string | null,
        sound?: string | null,
        color?: string | null,
        tag?: string | null,
        badge?: number | null,
        draft?: boolean | null,
        scheduledAt?: string | null,
        contentAvailable?: boolean | null,
        critical?: boolean | null,
        priority?: MessagePriority | null,
        channelId?: string | null,
        mutableContent?: boolean | null,
    ): Promise<Models.Message>;
    updatePush(
        paramsOrFirst:
            | {
                  messageId: string;
                  topics?: string[] | null;
                  users?: string[] | null;
                  targets?: string[] | null;
                  title?: string | null;
                  body?: string | null;
                  data?: object | null;
                  action?: string | null;
                  image?: string | null;
                  icon?: string | null;
                  sound?: string | null;
                  color?: string | null;
                  tag?: string | null;
                  badge?: number | null;
                  draft?: boolean | null;
                  scheduledAt?: string | null;
                  contentAvailable?: boolean | null;
                  critical?: boolean | null;
                  priority?: MessagePriority | null;
                  channelId?: string | null;
                  mutableContent?: boolean | null;
              }
            | string,
        ...rest: [
            (string[] | null)?,
            (string[] | null)?,
            (string[] | null)?,
            (string | null)?,
            (string | null)?,
            (object | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (string | null)?,
            (number | null)?,
            (boolean | null)?,
            (string | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (MessagePriority | null)?,
            (string | null)?,
            (boolean | null)?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            topics?: string[] | null;
            users?: string[] | null;
            targets?: string[] | null;
            title?: string | null;
            body?: string | null;
            data?: object | null;
            action?: string | null;
            image?: string | null;
            icon?: string | null;
            sound?: string | null;
            color?: string | null;
            tag?: string | null;
            badge?: number | null;
            draft?: boolean | null;
            scheduledAt?: string | null;
            contentAvailable?: boolean | null;
            critical?: boolean | null;
            priority?: MessagePriority | null;
            channelId?: string | null;
            mutableContent?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                topics?: string[] | null;
                users?: string[] | null;
                targets?: string[] | null;
                title?: string | null;
                body?: string | null;
                data?: object | null;
                action?: string | null;
                image?: string | null;
                icon?: string | null;
                sound?: string | null;
                color?: string | null;
                tag?: string | null;
                badge?: number | null;
                draft?: boolean | null;
                scheduledAt?: string | null;
                contentAvailable?: boolean | null;
                critical?: boolean | null;
                priority?: MessagePriority | null;
                channelId?: string | null;
                mutableContent?: boolean | null;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                topics: rest[0] as string[] | null,
                users: rest[1] as string[] | null,
                targets: rest[2] as string[] | null,
                title: rest[3] as string | null,
                body: rest[4] as string | null,
                data: rest[5] as object | null,
                action: rest[6] as string | null,
                image: rest[7] as string | null,
                icon: rest[8] as string | null,
                sound: rest[9] as string | null,
                color: rest[10] as string | null,
                tag: rest[11] as string | null,
                badge: rest[12] as number | null,
                draft: rest[13] as boolean | null,
                scheduledAt: rest[14] as string | null,
                contentAvailable: rest[15] as boolean | null,
                critical: rest[16] as boolean | null,
                priority: rest[17] as MessagePriority | null,
                channelId: rest[18] as string | null,
                mutableContent: rest[19] as boolean | null,
            };
        }

        const messageId = params.messageId;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const title = params.title;
        const body = params.body;
        const data = params.data;
        const action = params.action;
        const image = params.image;
        const icon = params.icon;
        const sound = params.sound;
        const color = params.color;
        const tag = params.tag;
        const badge = params.badge;
        const draft = params.draft;
        const scheduledAt = params.scheduledAt;
        const contentAvailable = params.contentAvailable;
        const critical = params.critical;
        const priority = params.priority;
        const channelId = params.channelId;
        const mutableContent = params.mutableContent;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/push/{messageId}'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof title !== 'undefined') {
            apiPayload['title'] = title;
        }
        if (typeof body !== 'undefined') {
            apiPayload['body'] = body;
        }
        if (typeof data !== 'undefined') {
            apiPayload['data'] = data;
        }
        if (typeof action !== 'undefined') {
            apiPayload['action'] = action;
        }
        if (typeof image !== 'undefined') {
            apiPayload['image'] = image;
        }
        if (typeof icon !== 'undefined') {
            apiPayload['icon'] = icon;
        }
        if (typeof sound !== 'undefined') {
            apiPayload['sound'] = sound;
        }
        if (typeof color !== 'undefined') {
            apiPayload['color'] = color;
        }
        if (typeof tag !== 'undefined') {
            apiPayload['tag'] = tag;
        }
        if (typeof badge !== 'undefined') {
            apiPayload['badge'] = badge;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        if (typeof contentAvailable !== 'undefined') {
            apiPayload['contentAvailable'] = contentAvailable;
        }
        if (typeof critical !== 'undefined') {
            apiPayload['critical'] = critical;
        }
        if (typeof priority !== 'undefined') {
            apiPayload['priority'] = priority;
        }
        if (typeof channelId !== 'undefined') {
            apiPayload['channelId'] = channelId;
        }
        if (typeof mutableContent !== 'undefined') {
            apiPayload['mutableContent'] = mutableContent;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new SMS message.
     *
     * @param {string} params.messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.content - SMS Content.
     * @param {string[]} params.topics - List of Topic IDs.
     * @param {string[]} params.users - List of User IDs.
     * @param {string[]} params.targets - List of Targets IDs.
     * @param {boolean} params.draft - Is message a draft
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.createSMS` instead.
     */
    createSms(params: {
        messageId: string;
        content: string;
        topics?: string[];
        users?: string[];
        targets?: string[];
        draft?: boolean;
        scheduledAt?: string | null;
    }): Promise<Models.Message>;
    /**
     * Create a new SMS message.
     *
     * @param {string} messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} content - SMS Content.
     * @param {string[]} topics - List of Topic IDs.
     * @param {string[]} users - List of User IDs.
     * @param {string[]} targets - List of Targets IDs.
     * @param {boolean} draft - Is message a draft
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSms(
        messageId: string,
        content: string,
        topics?: string[],
        users?: string[],
        targets?: string[],
        draft?: boolean,
        scheduledAt?: string | null,
    ): Promise<Models.Message>;
    createSms(
        paramsOrFirst:
            | {
                  messageId: string;
                  content: string;
                  topics?: string[];
                  users?: string[];
                  targets?: string[];
                  draft?: boolean;
                  scheduledAt?: string | null;
              }
            | string,
        ...rest: [
            string?,
            string[]?,
            string[]?,
            string[]?,
            boolean?,
            (string | null)?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            content: string;
            topics?: string[];
            users?: string[];
            targets?: string[];
            draft?: boolean;
            scheduledAt?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                content: string;
                topics?: string[];
                users?: string[];
                targets?: string[];
                draft?: boolean;
                scheduledAt?: string | null;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                content: rest[0] as string,
                topics: rest[1] as string[],
                users: rest[2] as string[],
                targets: rest[3] as string[],
                draft: rest[4] as boolean,
                scheduledAt: rest[5] as string | null,
            };
        }

        const messageId = params.messageId;
        const content = params.content;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const draft = params.draft;
        const scheduledAt = params.scheduledAt;
        if (typeof messageId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        if (typeof content === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "content"',
            );
        }
        const apiPath = '/messaging/messages/sms';
        const apiPayload: Payload = {};
        if (typeof messageId !== 'undefined') {
            apiPayload['messageId'] = messageId;
        }
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new SMS message.
     *
     * @param {string} params.messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.content - SMS Content.
     * @param {string[]} params.topics - List of Topic IDs.
     * @param {string[]} params.users - List of User IDs.
     * @param {string[]} params.targets - List of Targets IDs.
     * @param {boolean} params.draft - Is message a draft
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    createSMS(params: {
        messageId: string;
        content: string;
        topics?: string[];
        users?: string[];
        targets?: string[];
        draft?: boolean;
        scheduledAt?: string | null;
    }): Promise<Models.Message>;
    /**
     * Create a new SMS message.
     *
     * @param {string} messageId - Message ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} content - SMS Content.
     * @param {string[]} topics - List of Topic IDs.
     * @param {string[]} users - List of User IDs.
     * @param {string[]} targets - List of Targets IDs.
     * @param {boolean} draft - Is message a draft
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSMS(
        messageId: string,
        content: string,
        topics?: string[],
        users?: string[],
        targets?: string[],
        draft?: boolean,
        scheduledAt?: string | null,
    ): Promise<Models.Message>;
    createSMS(
        paramsOrFirst:
            | {
                  messageId: string;
                  content: string;
                  topics?: string[];
                  users?: string[];
                  targets?: string[];
                  draft?: boolean;
                  scheduledAt?: string | null;
              }
            | string,
        ...rest: [
            string?,
            string[]?,
            string[]?,
            string[]?,
            boolean?,
            (string | null)?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            content: string;
            topics?: string[];
            users?: string[];
            targets?: string[];
            draft?: boolean;
            scheduledAt?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                content: string;
                topics?: string[];
                users?: string[];
                targets?: string[];
                draft?: boolean;
                scheduledAt?: string | null;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                content: rest[0] as string,
                topics: rest[1] as string[],
                users: rest[2] as string[],
                targets: rest[3] as string[],
                draft: rest[4] as boolean,
                scheduledAt: rest[5] as string | null,
            };
        }

        const messageId = params.messageId;
        const content = params.content;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const draft = params.draft;
        const scheduledAt = params.scheduledAt;
        if (typeof messageId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        if (typeof content === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "content"',
            );
        }
        const apiPath = '/messaging/messages/sms';
        const apiPayload: Payload = {};
        if (typeof messageId !== 'undefined') {
            apiPayload['messageId'] = messageId;
        }
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} params.messageId - Message ID.
     * @param {string[] | null} params.topics - List of Topic IDs.
     * @param {string[] | null} params.users - List of User IDs.
     * @param {string[] | null} params.targets - List of Targets IDs.
     * @param {string | null} params.content - Email Content.
     * @param {boolean | null} params.draft - Is message a draft
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.updateSMS` instead.
     */
    updateSms(params: {
        messageId: string;
        topics?: string[] | null;
        users?: string[] | null;
        targets?: string[] | null;
        content?: string | null;
        draft?: boolean | null;
        scheduledAt?: string | null;
    }): Promise<Models.Message>;
    /**
     * Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} messageId - Message ID.
     * @param {string[] | null} topics - List of Topic IDs.
     * @param {string[] | null} users - List of User IDs.
     * @param {string[] | null} targets - List of Targets IDs.
     * @param {string | null} content - Email Content.
     * @param {boolean | null} draft - Is message a draft
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSms(
        messageId: string,
        topics?: string[] | null,
        users?: string[] | null,
        targets?: string[] | null,
        content?: string | null,
        draft?: boolean | null,
        scheduledAt?: string | null,
    ): Promise<Models.Message>;
    updateSms(
        paramsOrFirst:
            | {
                  messageId: string;
                  topics?: string[] | null;
                  users?: string[] | null;
                  targets?: string[] | null;
                  content?: string | null;
                  draft?: boolean | null;
                  scheduledAt?: string | null;
              }
            | string,
        ...rest: [
            (string[] | null)?,
            (string[] | null)?,
            (string[] | null)?,
            (string | null)?,
            (boolean | null)?,
            (string | null)?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            topics?: string[] | null;
            users?: string[] | null;
            targets?: string[] | null;
            content?: string | null;
            draft?: boolean | null;
            scheduledAt?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                topics?: string[] | null;
                users?: string[] | null;
                targets?: string[] | null;
                content?: string | null;
                draft?: boolean | null;
                scheduledAt?: string | null;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                topics: rest[0] as string[] | null,
                users: rest[1] as string[] | null,
                targets: rest[2] as string[] | null,
                content: rest[3] as string | null,
                draft: rest[4] as boolean | null,
                scheduledAt: rest[5] as string | null,
            };
        }

        const messageId = params.messageId;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const content = params.content;
        const draft = params.draft;
        const scheduledAt = params.scheduledAt;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/sms/{messageId}'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} params.messageId - Message ID.
     * @param {string[] | null} params.topics - List of Topic IDs.
     * @param {string[] | null} params.users - List of User IDs.
     * @param {string[] | null} params.targets - List of Targets IDs.
     * @param {string | null} params.content - Email Content.
     * @param {boolean | null} params.draft - Is message a draft
     * @param {string | null} params.scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    updateSMS(params: {
        messageId: string;
        topics?: string[] | null;
        users?: string[] | null;
        targets?: string[] | null;
        content?: string | null;
        draft?: boolean | null;
        scheduledAt?: string | null;
    }): Promise<Models.Message>;
    /**
     * Update an SMS message by its unique ID. This endpoint only works on messages that are in draft status. Messages that are already processing, sent, or failed cannot be updated.
     *
     *
     * @param {string} messageId - Message ID.
     * @param {string[] | null} topics - List of Topic IDs.
     * @param {string[] | null} users - List of User IDs.
     * @param {string[] | null} targets - List of Targets IDs.
     * @param {string | null} content - Email Content.
     * @param {boolean | null} draft - Is message a draft
     * @param {string | null} scheduledAt - Scheduled delivery time for message in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. DateTime value must be in future.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSMS(
        messageId: string,
        topics?: string[] | null,
        users?: string[] | null,
        targets?: string[] | null,
        content?: string | null,
        draft?: boolean | null,
        scheduledAt?: string | null,
    ): Promise<Models.Message>;
    updateSMS(
        paramsOrFirst:
            | {
                  messageId: string;
                  topics?: string[] | null;
                  users?: string[] | null;
                  targets?: string[] | null;
                  content?: string | null;
                  draft?: boolean | null;
                  scheduledAt?: string | null;
              }
            | string,
        ...rest: [
            (string[] | null)?,
            (string[] | null)?,
            (string[] | null)?,
            (string | null)?,
            (boolean | null)?,
            (string | null)?,
        ]
    ): Promise<Models.Message> {
        let params: {
            messageId: string;
            topics?: string[] | null;
            users?: string[] | null;
            targets?: string[] | null;
            content?: string | null;
            draft?: boolean | null;
            scheduledAt?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                topics?: string[] | null;
                users?: string[] | null;
                targets?: string[] | null;
                content?: string | null;
                draft?: boolean | null;
                scheduledAt?: string | null;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                topics: rest[0] as string[] | null,
                users: rest[1] as string[] | null,
                targets: rest[2] as string[] | null,
                content: rest[3] as string | null,
                draft: rest[4] as boolean | null,
                scheduledAt: rest[5] as string | null,
            };
        }

        const messageId = params.messageId;
        const topics = params.topics;
        const users = params.users;
        const targets = params.targets;
        const content = params.content;
        const draft = params.draft;
        const scheduledAt = params.scheduledAt;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/sms/{messageId}'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        if (typeof topics !== 'undefined') {
            apiPayload['topics'] = topics;
        }
        if (typeof users !== 'undefined') {
            apiPayload['users'] = users;
        }
        if (typeof targets !== 'undefined') {
            apiPayload['targets'] = targets;
        }
        if (typeof content !== 'undefined') {
            apiPayload['content'] = content;
        }
        if (typeof draft !== 'undefined') {
            apiPayload['draft'] = draft;
        }
        if (typeof scheduledAt !== 'undefined') {
            apiPayload['scheduledAt'] = scheduledAt;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a message by its unique ID.
     *
     *
     * @param {string} params.messageId - Message ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     */
    getMessage(params: { messageId: string }): Promise<Models.Message>;
    /**
     * Get a message by its unique ID.
     *
     *
     * @param {string} messageId - Message ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Message>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getMessage(messageId: string): Promise<Models.Message>;
    getMessage(
        paramsOrFirst: { messageId: string } | string,
    ): Promise<Models.Message> {
        let params: { messageId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { messageId: string };
        } else {
            params = {
                messageId: paramsOrFirst as string,
            };
        }

        const messageId = params.messageId;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/{messageId}'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'message',
            models: {
                message: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        providerType: '',
                        topics: [],
                        users: [],
                        targets: [],
                        deliveredTotal: 0,
                        data: {},
                        status: 'draft',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a message. If the message is not a draft or scheduled, but has been sent, this will not recall the message.
     *
     * @param {string} params.messageId - Message ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    delete(params: { messageId: string }): Promise<{}>;
    /**
     * Delete a message. If the message is not a draft or scheduled, but has been sent, this will not recall the message.
     *
     * @param {string} messageId - Message ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    delete(messageId: string): Promise<{}>;
    delete(paramsOrFirst: { messageId: string } | string): Promise<{}> {
        let params: { messageId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { messageId: string };
        } else {
            params = {
                messageId: paramsOrFirst as string,
            };
        }

        const messageId = params.messageId;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/{messageId}'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Get a list of the targets associated with a message.
     *
     * @param {string} params.messageId - Message ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, providerId, identifier, providerType
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.TargetList>}
     */
    listTargets(params: {
        messageId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.TargetList>;
    /**
     * Get a list of the targets associated with a message.
     *
     * @param {string} messageId - Message ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, providerId, identifier, providerType
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.TargetList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listTargets(
        messageId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.TargetList>;
    listTargets(
        paramsOrFirst:
            { messageId: string; queries?: string[]; total?: boolean } | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.TargetList> {
        let params: { messageId: string; queries?: string[]; total?: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                messageId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                messageId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const messageId = params.messageId;
        const queries = params.queries;
        const total = params.total;
        if (typeof messageId === 'undefined' || messageId === '') {
            throw new AppwriteException(
                'Missing required parameter: "messageId"',
            );
        }
        const apiPath = '/messaging/messages/{messageId}/targets'.replace(
            '{messageId}',
            encodePath(messageId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'targetList',
            models: {
                targetList: {
                    defaults: {
                        total: 0,
                        targets: [],
                    },
                    properties: {
                        targets: {
                            items: 'target',
                        },
                    },
                },
                target: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        userId: '',
                        providerType: '',
                        identifier: '',
                        expired: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a list of all providers from the current Appwrite project.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, provider, type, enabled
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ProviderList>}
     */
    listProviders(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.ProviderList>;
    /**
     * Get a list of all providers from the current Appwrite project.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, provider, type, enabled
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ProviderList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listProviders(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.ProviderList>;
    listProviders(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.ProviderList> {
        let params: { queries?: string[]; search?: string; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean,
            };
        }

        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        const apiPath = '/messaging/providers';
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'providerList',
            models: {
                providerList: {
                    defaults: {
                        total: 0,
                        providers: [],
                    },
                    properties: {
                        providers: {
                            items: 'provider',
                        },
                    },
                },
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Apple Push Notification service provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.authKey - APNS authentication key.
     * @param {string} params.authKeyId - APNS authentication key ID.
     * @param {string} params.teamId - APNS team ID.
     * @param {string} params.bundleId - APNS bundle ID.
     * @param {boolean} params.sandbox - Use APNS sandbox environment.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.createAPNSProvider` instead.
     */
    createApnsProvider(params: {
        providerId: string;
        name: string;
        authKey?: string;
        authKeyId?: string;
        teamId?: string;
        bundleId?: string;
        sandbox?: boolean;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Apple Push Notification service provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} authKey - APNS authentication key.
     * @param {string} authKeyId - APNS authentication key ID.
     * @param {string} teamId - APNS team ID.
     * @param {string} bundleId - APNS bundle ID.
     * @param {boolean} sandbox - Use APNS sandbox environment.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createApnsProvider(
        providerId: string,
        name: string,
        authKey?: string,
        authKeyId?: string,
        teamId?: string,
        bundleId?: string,
        sandbox?: boolean,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createApnsProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  authKey?: string;
                  authKeyId?: string;
                  teamId?: string;
                  bundleId?: string;
                  sandbox?: boolean;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            string?,
            string?,
            boolean?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            authKey?: string;
            authKeyId?: string;
            teamId?: string;
            bundleId?: string;
            sandbox?: boolean;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                authKey?: string;
                authKeyId?: string;
                teamId?: string;
                bundleId?: string;
                sandbox?: boolean;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                authKey: rest[1] as string,
                authKeyId: rest[2] as string,
                teamId: rest[3] as string,
                bundleId: rest[4] as string,
                sandbox: rest[5] as boolean,
                enabled: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const authKey = params.authKey;
        const authKeyId = params.authKeyId;
        const teamId = params.teamId;
        const bundleId = params.bundleId;
        const sandbox = params.sandbox;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/apns';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof authKey !== 'undefined') {
            apiPayload['authKey'] = authKey;
        }
        if (typeof authKeyId !== 'undefined') {
            apiPayload['authKeyId'] = authKeyId;
        }
        if (typeof teamId !== 'undefined') {
            apiPayload['teamId'] = teamId;
        }
        if (typeof bundleId !== 'undefined') {
            apiPayload['bundleId'] = bundleId;
        }
        if (typeof sandbox !== 'undefined') {
            apiPayload['sandbox'] = sandbox;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Apple Push Notification service provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.authKey - APNS authentication key.
     * @param {string} params.authKeyId - APNS authentication key ID.
     * @param {string} params.teamId - APNS team ID.
     * @param {string} params.bundleId - APNS bundle ID.
     * @param {boolean} params.sandbox - Use APNS sandbox environment.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createAPNSProvider(params: {
        providerId: string;
        name: string;
        authKey?: string;
        authKeyId?: string;
        teamId?: string;
        bundleId?: string;
        sandbox?: boolean;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Apple Push Notification service provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} authKey - APNS authentication key.
     * @param {string} authKeyId - APNS authentication key ID.
     * @param {string} teamId - APNS team ID.
     * @param {string} bundleId - APNS bundle ID.
     * @param {boolean} sandbox - Use APNS sandbox environment.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createAPNSProvider(
        providerId: string,
        name: string,
        authKey?: string,
        authKeyId?: string,
        teamId?: string,
        bundleId?: string,
        sandbox?: boolean,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createAPNSProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  authKey?: string;
                  authKeyId?: string;
                  teamId?: string;
                  bundleId?: string;
                  sandbox?: boolean;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            string?,
            string?,
            boolean?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            authKey?: string;
            authKeyId?: string;
            teamId?: string;
            bundleId?: string;
            sandbox?: boolean;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                authKey?: string;
                authKeyId?: string;
                teamId?: string;
                bundleId?: string;
                sandbox?: boolean;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                authKey: rest[1] as string,
                authKeyId: rest[2] as string,
                teamId: rest[3] as string,
                bundleId: rest[4] as string,
                sandbox: rest[5] as boolean,
                enabled: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const authKey = params.authKey;
        const authKeyId = params.authKeyId;
        const teamId = params.teamId;
        const bundleId = params.bundleId;
        const sandbox = params.sandbox;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/apns';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof authKey !== 'undefined') {
            apiPayload['authKey'] = authKey;
        }
        if (typeof authKeyId !== 'undefined') {
            apiPayload['authKeyId'] = authKeyId;
        }
        if (typeof teamId !== 'undefined') {
            apiPayload['teamId'] = teamId;
        }
        if (typeof bundleId !== 'undefined') {
            apiPayload['bundleId'] = bundleId;
        }
        if (typeof sandbox !== 'undefined') {
            apiPayload['sandbox'] = sandbox;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Apple Push Notification service provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.authKey - APNS authentication key.
     * @param {string} params.authKeyId - APNS authentication key ID.
     * @param {string} params.teamId - APNS team ID.
     * @param {string} params.bundleId - APNS bundle ID.
     * @param {boolean | null} params.sandbox - Use APNS sandbox environment.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.updateAPNSProvider` instead.
     */
    updateApnsProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        authKey?: string;
        authKeyId?: string;
        teamId?: string;
        bundleId?: string;
        sandbox?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Update a Apple Push Notification service provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} authKey - APNS authentication key.
     * @param {string} authKeyId - APNS authentication key ID.
     * @param {string} teamId - APNS team ID.
     * @param {string} bundleId - APNS bundle ID.
     * @param {boolean | null} sandbox - Use APNS sandbox environment.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateApnsProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        authKey?: string,
        authKeyId?: string,
        teamId?: string,
        bundleId?: string,
        sandbox?: boolean | null,
    ): Promise<Models.Provider>;
    updateApnsProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  authKey?: string;
                  authKeyId?: string;
                  teamId?: string;
                  bundleId?: string;
                  sandbox?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            authKey?: string;
            authKeyId?: string;
            teamId?: string;
            bundleId?: string;
            sandbox?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                authKey?: string;
                authKeyId?: string;
                teamId?: string;
                bundleId?: string;
                sandbox?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                authKey: rest[2] as string,
                authKeyId: rest[3] as string,
                teamId: rest[4] as string,
                bundleId: rest[5] as string,
                sandbox: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const authKey = params.authKey;
        const authKeyId = params.authKeyId;
        const teamId = params.teamId;
        const bundleId = params.bundleId;
        const sandbox = params.sandbox;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/apns/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof authKey !== 'undefined') {
            apiPayload['authKey'] = authKey;
        }
        if (typeof authKeyId !== 'undefined') {
            apiPayload['authKeyId'] = authKeyId;
        }
        if (typeof teamId !== 'undefined') {
            apiPayload['teamId'] = teamId;
        }
        if (typeof bundleId !== 'undefined') {
            apiPayload['bundleId'] = bundleId;
        }
        if (typeof sandbox !== 'undefined') {
            apiPayload['sandbox'] = sandbox;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Apple Push Notification service provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.authKey - APNS authentication key.
     * @param {string} params.authKeyId - APNS authentication key ID.
     * @param {string} params.teamId - APNS team ID.
     * @param {string} params.bundleId - APNS bundle ID.
     * @param {boolean | null} params.sandbox - Use APNS sandbox environment.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateAPNSProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        authKey?: string;
        authKeyId?: string;
        teamId?: string;
        bundleId?: string;
        sandbox?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Update a Apple Push Notification service provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} authKey - APNS authentication key.
     * @param {string} authKeyId - APNS authentication key ID.
     * @param {string} teamId - APNS team ID.
     * @param {string} bundleId - APNS bundle ID.
     * @param {boolean | null} sandbox - Use APNS sandbox environment.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateAPNSProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        authKey?: string,
        authKeyId?: string,
        teamId?: string,
        bundleId?: string,
        sandbox?: boolean | null,
    ): Promise<Models.Provider>;
    updateAPNSProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  authKey?: string;
                  authKeyId?: string;
                  teamId?: string;
                  bundleId?: string;
                  sandbox?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            authKey?: string;
            authKeyId?: string;
            teamId?: string;
            bundleId?: string;
            sandbox?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                authKey?: string;
                authKeyId?: string;
                teamId?: string;
                bundleId?: string;
                sandbox?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                authKey: rest[2] as string,
                authKeyId: rest[3] as string,
                teamId: rest[4] as string,
                bundleId: rest[5] as string,
                sandbox: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const authKey = params.authKey;
        const authKeyId = params.authKeyId;
        const teamId = params.teamId;
        const bundleId = params.bundleId;
        const sandbox = params.sandbox;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/apns/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof authKey !== 'undefined') {
            apiPayload['authKey'] = authKey;
        }
        if (typeof authKeyId !== 'undefined') {
            apiPayload['authKeyId'] = authKeyId;
        }
        if (typeof teamId !== 'undefined') {
            apiPayload['teamId'] = teamId;
        }
        if (typeof bundleId !== 'undefined') {
            apiPayload['bundleId'] = bundleId;
        }
        if (typeof sandbox !== 'undefined') {
            apiPayload['sandbox'] = sandbox;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Appwrite push provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {number | null} params.qos - Default QoS for topics on this provider (0 or 1). Null lets the subscriber choose.
     * @param {number | null} params.expiry - Default message retention in seconds for offline delivery. Max 7 days (604800). Applies to topics with a null expiry; the lowest across enabled Appwrite providers wins.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createAppwriteProvider(params: {
        providerId: string;
        name: string;
        enabled?: boolean | null;
        qos?: number | null;
        expiry?: number | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Appwrite push provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {number | null} qos - Default QoS for topics on this provider (0 or 1). Null lets the subscriber choose.
     * @param {number | null} expiry - Default message retention in seconds for offline delivery. Max 7 days (604800). Applies to topics with a null expiry; the lowest across enabled Appwrite providers wins.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createAppwriteProvider(
        providerId: string,
        name: string,
        enabled?: boolean | null,
        qos?: number | null,
        expiry?: number | null,
    ): Promise<Models.Provider>;
    createAppwriteProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  enabled?: boolean | null;
                  qos?: number | null;
                  expiry?: number | null;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            (number | null)?,
            (number | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            enabled?: boolean | null;
            qos?: number | null;
            expiry?: number | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                enabled?: boolean | null;
                qos?: number | null;
                expiry?: number | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                qos: rest[2] as number | null,
                expiry: rest[3] as number | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const qos = params.qos;
        const expiry = params.expiry;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/appwrite';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof qos !== 'undefined') {
            apiPayload['qos'] = qos;
        }
        if (typeof expiry !== 'undefined') {
            apiPayload['expiry'] = expiry;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an Appwrite push provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {number | null} params.qos - Default QoS for topics on this provider (0 or 1). Null lets the subscriber choose.
     * @param {number | null} params.expiry - Default message retention in seconds for offline delivery. Max 7 days (604800). Applies to topics with a null expiry; the lowest across enabled Appwrite providers wins.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateAppwriteProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        qos?: number | null;
        expiry?: number | null;
    }): Promise<Models.Provider>;
    /**
     * Update an Appwrite push provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {number | null} qos - Default QoS for topics on this provider (0 or 1). Null lets the subscriber choose.
     * @param {number | null} expiry - Default message retention in seconds for offline delivery. Max 7 days (604800). Applies to topics with a null expiry; the lowest across enabled Appwrite providers wins.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateAppwriteProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        qos?: number | null,
        expiry?: number | null,
    ): Promise<Models.Provider>;
    updateAppwriteProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  qos?: number | null;
                  expiry?: number | null;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            (number | null)?,
            (number | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            qos?: number | null;
            expiry?: number | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                qos?: number | null;
                expiry?: number | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                qos: rest[2] as number | null,
                expiry: rest[3] as number | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const qos = params.qos;
        const expiry = params.expiry;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/appwrite/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof qos !== 'undefined') {
            apiPayload['qos'] = qos;
        }
        if (typeof expiry !== 'undefined') {
            apiPayload['expiry'] = expiry;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Bird email provider. It sends email through Bird's email API with a workspace API key that holds the `emails:write` scope.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Bird workspace API key.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address. Its domain must be verified in the Bird workspace.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createBirdEmailProvider(params: {
        providerId: string;
        name: string;
        apiKey?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Bird email provider. It sends email through Bird's email API with a workspace API key that holds the `emails:write` scope.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Bird workspace API key.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address. Its domain must be verified in the Bird workspace.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createBirdEmailProvider(
        providerId: string,
        name: string,
        apiKey?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createBirdEmailProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            apiKey?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                fromName: rest[2] as string,
                fromEmail: rest[3] as string,
                replyToName: rest[4] as string,
                replyToEmail: rest[5] as string,
                enabled: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/bird-email';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Bird email provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.apiKey - Bird workspace API key.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address. Its domain must be verified in the Bird workspace.
     * @param {string} params.replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} params.replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateBirdEmailProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        apiKey?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Bird email provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} apiKey - Bird workspace API key.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address. Its domain must be verified in the Bird workspace.
     * @param {string} replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateBirdEmailProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        apiKey?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
    ): Promise<Models.Provider>;
    updateBirdEmailProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  apiKey?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            apiKey?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                apiKey?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                apiKey: rest[2] as string,
                fromName: rest[3] as string,
                fromEmail: rest[4] as string,
                replyToName: rest[5] as string,
                replyToEmail: rest[6] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const apiKey = params.apiKey;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/bird-email/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Bird SMS provider. It sends SMS through Bird with a workspace API key that holds the `sms:write` scope.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.apiKey - Bird workspace API key.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createBirdSMSProvider(params: {
        providerId: string;
        name: string;
        from?: string;
        apiKey?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Bird SMS provider. It sends SMS through Bird with a workspace API key that holds the `sms:write` scope.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} apiKey - Bird workspace API key.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createBirdSMSProvider(
        providerId: string,
        name: string,
        from?: string,
        apiKey?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createBirdSMSProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  from?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            from?: string;
            apiKey?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                from?: string;
                apiKey?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                from: rest[1] as string,
                apiKey: rest[2] as string,
                enabled: rest[3] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const from = params.from;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/bird-sms';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Bird SMS provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.apiKey - Bird workspace API key.
     * @param {string} params.from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateBirdSMSProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        apiKey?: string;
        from?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Bird SMS provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} apiKey - Bird workspace API key.
     * @param {string} from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateBirdSMSProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        apiKey?: string,
        from?: string,
    ): Promise<Models.Provider>;
    updateBirdSMSProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  apiKey?: string;
                  from?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            apiKey?: string;
            from?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                apiKey?: string;
                from?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                apiKey: rest[2] as string,
                from: rest[3] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const apiKey = params.apiKey;
        const from = params.from;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/bird-sms/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Firebase Cloud Messaging provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {object | null} params.serviceAccountJSON - FCM service account JSON.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.createFCMProvider` instead.
     */
    createFcmProvider(params: {
        providerId: string;
        name: string;
        serviceAccountJSON?: object | null;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Firebase Cloud Messaging provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {object | null} serviceAccountJSON - FCM service account JSON.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createFcmProvider(
        providerId: string,
        name: string,
        serviceAccountJSON?: object | null,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createFcmProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  serviceAccountJSON?: object | null;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, (object | null)?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            serviceAccountJSON?: object | null;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                serviceAccountJSON?: object | null;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                serviceAccountJSON: rest[1] as object | null,
                enabled: rest[2] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const serviceAccountJSON = params.serviceAccountJSON;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/fcm';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof serviceAccountJSON !== 'undefined') {
            apiPayload['serviceAccountJSON'] = serviceAccountJSON;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Firebase Cloud Messaging provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {object | null} params.serviceAccountJSON - FCM service account JSON.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createFCMProvider(params: {
        providerId: string;
        name: string;
        serviceAccountJSON?: object | null;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Firebase Cloud Messaging provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {object | null} serviceAccountJSON - FCM service account JSON.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createFCMProvider(
        providerId: string,
        name: string,
        serviceAccountJSON?: object | null,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createFCMProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  serviceAccountJSON?: object | null;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, (object | null)?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            serviceAccountJSON?: object | null;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                serviceAccountJSON?: object | null;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                serviceAccountJSON: rest[1] as object | null,
                enabled: rest[2] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const serviceAccountJSON = params.serviceAccountJSON;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/fcm';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof serviceAccountJSON !== 'undefined') {
            apiPayload['serviceAccountJSON'] = serviceAccountJSON;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Firebase Cloud Messaging provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {object | null} params.serviceAccountJSON - FCM service account JSON.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.updateFCMProvider` instead.
     */
    updateFcmProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        serviceAccountJSON?: object | null;
    }): Promise<Models.Provider>;
    /**
     * Update a Firebase Cloud Messaging provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {object | null} serviceAccountJSON - FCM service account JSON.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateFcmProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        serviceAccountJSON?: object | null,
    ): Promise<Models.Provider>;
    updateFcmProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  serviceAccountJSON?: object | null;
              }
            | string,
        ...rest: [string?, (boolean | null)?, (object | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            serviceAccountJSON?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                serviceAccountJSON?: object | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                serviceAccountJSON: rest[2] as object | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const serviceAccountJSON = params.serviceAccountJSON;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/fcm/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof serviceAccountJSON !== 'undefined') {
            apiPayload['serviceAccountJSON'] = serviceAccountJSON;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Firebase Cloud Messaging provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {object | null} params.serviceAccountJSON - FCM service account JSON.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateFCMProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        serviceAccountJSON?: object | null;
    }): Promise<Models.Provider>;
    /**
     * Update a Firebase Cloud Messaging provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {object | null} serviceAccountJSON - FCM service account JSON.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateFCMProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        serviceAccountJSON?: object | null,
    ): Promise<Models.Provider>;
    updateFCMProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  serviceAccountJSON?: object | null;
              }
            | string,
        ...rest: [string?, (boolean | null)?, (object | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            serviceAccountJSON?: object | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                serviceAccountJSON?: object | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                serviceAccountJSON: rest[2] as object | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const serviceAccountJSON = params.serviceAccountJSON;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/fcm/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof serviceAccountJSON !== 'undefined') {
            apiPayload['serviceAccountJSON'] = serviceAccountJSON;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Mailgun provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Mailgun API Key.
     * @param {string} params.domain - Mailgun Domain.
     * @param {boolean | null} params.isEuRegion - Set as EU region.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createMailgunProvider(params: {
        providerId: string;
        name: string;
        apiKey?: string;
        domain?: string;
        isEuRegion?: boolean | null;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Mailgun provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Mailgun API Key.
     * @param {string} domain - Mailgun Domain.
     * @param {boolean | null} isEuRegion - Set as EU region.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name. Reply to name must have reply to email as well.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email. Reply to email must have reply to name as well.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createMailgunProvider(
        providerId: string,
        name: string,
        apiKey?: string,
        domain?: string,
        isEuRegion?: boolean | null,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createMailgunProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey?: string;
                  domain?: string;
                  isEuRegion?: boolean | null;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            apiKey?: string;
            domain?: string;
            isEuRegion?: boolean | null;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey?: string;
                domain?: string;
                isEuRegion?: boolean | null;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                domain: rest[2] as string,
                isEuRegion: rest[3] as boolean | null,
                fromName: rest[4] as string,
                fromEmail: rest[5] as string,
                replyToName: rest[6] as string,
                replyToEmail: rest[7] as string,
                enabled: rest[8] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const domain = params.domain;
        const isEuRegion = params.isEuRegion;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/mailgun';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof domain !== 'undefined') {
            apiPayload['domain'] = domain;
        }
        if (typeof isEuRegion !== 'undefined') {
            apiPayload['isEuRegion'] = isEuRegion;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Mailgun provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Mailgun API Key.
     * @param {string} params.domain - Mailgun Domain.
     * @param {boolean | null} params.isEuRegion - Set as EU region.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateMailgunProvider(params: {
        providerId: string;
        name?: string;
        apiKey?: string;
        domain?: string;
        isEuRegion?: boolean | null;
        enabled?: boolean | null;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Mailgun provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Mailgun API Key.
     * @param {string} domain - Mailgun Domain.
     * @param {boolean | null} isEuRegion - Set as EU region.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateMailgunProvider(
        providerId: string,
        name?: string,
        apiKey?: string,
        domain?: string,
        isEuRegion?: boolean | null,
        enabled?: boolean | null,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
    ): Promise<Models.Provider>;
    updateMailgunProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  apiKey?: string;
                  domain?: string;
                  isEuRegion?: boolean | null;
                  enabled?: boolean | null;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            (boolean | null)?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            apiKey?: string;
            domain?: string;
            isEuRegion?: boolean | null;
            enabled?: boolean | null;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                apiKey?: string;
                domain?: string;
                isEuRegion?: boolean | null;
                enabled?: boolean | null;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                domain: rest[2] as string,
                isEuRegion: rest[3] as boolean | null,
                enabled: rest[4] as boolean | null,
                fromName: rest[5] as string,
                fromEmail: rest[6] as string,
                replyToName: rest[7] as string,
                replyToEmail: rest[8] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const domain = params.domain;
        const isEuRegion = params.isEuRegion;
        const enabled = params.enabled;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/mailgun/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof domain !== 'undefined') {
            apiPayload['domain'] = domain;
        }
        if (typeof isEuRegion !== 'undefined') {
            apiPayload['isEuRegion'] = isEuRegion;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new MSG91 provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.templateId - Msg91 template ID
     * @param {string} params.senderId - Msg91 sender ID.
     * @param {string} params.authKey - Msg91 auth key.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createMsg91Provider(params: {
        providerId: string;
        name: string;
        templateId?: string;
        senderId?: string;
        authKey?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new MSG91 provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} templateId - Msg91 template ID
     * @param {string} senderId - Msg91 sender ID.
     * @param {string} authKey - Msg91 auth key.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createMsg91Provider(
        providerId: string,
        name: string,
        templateId?: string,
        senderId?: string,
        authKey?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createMsg91Provider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  templateId?: string;
                  senderId?: string;
                  authKey?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            templateId?: string;
            senderId?: string;
            authKey?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                templateId?: string;
                senderId?: string;
                authKey?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                templateId: rest[1] as string,
                senderId: rest[2] as string,
                authKey: rest[3] as string,
                enabled: rest[4] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const templateId = params.templateId;
        const senderId = params.senderId;
        const authKey = params.authKey;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/msg91';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof templateId !== 'undefined') {
            apiPayload['templateId'] = templateId;
        }
        if (typeof senderId !== 'undefined') {
            apiPayload['senderId'] = senderId;
        }
        if (typeof authKey !== 'undefined') {
            apiPayload['authKey'] = authKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a MSG91 provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.templateId - Msg91 template ID.
     * @param {string} params.senderId - Msg91 sender ID.
     * @param {string} params.authKey - Msg91 auth key.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateMsg91Provider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        templateId?: string;
        senderId?: string;
        authKey?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a MSG91 provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} templateId - Msg91 template ID.
     * @param {string} senderId - Msg91 sender ID.
     * @param {string} authKey - Msg91 auth key.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateMsg91Provider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        templateId?: string,
        senderId?: string,
        authKey?: string,
    ): Promise<Models.Provider>;
    updateMsg91Provider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  templateId?: string;
                  senderId?: string;
                  authKey?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            templateId?: string;
            senderId?: string;
            authKey?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                templateId?: string;
                senderId?: string;
                authKey?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                templateId: rest[2] as string,
                senderId: rest[3] as string,
                authKey: rest[4] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const templateId = params.templateId;
        const senderId = params.senderId;
        const authKey = params.authKey;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/msg91/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof templateId !== 'undefined') {
            apiPayload['templateId'] = templateId;
        }
        if (typeof senderId !== 'undefined') {
            apiPayload['senderId'] = senderId;
        }
        if (typeof authKey !== 'undefined') {
            apiPayload['authKey'] = authKey;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Resend provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Resend API key.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createResendProvider(params: {
        providerId: string;
        name: string;
        apiKey?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Resend provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Resend API key.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createResendProvider(
        providerId: string,
        name: string,
        apiKey?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createResendProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            apiKey?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                fromName: rest[2] as string,
                fromEmail: rest[3] as string,
                replyToName: rest[4] as string,
                replyToEmail: rest[5] as string,
                enabled: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/resend';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Resend provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.apiKey - Resend API key.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} params.replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateResendProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        apiKey?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Resend provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} apiKey - Resend API key.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateResendProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        apiKey?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
    ): Promise<Models.Provider>;
    updateResendProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  apiKey?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            apiKey?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                apiKey?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                apiKey: rest[2] as string,
                fromName: rest[3] as string,
                fromEmail: rest[4] as string,
                replyToName: rest[5] as string,
                replyToEmail: rest[6] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const apiKey = params.apiKey;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/resend/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Sendgrid provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.apiKey - Sendgrid API key.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createSendgridProvider(params: {
        providerId: string;
        name: string;
        apiKey?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Sendgrid provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} apiKey - Sendgrid API key.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSendgridProvider(
        providerId: string,
        name: string,
        apiKey?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createSendgridProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  apiKey?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            apiKey?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                apiKey?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                apiKey: rest[1] as string,
                fromName: rest[2] as string,
                fromEmail: rest[3] as string,
                replyToName: rest[4] as string,
                replyToEmail: rest[5] as string,
                enabled: rest[6] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const apiKey = params.apiKey;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/sendgrid';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Sendgrid provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.apiKey - Sendgrid API key.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} params.replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateSendgridProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        apiKey?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Sendgrid provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} apiKey - Sendgrid API key.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSendgridProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        apiKey?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
    ): Promise<Models.Provider>;
    updateSendgridProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  apiKey?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            apiKey?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                apiKey?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                apiKey: rest[2] as string,
                fromName: rest[3] as string,
                fromEmail: rest[4] as string,
                replyToName: rest[5] as string,
                replyToEmail: rest[6] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const apiKey = params.apiKey;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/sendgrid/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Amazon SES provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.accessKey - AWS access key ID.
     * @param {string} params.secretKey - AWS secret access key.
     * @param {string} params.region - AWS region, for example us-east-1.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createSesProvider(params: {
        providerId: string;
        name: string;
        accessKey?: string;
        secretKey?: string;
        region?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Amazon SES provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} accessKey - AWS access key ID.
     * @param {string} secretKey - AWS secret access key.
     * @param {string} region - AWS region, for example us-east-1.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSesProvider(
        providerId: string,
        name: string,
        accessKey?: string,
        secretKey?: string,
        region?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createSesProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  accessKey?: string;
                  secretKey?: string;
                  region?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            accessKey?: string;
            secretKey?: string;
            region?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                accessKey?: string;
                secretKey?: string;
                region?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                accessKey: rest[1] as string,
                secretKey: rest[2] as string,
                region: rest[3] as string,
                fromName: rest[4] as string,
                fromEmail: rest[5] as string,
                replyToName: rest[6] as string,
                replyToEmail: rest[7] as string,
                enabled: rest[8] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const accessKey = params.accessKey;
        const secretKey = params.secretKey;
        const region = params.region;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/ses';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof accessKey !== 'undefined') {
            apiPayload['accessKey'] = accessKey;
        }
        if (typeof secretKey !== 'undefined') {
            apiPayload['secretKey'] = secretKey;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an Amazon SES provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.accessKey - AWS access key ID.
     * @param {string} params.secretKey - AWS secret access key.
     * @param {string} params.region - AWS region, for example us-east-1.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} params.replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateSesProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        accessKey?: string;
        secretKey?: string;
        region?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
    }): Promise<Models.Provider>;
    /**
     * Update an Amazon SES provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} accessKey - AWS access key ID.
     * @param {string} secretKey - AWS secret access key.
     * @param {string} region - AWS region, for example us-east-1.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSesProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        accessKey?: string,
        secretKey?: string,
        region?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
    ): Promise<Models.Provider>;
    updateSesProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  accessKey?: string;
                  secretKey?: string;
                  region?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
              }
            | string,
        ...rest: [
            string?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            accessKey?: string;
            secretKey?: string;
            region?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                accessKey?: string;
                secretKey?: string;
                region?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                accessKey: rest[2] as string,
                secretKey: rest[3] as string,
                region: rest[4] as string,
                fromName: rest[5] as string,
                fromEmail: rest[6] as string,
                replyToName: rest[7] as string,
                replyToEmail: rest[8] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const accessKey = params.accessKey;
        const secretKey = params.secretKey;
        const region = params.region;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/ses/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof accessKey !== 'undefined') {
            apiPayload['accessKey'] = accessKey;
        }
        if (typeof secretKey !== 'undefined') {
            apiPayload['secretKey'] = secretKey;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new SMTP provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number} params.port - The default SMTP server port.
     * @param {string} params.username - Authentication username.
     * @param {string} params.password - Authentication password.
     * @param {SmtpEncryption} params.encryption - Encryption type. Can be omitted, 'ssl', or 'tls'
     * @param {boolean} params.autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} params.mailer - The value to use for the X-Mailer header.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.createSMTPProvider` instead.
     */
    createSmtpProvider(params: {
        providerId: string;
        name: string;
        host: string;
        port?: number;
        username?: string;
        password?: string;
        encryption?: SmtpEncryption;
        autoTLS?: boolean;
        mailer?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new SMTP provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number} port - The default SMTP server port.
     * @param {string} username - Authentication username.
     * @param {string} password - Authentication password.
     * @param {SmtpEncryption} encryption - Encryption type. Can be omitted, 'ssl', or 'tls'
     * @param {boolean} autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} mailer - The value to use for the X-Mailer header.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSmtpProvider(
        providerId: string,
        name: string,
        host: string,
        port?: number,
        username?: string,
        password?: string,
        encryption?: SmtpEncryption,
        autoTLS?: boolean,
        mailer?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createSmtpProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  host: string;
                  port?: number;
                  username?: string;
                  password?: string;
                  encryption?: SmtpEncryption;
                  autoTLS?: boolean;
                  mailer?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            number?,
            string?,
            string?,
            SmtpEncryption?,
            boolean?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            host: string;
            port?: number;
            username?: string;
            password?: string;
            encryption?: SmtpEncryption;
            autoTLS?: boolean;
            mailer?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                host: string;
                port?: number;
                username?: string;
                password?: string;
                encryption?: SmtpEncryption;
                autoTLS?: boolean;
                mailer?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                host: rest[1] as string,
                port: rest[2] as number,
                username: rest[3] as string,
                password: rest[4] as string,
                encryption: rest[5] as SmtpEncryption,
                autoTLS: rest[6] as boolean,
                mailer: rest[7] as string,
                fromName: rest[8] as string,
                fromEmail: rest[9] as string,
                replyToName: rest[10] as string,
                replyToEmail: rest[11] as string,
                enabled: rest[12] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const host = params.host;
        const port = params.port;
        const username = params.username;
        const password = params.password;
        const encryption = params.encryption;
        const autoTLS = params.autoTLS;
        const mailer = params.mailer;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof host === 'undefined') {
            throw new AppwriteException('Missing required parameter: "host"');
        }
        const apiPath = '/messaging/providers/smtp';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof port !== 'undefined') {
            apiPayload['port'] = port;
        }
        if (typeof username !== 'undefined') {
            apiPayload['username'] = username;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof encryption !== 'undefined') {
            apiPayload['encryption'] = encryption;
        }
        if (typeof autoTLS !== 'undefined') {
            apiPayload['autoTLS'] = autoTLS;
        }
        if (typeof mailer !== 'undefined') {
            apiPayload['mailer'] = mailer;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new SMTP provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number} params.port - The default SMTP server port.
     * @param {string} params.username - Authentication username.
     * @param {string} params.password - Authentication password.
     * @param {SmtpEncryption} params.encryption - Encryption type. Can be omitted, 'ssl', or 'tls'
     * @param {boolean} params.autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} params.mailer - The value to use for the X-Mailer header.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} params.replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createSMTPProvider(params: {
        providerId: string;
        name: string;
        host: string;
        port?: number;
        username?: string;
        password?: string;
        encryption?: SmtpEncryption;
        autoTLS?: boolean;
        mailer?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new SMTP provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number} port - The default SMTP server port.
     * @param {string} username - Authentication username.
     * @param {string} password - Authentication password.
     * @param {SmtpEncryption} encryption - Encryption type. Can be omitted, 'ssl', or 'tls'
     * @param {boolean} autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} mailer - The value to use for the X-Mailer header.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the reply to field for the mail. Default value is sender name.
     * @param {string} replyToEmail - Email set in the reply to field for the mail. Default value is sender email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSMTPProvider(
        providerId: string,
        name: string,
        host: string,
        port?: number,
        username?: string,
        password?: string,
        encryption?: SmtpEncryption,
        autoTLS?: boolean,
        mailer?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createSMTPProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  host: string;
                  port?: number;
                  username?: string;
                  password?: string;
                  encryption?: SmtpEncryption;
                  autoTLS?: boolean;
                  mailer?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            number?,
            string?,
            string?,
            SmtpEncryption?,
            boolean?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            host: string;
            port?: number;
            username?: string;
            password?: string;
            encryption?: SmtpEncryption;
            autoTLS?: boolean;
            mailer?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                host: string;
                port?: number;
                username?: string;
                password?: string;
                encryption?: SmtpEncryption;
                autoTLS?: boolean;
                mailer?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                host: rest[1] as string,
                port: rest[2] as number,
                username: rest[3] as string,
                password: rest[4] as string,
                encryption: rest[5] as SmtpEncryption,
                autoTLS: rest[6] as boolean,
                mailer: rest[7] as string,
                fromName: rest[8] as string,
                fromEmail: rest[9] as string,
                replyToName: rest[10] as string,
                replyToEmail: rest[11] as string,
                enabled: rest[12] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const host = params.host;
        const port = params.port;
        const username = params.username;
        const password = params.password;
        const encryption = params.encryption;
        const autoTLS = params.autoTLS;
        const mailer = params.mailer;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof host === 'undefined') {
            throw new AppwriteException('Missing required parameter: "host"');
        }
        const apiPath = '/messaging/providers/smtp';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof port !== 'undefined') {
            apiPayload['port'] = port;
        }
        if (typeof username !== 'undefined') {
            apiPayload['username'] = username;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof encryption !== 'undefined') {
            apiPayload['encryption'] = encryption;
        }
        if (typeof autoTLS !== 'undefined') {
            apiPayload['autoTLS'] = autoTLS;
        }
        if (typeof mailer !== 'undefined') {
            apiPayload['mailer'] = mailer;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a SMTP provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number | null} params.port - SMTP port.
     * @param {string} params.username - Authentication username.
     * @param {string} params.password - Authentication password.
     * @param {SmtpEncryption} params.encryption - Encryption type. Can be 'ssl' or 'tls'
     * @param {boolean | null} params.autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} params.mailer - The value to use for the X-Mailer header.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} params.replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated This API has been deprecated since 1.8.0. Please use `Messaging.updateSMTPProvider` instead.
     */
    updateSmtpProvider(params: {
        providerId: string;
        name?: string;
        host?: string;
        port?: number | null;
        username?: string;
        password?: string;
        encryption?: SmtpEncryption;
        autoTLS?: boolean | null;
        mailer?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Update a SMTP provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number | null} port - SMTP port.
     * @param {string} username - Authentication username.
     * @param {string} password - Authentication password.
     * @param {SmtpEncryption} encryption - Encryption type. Can be 'ssl' or 'tls'
     * @param {boolean | null} autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} mailer - The value to use for the X-Mailer header.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSmtpProvider(
        providerId: string,
        name?: string,
        host?: string,
        port?: number | null,
        username?: string,
        password?: string,
        encryption?: SmtpEncryption,
        autoTLS?: boolean | null,
        mailer?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    updateSmtpProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  host?: string;
                  port?: number | null;
                  username?: string;
                  password?: string;
                  encryption?: SmtpEncryption;
                  autoTLS?: boolean | null;
                  mailer?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (number | null)?,
            string?,
            string?,
            SmtpEncryption?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            host?: string;
            port?: number | null;
            username?: string;
            password?: string;
            encryption?: SmtpEncryption;
            autoTLS?: boolean | null;
            mailer?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                host?: string;
                port?: number | null;
                username?: string;
                password?: string;
                encryption?: SmtpEncryption;
                autoTLS?: boolean | null;
                mailer?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                host: rest[1] as string,
                port: rest[2] as number | null,
                username: rest[3] as string,
                password: rest[4] as string,
                encryption: rest[5] as SmtpEncryption,
                autoTLS: rest[6] as boolean | null,
                mailer: rest[7] as string,
                fromName: rest[8] as string,
                fromEmail: rest[9] as string,
                replyToName: rest[10] as string,
                replyToEmail: rest[11] as string,
                enabled: rest[12] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const host = params.host;
        const port = params.port;
        const username = params.username;
        const password = params.password;
        const encryption = params.encryption;
        const autoTLS = params.autoTLS;
        const mailer = params.mailer;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/smtp/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof port !== 'undefined') {
            apiPayload['port'] = port;
        }
        if (typeof username !== 'undefined') {
            apiPayload['username'] = username;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof encryption !== 'undefined') {
            apiPayload['encryption'] = encryption;
        }
        if (typeof autoTLS !== 'undefined') {
            apiPayload['autoTLS'] = autoTLS;
        }
        if (typeof mailer !== 'undefined') {
            apiPayload['mailer'] = mailer;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a SMTP provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {string} params.host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number | null} params.port - SMTP port.
     * @param {string} params.username - Authentication username.
     * @param {string} params.password - Authentication password.
     * @param {SmtpEncryption} params.encryption - Encryption type. Can be 'ssl' or 'tls'
     * @param {boolean | null} params.autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} params.mailer - The value to use for the X-Mailer header.
     * @param {string} params.fromName - Sender Name.
     * @param {string} params.fromEmail - Sender email address.
     * @param {string} params.replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} params.replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateSMTPProvider(params: {
        providerId: string;
        name?: string;
        host?: string;
        port?: number | null;
        username?: string;
        password?: string;
        encryption?: SmtpEncryption;
        autoTLS?: boolean | null;
        mailer?: string;
        fromName?: string;
        fromEmail?: string;
        replyToName?: string;
        replyToEmail?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Update a SMTP provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {string} host - SMTP hosts. Either a single hostname or multiple semicolon-delimited hostnames. You can also specify a different port for each host such as `smtp1.example.com:25;smtp2.example.com`. You can also specify encryption type, for example: `tls://smtp1.example.com:587;ssl://smtp2.example.com:465"`. Hosts will be tried in order.
     * @param {number | null} port - SMTP port.
     * @param {string} username - Authentication username.
     * @param {string} password - Authentication password.
     * @param {SmtpEncryption} encryption - Encryption type. Can be 'ssl' or 'tls'
     * @param {boolean | null} autoTLS - Enable SMTP AutoTLS feature.
     * @param {string} mailer - The value to use for the X-Mailer header.
     * @param {string} fromName - Sender Name.
     * @param {string} fromEmail - Sender email address.
     * @param {string} replyToName - Name set in the Reply To field for the mail. Default value is Sender Name.
     * @param {string} replyToEmail - Email set in the Reply To field for the mail. Default value is Sender Email.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSMTPProvider(
        providerId: string,
        name?: string,
        host?: string,
        port?: number | null,
        username?: string,
        password?: string,
        encryption?: SmtpEncryption,
        autoTLS?: boolean | null,
        mailer?: string,
        fromName?: string,
        fromEmail?: string,
        replyToName?: string,
        replyToEmail?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    updateSMTPProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  host?: string;
                  port?: number | null;
                  username?: string;
                  password?: string;
                  encryption?: SmtpEncryption;
                  autoTLS?: boolean | null;
                  mailer?: string;
                  fromName?: string;
                  fromEmail?: string;
                  replyToName?: string;
                  replyToEmail?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            (number | null)?,
            string?,
            string?,
            SmtpEncryption?,
            (boolean | null)?,
            string?,
            string?,
            string?,
            string?,
            string?,
            (boolean | null)?,
        ]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            host?: string;
            port?: number | null;
            username?: string;
            password?: string;
            encryption?: SmtpEncryption;
            autoTLS?: boolean | null;
            mailer?: string;
            fromName?: string;
            fromEmail?: string;
            replyToName?: string;
            replyToEmail?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                host?: string;
                port?: number | null;
                username?: string;
                password?: string;
                encryption?: SmtpEncryption;
                autoTLS?: boolean | null;
                mailer?: string;
                fromName?: string;
                fromEmail?: string;
                replyToName?: string;
                replyToEmail?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                host: rest[1] as string,
                port: rest[2] as number | null,
                username: rest[3] as string,
                password: rest[4] as string,
                encryption: rest[5] as SmtpEncryption,
                autoTLS: rest[6] as boolean | null,
                mailer: rest[7] as string,
                fromName: rest[8] as string,
                fromEmail: rest[9] as string,
                replyToName: rest[10] as string,
                replyToEmail: rest[11] as string,
                enabled: rest[12] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const host = params.host;
        const port = params.port;
        const username = params.username;
        const password = params.password;
        const encryption = params.encryption;
        const autoTLS = params.autoTLS;
        const mailer = params.mailer;
        const fromName = params.fromName;
        const fromEmail = params.fromEmail;
        const replyToName = params.replyToName;
        const replyToEmail = params.replyToEmail;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/smtp/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof host !== 'undefined') {
            apiPayload['host'] = host;
        }
        if (typeof port !== 'undefined') {
            apiPayload['port'] = port;
        }
        if (typeof username !== 'undefined') {
            apiPayload['username'] = username;
        }
        if (typeof password !== 'undefined') {
            apiPayload['password'] = password;
        }
        if (typeof encryption !== 'undefined') {
            apiPayload['encryption'] = encryption;
        }
        if (typeof autoTLS !== 'undefined') {
            apiPayload['autoTLS'] = autoTLS;
        }
        if (typeof mailer !== 'undefined') {
            apiPayload['mailer'] = mailer;
        }
        if (typeof fromName !== 'undefined') {
            apiPayload['fromName'] = fromName;
        }
        if (typeof fromEmail !== 'undefined') {
            apiPayload['fromEmail'] = fromEmail;
        }
        if (typeof replyToName !== 'undefined') {
            apiPayload['replyToName'] = replyToName;
        }
        if (typeof replyToEmail !== 'undefined') {
            apiPayload['replyToEmail'] = replyToEmail;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Telesign provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.customerId - Telesign customer ID.
     * @param {string} params.apiKey - Telesign API key.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createTelesignProvider(params: {
        providerId: string;
        name: string;
        from?: string;
        customerId?: string;
        apiKey?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Telesign provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} customerId - Telesign customer ID.
     * @param {string} apiKey - Telesign API key.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTelesignProvider(
        providerId: string,
        name: string,
        from?: string,
        customerId?: string,
        apiKey?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createTelesignProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  from?: string;
                  customerId?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            from?: string;
            customerId?: string;
            apiKey?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                from?: string;
                customerId?: string;
                apiKey?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                from: rest[1] as string,
                customerId: rest[2] as string,
                apiKey: rest[3] as string,
                enabled: rest[4] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const from = params.from;
        const customerId = params.customerId;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/telesign';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof customerId !== 'undefined') {
            apiPayload['customerId'] = customerId;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Telesign provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.customerId - Telesign customer ID.
     * @param {string} params.apiKey - Telesign API key.
     * @param {string} params.from - Sender number.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateTelesignProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        customerId?: string;
        apiKey?: string;
        from?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Telesign provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} customerId - Telesign customer ID.
     * @param {string} apiKey - Telesign API key.
     * @param {string} from - Sender number.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateTelesignProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        customerId?: string,
        apiKey?: string,
        from?: string,
    ): Promise<Models.Provider>;
    updateTelesignProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  customerId?: string;
                  apiKey?: string;
                  from?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            customerId?: string;
            apiKey?: string;
            from?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                customerId?: string;
                apiKey?: string;
                from?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                customerId: rest[2] as string,
                apiKey: rest[3] as string,
                from: rest[4] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const customerId = params.customerId;
        const apiKey = params.apiKey;
        const from = params.from;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/telesign/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof customerId !== 'undefined') {
            apiPayload['customerId'] = customerId;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Telnyx provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.apiKey - Telnyx API key.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createTelnyxProvider(params: {
        providerId: string;
        name: string;
        from?: string;
        apiKey?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Telnyx provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} apiKey - Telnyx API key.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTelnyxProvider(
        providerId: string,
        name: string,
        from?: string,
        apiKey?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createTelnyxProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  from?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            from?: string;
            apiKey?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                from?: string;
                apiKey?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                from: rest[1] as string,
                apiKey: rest[2] as string,
                enabled: rest[3] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const from = params.from;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/telnyx';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update the Telnyx provider.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.apiKey - Telnyx API key.
     * @param {string} params.from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateTelnyxProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        apiKey?: string;
        from?: string;
    }): Promise<Models.Provider>;
    /**
     * Update the Telnyx provider.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} apiKey - Telnyx API key.
     * @param {string} from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateTelnyxProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        apiKey?: string,
        from?: string,
    ): Promise<Models.Provider>;
    updateTelnyxProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  apiKey?: string;
                  from?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            apiKey?: string;
            from?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                apiKey?: string;
                from?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                apiKey: rest[2] as string,
                from: rest[3] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const apiKey = params.apiKey;
        const from = params.from;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/telnyx/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Textmagic provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.username - Textmagic username.
     * @param {string} params.apiKey - Textmagic apiKey.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createTextmagicProvider(params: {
        providerId: string;
        name: string;
        from?: string;
        username?: string;
        apiKey?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Textmagic provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} username - Textmagic username.
     * @param {string} apiKey - Textmagic apiKey.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTextmagicProvider(
        providerId: string,
        name: string,
        from?: string,
        username?: string,
        apiKey?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createTextmagicProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  from?: string;
                  username?: string;
                  apiKey?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            from?: string;
            username?: string;
            apiKey?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                from?: string;
                username?: string;
                apiKey?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                from: rest[1] as string,
                username: rest[2] as string,
                apiKey: rest[3] as string,
                enabled: rest[4] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const from = params.from;
        const username = params.username;
        const apiKey = params.apiKey;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/textmagic';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof username !== 'undefined') {
            apiPayload['username'] = username;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Textmagic provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.username - Textmagic username.
     * @param {string} params.apiKey - Textmagic apiKey.
     * @param {string} params.from - Sender number.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateTextmagicProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        username?: string;
        apiKey?: string;
        from?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Textmagic provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} username - Textmagic username.
     * @param {string} apiKey - Textmagic apiKey.
     * @param {string} from - Sender number.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateTextmagicProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        username?: string,
        apiKey?: string,
        from?: string,
    ): Promise<Models.Provider>;
    updateTextmagicProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  username?: string;
                  apiKey?: string;
                  from?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            username?: string;
            apiKey?: string;
            from?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                username?: string;
                apiKey?: string;
                from?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                username: rest[2] as string,
                apiKey: rest[3] as string,
                from: rest[4] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const username = params.username;
        const apiKey = params.apiKey;
        const from = params.from;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/textmagic/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof username !== 'undefined') {
            apiPayload['username'] = username;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Twilio provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.accountSid - Twilio account secret ID.
     * @param {string} params.authToken - Twilio authentication token.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createTwilioProvider(params: {
        providerId: string;
        name: string;
        from?: string;
        accountSid?: string;
        authToken?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Twilio provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} accountSid - Twilio account secret ID.
     * @param {string} authToken - Twilio authentication token.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTwilioProvider(
        providerId: string,
        name: string,
        from?: string,
        accountSid?: string,
        authToken?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createTwilioProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  from?: string;
                  accountSid?: string;
                  authToken?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            from?: string;
            accountSid?: string;
            authToken?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                from?: string;
                accountSid?: string;
                authToken?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                from: rest[1] as string,
                accountSid: rest[2] as string,
                authToken: rest[3] as string,
                enabled: rest[4] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const from = params.from;
        const accountSid = params.accountSid;
        const authToken = params.authToken;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/twilio';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof accountSid !== 'undefined') {
            apiPayload['accountSid'] = accountSid;
        }
        if (typeof authToken !== 'undefined') {
            apiPayload['authToken'] = authToken;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Twilio provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.accountSid - Twilio account secret ID.
     * @param {string} params.authToken - Twilio authentication token.
     * @param {string} params.from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateTwilioProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        accountSid?: string;
        authToken?: string;
        from?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Twilio provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} accountSid - Twilio account secret ID.
     * @param {string} authToken - Twilio authentication token.
     * @param {string} from - Sender phone number or alphanumeric sender ID. Format phone numbers with a leading '+' and a country code, e.g., +16175551212.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateTwilioProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        accountSid?: string,
        authToken?: string,
        from?: string,
    ): Promise<Models.Provider>;
    updateTwilioProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  accountSid?: string;
                  authToken?: string;
                  from?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            accountSid?: string;
            authToken?: string;
            from?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                accountSid?: string;
                authToken?: string;
                from?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                accountSid: rest[2] as string,
                authToken: rest[3] as string,
                from: rest[4] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const accountSid = params.accountSid;
        const authToken = params.authToken;
        const from = params.from;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/twilio/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof accountSid !== 'undefined') {
            apiPayload['accountSid'] = accountSid;
        }
        if (typeof authToken !== 'undefined') {
            apiPayload['authToken'] = authToken;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new Vonage provider.
     *
     * @param {string} params.providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Provider name.
     * @param {string} params.from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.apiKey - Vonage API key.
     * @param {string} params.apiSecret - Vonage API secret.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    createVonageProvider(params: {
        providerId: string;
        name: string;
        from?: string;
        apiKey?: string;
        apiSecret?: string;
        enabled?: boolean | null;
    }): Promise<Models.Provider>;
    /**
     * Create a new Vonage provider.
     *
     * @param {string} providerId - Provider ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Provider name.
     * @param {string} from - Sender Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} apiKey - Vonage API key.
     * @param {string} apiSecret - Vonage API secret.
     * @param {boolean | null} enabled - Set as enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createVonageProvider(
        providerId: string,
        name: string,
        from?: string,
        apiKey?: string,
        apiSecret?: string,
        enabled?: boolean | null,
    ): Promise<Models.Provider>;
    createVonageProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name: string;
                  from?: string;
                  apiKey?: string;
                  apiSecret?: string;
                  enabled?: boolean | null;
              }
            | string,
        ...rest: [string?, string?, string?, string?, (boolean | null)?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name: string;
            from?: string;
            apiKey?: string;
            apiSecret?: string;
            enabled?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name: string;
                from?: string;
                apiKey?: string;
                apiSecret?: string;
                enabled?: boolean | null;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                from: rest[1] as string,
                apiKey: rest[2] as string,
                apiSecret: rest[3] as string,
                enabled: rest[4] as boolean | null,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const from = params.from;
        const apiKey = params.apiKey;
        const apiSecret = params.apiSecret;
        const enabled = params.enabled;
        if (typeof providerId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/providers/vonage';
        const apiPayload: Payload = {};
        if (typeof providerId !== 'undefined') {
            apiPayload['providerId'] = providerId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof apiSecret !== 'undefined') {
            apiPayload['apiSecret'] = apiSecret;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a Vonage provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @param {string} params.name - Provider name.
     * @param {boolean | null} params.enabled - Set as enabled.
     * @param {string} params.apiKey - Vonage API key.
     * @param {string} params.apiSecret - Vonage API secret.
     * @param {string} params.from - Sender number.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    updateVonageProvider(params: {
        providerId: string;
        name?: string;
        enabled?: boolean | null;
        apiKey?: string;
        apiSecret?: string;
        from?: string;
    }): Promise<Models.Provider>;
    /**
     * Update a Vonage provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @param {string} name - Provider name.
     * @param {boolean | null} enabled - Set as enabled.
     * @param {string} apiKey - Vonage API key.
     * @param {string} apiSecret - Vonage API secret.
     * @param {string} from - Sender number.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateVonageProvider(
        providerId: string,
        name?: string,
        enabled?: boolean | null,
        apiKey?: string,
        apiSecret?: string,
        from?: string,
    ): Promise<Models.Provider>;
    updateVonageProvider(
        paramsOrFirst:
            | {
                  providerId: string;
                  name?: string;
                  enabled?: boolean | null;
                  apiKey?: string;
                  apiSecret?: string;
                  from?: string;
              }
            | string,
        ...rest: [string?, (boolean | null)?, string?, string?, string?]
    ): Promise<Models.Provider> {
        let params: {
            providerId: string;
            name?: string;
            enabled?: boolean | null;
            apiKey?: string;
            apiSecret?: string;
            from?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                providerId: string;
                name?: string;
                enabled?: boolean | null;
                apiKey?: string;
                apiSecret?: string;
                from?: string;
            };
        } else {
            params = {
                providerId: paramsOrFirst as string,
                name: rest[0] as string,
                enabled: rest[1] as boolean | null,
                apiKey: rest[2] as string,
                apiSecret: rest[3] as string,
                from: rest[4] as string,
            };
        }

        const providerId = params.providerId;
        const name = params.name;
        const enabled = params.enabled;
        const apiKey = params.apiKey;
        const apiSecret = params.apiSecret;
        const from = params.from;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/vonage/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof apiKey !== 'undefined') {
            apiPayload['apiKey'] = apiKey;
        }
        if (typeof apiSecret !== 'undefined') {
            apiPayload['apiSecret'] = apiSecret;
        }
        if (typeof from !== 'undefined') {
            apiPayload['from'] = from;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a provider by its unique ID.
     *
     *
     * @param {string} params.providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     */
    getProvider(params: { providerId: string }): Promise<Models.Provider>;
    /**
     * Get a provider by its unique ID.
     *
     *
     * @param {string} providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Provider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getProvider(providerId: string): Promise<Models.Provider>;
    getProvider(
        paramsOrFirst: { providerId: string } | string,
    ): Promise<Models.Provider> {
        let params: { providerId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { providerId: string };
        } else {
            params = {
                providerId: paramsOrFirst as string,
            };
        }

        const providerId = params.providerId;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'provider',
            models: {
                provider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        provider: '',
                        enabled: true,
                        type: '',
                        credentials: {},
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a provider by its unique ID.
     *
     * @param {string} params.providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProvider(params: { providerId: string }): Promise<{}>;
    /**
     * Delete a provider by its unique ID.
     *
     * @param {string} providerId - Provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProvider(providerId: string): Promise<{}>;
    deleteProvider(
        paramsOrFirst: { providerId: string } | string,
    ): Promise<{}> {
        let params: { providerId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { providerId: string };
        } else {
            params = {
                providerId: paramsOrFirst as string,
            };
        }

        const providerId = params.providerId;
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/messaging/providers/{providerId}'.replace(
            '{providerId}',
            encodePath(providerId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Get a list of all topics from the current Appwrite project.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, description, emailTotal, smsTotal, pushTotal
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.TopicList>}
     */
    listTopics(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.TopicList>;
    /**
     * Get a list of all topics from the current Appwrite project.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, description, emailTotal, smsTotal, pushTotal
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.TopicList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listTopics(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.TopicList>;
    listTopics(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.TopicList> {
        let params: { queries?: string[]; search?: string; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean,
            };
        }

        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        const apiPath = '/messaging/topics';
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'topicList',
            models: {
                topicList: {
                    defaults: {
                        total: 0,
                        topics: [],
                    },
                    properties: {
                        topics: {
                            items: 'topic',
                        },
                    },
                },
                topic: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        emailTotal: 0,
                        smsTotal: 0,
                        pushTotal: 0,
                        subscribe: ['users'],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new topic.
     *
     * @param {string} params.topicId - Topic ID. Choose a custom Topic ID or a new Topic ID.
     * @param {string} params.name - Topic Name.
     * @param {string[]} params.subscribe - An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.
     * @param {number | null} params.qos - MQTT delivery quality of service for this topic. 0 is fire-and-forget (delivered only to clients connected at publish time). 1 persists each message and replays it when a client reconnects without having acknowledged it. Null lets the subscriber choose.
     * @param {number | null} params.expiry - Message retention in seconds for offline delivery. Max 7 days (604800). Null inherits the lowest expiry of the project's enabled Appwrite providers, or the 7-day ledger window if none sets one.
     * @param {string} params.description - Optional description for the topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Topic>}
     */
    createTopic(params: {
        topicId: string;
        name: string;
        subscribe?: string[];
        qos?: number | null;
        expiry?: number | null;
        description?: string;
    }): Promise<Models.Topic>;
    /**
     * Create a new topic.
     *
     * @param {string} topicId - Topic ID. Choose a custom Topic ID or a new Topic ID.
     * @param {string} name - Topic Name.
     * @param {string[]} subscribe - An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.
     * @param {number | null} qos - MQTT delivery quality of service for this topic. 0 is fire-and-forget (delivered only to clients connected at publish time). 1 persists each message and replays it when a client reconnects without having acknowledged it. Null lets the subscriber choose.
     * @param {number | null} expiry - Message retention in seconds for offline delivery. Max 7 days (604800). Null inherits the lowest expiry of the project's enabled Appwrite providers, or the 7-day ledger window if none sets one.
     * @param {string} description - Optional description for the topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Topic>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createTopic(
        topicId: string,
        name: string,
        subscribe?: string[],
        qos?: number | null,
        expiry?: number | null,
        description?: string,
    ): Promise<Models.Topic>;
    createTopic(
        paramsOrFirst:
            | {
                  topicId: string;
                  name: string;
                  subscribe?: string[];
                  qos?: number | null;
                  expiry?: number | null;
                  description?: string;
              }
            | string,
        ...rest: [
            string?,
            string[]?,
            (number | null)?,
            (number | null)?,
            string?,
        ]
    ): Promise<Models.Topic> {
        let params: {
            topicId: string;
            name: string;
            subscribe?: string[];
            qos?: number | null;
            expiry?: number | null;
            description?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                topicId: string;
                name: string;
                subscribe?: string[];
                qos?: number | null;
                expiry?: number | null;
                description?: string;
            };
        } else {
            params = {
                topicId: paramsOrFirst as string,
                name: rest[0] as string,
                subscribe: rest[1] as string[],
                qos: rest[2] as number | null,
                expiry: rest[3] as number | null,
                description: rest[4] as string,
            };
        }

        const topicId = params.topicId;
        const name = params.name;
        const subscribe = params.subscribe;
        const qos = params.qos;
        const expiry = params.expiry;
        const description = params.description;
        if (typeof topicId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/messaging/topics';
        const apiPayload: Payload = {};
        if (typeof topicId !== 'undefined') {
            apiPayload['topicId'] = topicId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof subscribe !== 'undefined') {
            apiPayload['subscribe'] = subscribe;
        }
        if (typeof qos !== 'undefined') {
            apiPayload['qos'] = qos;
        }
        if (typeof expiry !== 'undefined') {
            apiPayload['expiry'] = expiry;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'topic',
            models: {
                topic: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        emailTotal: 0,
                        smsTotal: 0,
                        pushTotal: 0,
                        subscribe: ['users'],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a topic by its unique ID.
     *
     *
     * @param {string} params.topicId - Topic ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Topic>}
     */
    getTopic(params: { topicId: string }): Promise<Models.Topic>;
    /**
     * Get a topic by its unique ID.
     *
     *
     * @param {string} topicId - Topic ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Topic>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getTopic(topicId: string): Promise<Models.Topic>;
    getTopic(
        paramsOrFirst: { topicId: string } | string,
    ): Promise<Models.Topic> {
        let params: { topicId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { topicId: string };
        } else {
            params = {
                topicId: paramsOrFirst as string,
            };
        }

        const topicId = params.topicId;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}'.replace(
            '{topicId}',
            encodePath(topicId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'topic',
            models: {
                topic: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        emailTotal: 0,
                        smsTotal: 0,
                        pushTotal: 0,
                        subscribe: ['users'],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a topic by its unique ID.
     *
     *
     * @param {string} params.topicId - Topic ID.
     * @param {string | null} params.name - Topic Name.
     * @param {string[] | null} params.subscribe - An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.
     * @param {number | null} params.qos - MQTT delivery quality of service for this topic. 0 is fire-and-forget (delivered only to clients connected at publish time). 1 persists each message and replays it when a client reconnects without having acknowledged it. Null lets the subscriber choose.
     * @param {number | null} params.expiry - Message retention in seconds for offline delivery. Max 7 days (604800). Null inherits the lowest expiry of the project's enabled Appwrite providers, or the 7-day ledger window if none sets one.
     * @param {string | null} params.description - Optional description for the topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Topic>}
     */
    updateTopic(params: {
        topicId: string;
        name?: string | null;
        subscribe?: string[] | null;
        qos?: number | null;
        expiry?: number | null;
        description?: string | null;
    }): Promise<Models.Topic>;
    /**
     * Update a topic by its unique ID.
     *
     *
     * @param {string} topicId - Topic ID.
     * @param {string | null} name - Topic Name.
     * @param {string[] | null} subscribe - An array of role strings with subscribe permission. By default all users are granted with any subscribe permission. [learn more about roles](https://appwrite.io/docs/permissions#permission-roles). Maximum of 100 roles are allowed, each 64 characters long.
     * @param {number | null} qos - MQTT delivery quality of service for this topic. 0 is fire-and-forget (delivered only to clients connected at publish time). 1 persists each message and replays it when a client reconnects without having acknowledged it. Null lets the subscriber choose.
     * @param {number | null} expiry - Message retention in seconds for offline delivery. Max 7 days (604800). Null inherits the lowest expiry of the project's enabled Appwrite providers, or the 7-day ledger window if none sets one.
     * @param {string | null} description - Optional description for the topic.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Topic>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateTopic(
        topicId: string,
        name?: string | null,
        subscribe?: string[] | null,
        qos?: number | null,
        expiry?: number | null,
        description?: string | null,
    ): Promise<Models.Topic>;
    updateTopic(
        paramsOrFirst:
            | {
                  topicId: string;
                  name?: string | null;
                  subscribe?: string[] | null;
                  qos?: number | null;
                  expiry?: number | null;
                  description?: string | null;
              }
            | string,
        ...rest: [
            (string | null)?,
            (string[] | null)?,
            (number | null)?,
            (number | null)?,
            (string | null)?,
        ]
    ): Promise<Models.Topic> {
        let params: {
            topicId: string;
            name?: string | null;
            subscribe?: string[] | null;
            qos?: number | null;
            expiry?: number | null;
            description?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                topicId: string;
                name?: string | null;
                subscribe?: string[] | null;
                qos?: number | null;
                expiry?: number | null;
                description?: string | null;
            };
        } else {
            params = {
                topicId: paramsOrFirst as string,
                name: rest[0] as string | null,
                subscribe: rest[1] as string[] | null,
                qos: rest[2] as number | null,
                expiry: rest[3] as number | null,
                description: rest[4] as string | null,
            };
        }

        const topicId = params.topicId;
        const name = params.name;
        const subscribe = params.subscribe;
        const qos = params.qos;
        const expiry = params.expiry;
        const description = params.description;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}'.replace(
            '{topicId}',
            encodePath(topicId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof subscribe !== 'undefined') {
            apiPayload['subscribe'] = subscribe;
        }
        if (typeof qos !== 'undefined') {
            apiPayload['qos'] = qos;
        }
        if (typeof expiry !== 'undefined') {
            apiPayload['expiry'] = expiry;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'topic',
            models: {
                topic: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        emailTotal: 0,
                        smsTotal: 0,
                        pushTotal: 0,
                        subscribe: ['users'],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a topic by its unique ID.
     *
     * @param {string} params.topicId - Topic ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteTopic(params: { topicId: string }): Promise<{}>;
    /**
     * Delete a topic by its unique ID.
     *
     * @param {string} topicId - Topic ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteTopic(topicId: string): Promise<{}>;
    deleteTopic(paramsOrFirst: { topicId: string } | string): Promise<{}> {
        let params: { topicId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { topicId: string };
        } else {
            params = {
                topicId: paramsOrFirst as string,
            };
        }

        const topicId = params.topicId;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}'.replace(
            '{topicId}',
            encodePath(topicId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Get a list of all subscribers from the current Appwrite project.
     *
     * @param {string} params.topicId - Topic ID. The topic ID subscribed to.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: targetId, topicId, userId, providerType
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SubscriberList>}
     */
    listSubscribers(params: {
        topicId: string;
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.SubscriberList>;
    /**
     * Get a list of all subscribers from the current Appwrite project.
     *
     * @param {string} topicId - Topic ID. The topic ID subscribed to.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: targetId, topicId, userId, providerType
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SubscriberList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listSubscribers(
        topicId: string,
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.SubscriberList>;
    listSubscribers(
        paramsOrFirst:
            | {
                  topicId: string;
                  queries?: string[];
                  search?: string;
                  total?: boolean;
              }
            | string,
        ...rest: [string[]?, string?, boolean?]
    ): Promise<Models.SubscriberList> {
        let params: {
            topicId: string;
            queries?: string[];
            search?: string;
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                topicId: string;
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                topicId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean,
            };
        }

        const topicId = params.topicId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}/subscribers'.replace(
            '{topicId}',
            encodePath(topicId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'subscriberList',
            models: {
                subscriberList: {
                    defaults: {
                        total: 0,
                        subscribers: [],
                    },
                    properties: {
                        subscribers: {
                            items: 'subscriber',
                        },
                    },
                },
                subscriber: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        targetId: '',
                        userId: '',
                        userName: '',
                        topicId: '',
                        providerType: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new subscriber.
     *
     * @param {string} params.topicId - Topic ID. The topic ID to subscribe to.
     * @param {string} params.subscriberId - Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.
     * @param {string} params.targetId - Target ID. The target ID to link to the specified Topic ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Subscriber>}
     */
    createSubscriber(params: {
        topicId: string;
        subscriberId: string;
        targetId: string;
    }): Promise<Models.Subscriber>;
    /**
     * Create a new subscriber.
     *
     * @param {string} topicId - Topic ID. The topic ID to subscribe to.
     * @param {string} subscriberId - Subscriber ID. Choose a custom Subscriber ID or a new Subscriber ID.
     * @param {string} targetId - Target ID. The target ID to link to the specified Topic ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Subscriber>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSubscriber(
        topicId: string,
        subscriberId: string,
        targetId: string,
    ): Promise<Models.Subscriber>;
    createSubscriber(
        paramsOrFirst:
            | { topicId: string; subscriberId: string; targetId: string }
            | string,
        ...rest: [string?, string?]
    ): Promise<Models.Subscriber> {
        let params: { topicId: string; subscriberId: string; targetId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                topicId: string;
                subscriberId: string;
                targetId: string;
            };
        } else {
            params = {
                topicId: paramsOrFirst as string,
                subscriberId: rest[0] as string,
                targetId: rest[1] as string,
            };
        }

        const topicId = params.topicId;
        const subscriberId = params.subscriberId;
        const targetId = params.targetId;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        if (typeof subscriberId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "subscriberId"',
            );
        }
        if (typeof targetId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "targetId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}/subscribers'.replace(
            '{topicId}',
            encodePath(topicId),
        );
        const apiPayload: Payload = {};
        if (typeof subscriberId !== 'undefined') {
            apiPayload['subscriberId'] = subscriberId;
        }
        if (typeof targetId !== 'undefined') {
            apiPayload['targetId'] = targetId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'subscriber',
            models: {
                subscriber: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        targetId: '',
                        userId: '',
                        userName: '',
                        topicId: '',
                        providerType: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a subscriber by its unique ID.
     *
     *
     * @param {string} params.topicId - Topic ID. The topic ID subscribed to.
     * @param {string} params.subscriberId - Subscriber ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Subscriber>}
     */
    getSubscriber(params: {
        topicId: string;
        subscriberId: string;
    }): Promise<Models.Subscriber>;
    /**
     * Get a subscriber by its unique ID.
     *
     *
     * @param {string} topicId - Topic ID. The topic ID subscribed to.
     * @param {string} subscriberId - Subscriber ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Subscriber>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getSubscriber(
        topicId: string,
        subscriberId: string,
    ): Promise<Models.Subscriber>;
    getSubscriber(
        paramsOrFirst: { topicId: string; subscriberId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Subscriber> {
        let params: { topicId: string; subscriberId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                topicId: string;
                subscriberId: string;
            };
        } else {
            params = {
                topicId: paramsOrFirst as string,
                subscriberId: rest[0] as string,
            };
        }

        const topicId = params.topicId;
        const subscriberId = params.subscriberId;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        if (typeof subscriberId === 'undefined' || subscriberId === '') {
            throw new AppwriteException(
                'Missing required parameter: "subscriberId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}/subscribers/{subscriberId}'
            .replace('{topicId}', encodePath(topicId))
            .replace('{subscriberId}', encodePath(subscriberId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'subscriber',
            models: {
                subscriber: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        targetId: '',
                        userId: '',
                        userName: '',
                        topicId: '',
                        providerType: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a subscriber by its unique ID.
     *
     * @param {string} params.topicId - Topic ID. The topic ID subscribed to.
     * @param {string} params.subscriberId - Subscriber ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteSubscriber(params: {
        topicId: string;
        subscriberId: string;
    }): Promise<{}>;
    /**
     * Delete a subscriber by its unique ID.
     *
     * @param {string} topicId - Topic ID. The topic ID subscribed to.
     * @param {string} subscriberId - Subscriber ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteSubscriber(topicId: string, subscriberId: string): Promise<{}>;
    deleteSubscriber(
        paramsOrFirst: { topicId: string; subscriberId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { topicId: string; subscriberId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                topicId: string;
                subscriberId: string;
            };
        } else {
            params = {
                topicId: paramsOrFirst as string,
                subscriberId: rest[0] as string,
            };
        }

        const topicId = params.topicId;
        const subscriberId = params.subscriberId;
        if (typeof topicId === 'undefined' || topicId === '') {
            throw new AppwriteException(
                'Missing required parameter: "topicId"',
            );
        }
        if (typeof subscriberId === 'undefined' || subscriberId === '') {
            throw new AppwriteException(
                'Missing required parameter: "subscriberId"',
            );
        }
        const apiPath = '/messaging/topics/{topicId}/subscribers/{subscriberId}'
            .replace('{topicId}', encodePath(topicId))
            .replace('{subscriberId}', encodePath(subscriberId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }
}
