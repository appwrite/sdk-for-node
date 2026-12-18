import { DatabaseType } from './enums/database-type';
import { AttributeStatus } from './enums/attribute-status';
import { ColumnStatus } from './enums/column-status';
import { IndexStatus } from './enums/index-status';
import { DeploymentStatus } from './enums/deployment-status';
import { ExecutionResourceType } from './enums/execution-resource-type';
import { ExecutionTrigger } from './enums/execution-trigger';
import { ExecutionStatus } from './enums/execution-status';
import { ProjectAuthMethodId } from './enums/project-auth-method-id';
import { ProjectServiceId } from './enums/project-service-id';
import { ProjectProtocolId } from './enums/project-protocol-id';
import { MonitorType } from './enums/monitor-type';
import { MonitorResourceType } from './enums/monitor-resource-type';
import { MonitorSeverity } from './enums/monitor-severity';
import { MonitorStatus } from './enums/monitor-status';
import { MonitorMethod } from './enums/monitor-method';
import { MonitorRecord } from './enums/monitor-record';
import { MonitorTlsMode } from './enums/monitor-tls-mode';
import { MonitorResult } from './enums/monitor-result';
import { AlertStatus } from './enums/alert-status';
import { AlertMetric } from './enums/alert-metric';
import { AlertComparator } from './enums/alert-comparator';
import { OAuth2GithubPrompt } from './enums/o-auth-2-github-prompt';
import { OAuth2DiscordPrompt } from './enums/o-auth-2-discord-prompt';
import { OAuth2GooglePrompt } from './enums/o-auth-2-google-prompt';
import { OAuth2ZohoPrompt } from './enums/o-auth-2-zoho-prompt';
import { OAuth2SalesforcePrompt } from './enums/o-auth-2-salesforce-prompt';
import { OAuth2Auth0Prompt } from './enums/o-auth-2-auth-0-prompt';
import { OAuth2OidcPrompt } from './enums/o-auth-2-oidc-prompt';
import { OAuth2OktaPrompt } from './enums/o-auth-2-okta-prompt';
import { OAuth2MicrosoftPrompt } from './enums/o-auth-2-microsoft-prompt';
import { OAuth2KakaoPrompt } from './enums/o-auth-2-kakao-prompt';
import { PlatformType } from './enums/platform-type';
import { ProxyRuleDeploymentResourceType } from './enums/proxy-rule-deployment-resource-type';
import { ProxyRuleStatus } from './enums/proxy-rule-status';
import { ProxyRuleProtocol } from './enums/proxy-rule-protocol';
import { MessageStatus } from './enums/message-status';
import { VideoTimelineStatus } from './enums/video-timeline-status';
import { VideoOutput } from './enums/video-output';
import { VideoCodecId } from './enums/video-codec-id';
import { VideoRenditionStatus } from './enums/video-rendition-status';
import { VideoCaptionStatus } from './enums/video-caption-status';
import { AnalyticsGoalType } from './enums/analytics-goal-type';
import { AnalyticsPropertyType } from './enums/analytics-property-type';
import { BillingPlanGroup } from './enums/billing-plan-group';
import { SsoDomainStatus } from './enums/sso-domain-status';
import { SsoProviderType } from './enums/sso-provider-type';
import { DomainTransferStatusEnum } from './enums/domain-transfer-status-enum';
import { AIRegion } from './enums/ai-region';
import { WafRuleAction } from './enums/waf-rule-action';

/**
 * Appwrite Models
 */
export namespace Models {
    declare const __default: unique symbol;

    /**
     * Rows List
     */
    export type RowList<Row extends Models.Row = Models.DefaultRow> = {
        /**
         * Total number of rows that matched your query.
         */
        total: number;
        /**
         * List of rows.
         */
        rows: Row[];
    };

    /**
     * Documents List
     */
    export type DocumentList<
        Document extends Models.Document = Models.DefaultDocument,
    > = {
        /**
         * Total number of documents that matched your query.
         */
        total: number;
        /**
         * List of documents.
         */
        documents: Document[];
    };

    /**
     * Presences List
     */
    export type PresenceList = {
        /**
         * Total number of presences that matched your query.
         */
        total: number;
        /**
         * List of presences.
         */
        presences: Presence[];
    };

    /**
     * Tables List
     */
    export type TableList = {
        /**
         * Total number of tables that matched your query.
         */
        total: number;
        /**
         * List of tables.
         */
        tables: Table[];
    };

    /**
     * Collections List
     */
    export type CollectionList = {
        /**
         * Total number of collections that matched your query.
         */
        total: number;
        /**
         * List of collections.
         */
        collections: Collection[];
    };

    /**
     * Databases List
     */
    export type DatabaseList = {
        /**
         * Total number of databases that matched your query.
         */
        total: number;
        /**
         * List of databases.
         */
        databases: Database[];
    };

    /**
     * Indexes List
     */
    export type IndexList = {
        /**
         * Total number of indexes that matched your query.
         */
        total: number;
        /**
         * List of indexes.
         */
        indexes: Index[];
    };

    /**
     * Column Indexes List
     */
    export type ColumnIndexList = {
        /**
         * Total number of indexes that matched your query.
         */
        total: number;
        /**
         * List of indexes.
         */
        indexes: ColumnIndex[];
    };

    /**
     * Users List
     */
    export type UserList<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * Total number of users that matched your query.
         */
        total: number;
        /**
         * List of users.
         */
        users: User<Preferences>[];
    };

    /**
     * Sessions List
     */
    export type SessionList = {
        /**
         * Total number of sessions that matched your query.
         */
        total: number;
        /**
         * List of sessions.
         */
        sessions: Session[];
    };

    /**
     * Identities List
     */
    export type IdentityList = {
        /**
         * Total number of identities that matched your query.
         */
        total: number;
        /**
         * List of identities.
         */
        identities: Identity[];
    };

    /**
     * Files List
     */
    export type FileList = {
        /**
         * Total number of files that matched your query.
         */
        total: number;
        /**
         * List of files.
         */
        files: File[];
    };

    /**
     * Buckets List
     */
    export type BucketList = {
        /**
         * Total number of buckets that matched your query.
         */
        total: number;
        /**
         * List of buckets.
         */
        buckets: Bucket[];
    };

    /**
     * Resource Tokens List
     */
    export type ResourceTokenList = {
        /**
         * Total number of tokens that matched your query.
         */
        total: number;
        /**
         * List of tokens.
         */
        tokens: ResourceToken[];
    };

    /**
     * Videos List
     */
    export type VideoList = {
        /**
         * Total number of videos that matched your query.
         */
        total: number;
        /**
         * List of videos.
         */
        videos: Video[];
    };

    /**
     * Video Codecs List
     */
    export type VideoCodecList = {
        /**
         * Total number of codecs that matched your query.
         */
        total: number;
        /**
         * List of codecs.
         */
        codecs: VideoCodec[];
    };

    /**
     * Video Profiles List
     */
    export type VideoProfileList = {
        /**
         * Total number of profiles that matched your query.
         */
        total: number;
        /**
         * List of profiles.
         */
        profiles: VideoProfile[];
    };

    /**
     * Video Renditions List
     */
    export type VideoRenditionList = {
        /**
         * Total number of renditions that matched your query.
         */
        total: number;
        /**
         * List of renditions.
         */
        renditions: VideoRendition[];
    };

    /**
     * Video Captions List
     */
    export type VideoCaptionList = {
        /**
         * Total number of captions that matched your query.
         */
        total: number;
        /**
         * List of captions.
         */
        captions: VideoCaption[];
    };

    /**
     * Teams List
     */
    export type TeamList<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * Total number of teams that matched your query.
         */
        total: number;
        /**
         * List of teams.
         */
        teams: Team<Preferences>[];
    };

    /**
     * Memberships List
     */
    export type MembershipList = {
        /**
         * Total number of memberships that matched your query.
         */
        total: number;
        /**
         * List of memberships.
         */
        memberships: Membership[];
    };

    /**
     * Sites List
     */
    export type SiteList = {
        /**
         * Total number of sites that matched your query.
         */
        total: number;
        /**
         * List of sites.
         */
        sites: Site[];
    };

    /**
     * Functions List
     */
    export type FunctionList = {
        /**
         * Total number of functions that matched your query.
         */
        total: number;
        /**
         * List of functions.
         */
        functions: Function[];
    };

    /**
     * Frameworks List
     */
    export type FrameworkList = {
        /**
         * Total number of frameworks that matched your query.
         */
        total: number;
        /**
         * List of frameworks.
         */
        frameworks: Framework[];
    };

    /**
     * Function Frameworks List
     */
    export type FunctionFrameworkList = {
        /**
         * Total number of frameworks that matched your query.
         */
        total: number;
        /**
         * List of frameworks.
         */
        frameworks: FunctionFramework[];
    };

    /**
     * Runtimes List
     */
    export type RuntimeList = {
        /**
         * Total number of runtimes that matched your query.
         */
        total: number;
        /**
         * List of runtimes.
         */
        runtimes: Runtime[];
    };

    /**
     * Deployments List
     */
    export type DeploymentList = {
        /**
         * Total number of deployments that matched your query.
         */
        total: number;
        /**
         * List of deployments.
         */
        deployments: Deployment[];
    };

    /**
     * Executions List
     */
    export type ExecutionList = {
        /**
         * Total number of executions that matched your query.
         */
        total: number;
        /**
         * List of executions.
         */
        executions: Execution[];
    };

    /**
     * Projects List
     */
    export type ProjectList<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * Total number of projects that matched your query.
         */
        total: number;
        /**
         * List of projects.
         */
        projects: Project<Preferences>[];
    };

    /**
     * Webhooks List
     */
    export type WebhookList = {
        /**
         * Total number of webhooks that matched your query.
         */
        total: number;
        /**
         * List of webhooks.
         */
        webhooks: Webhook[];
    };

    /**
     * Monitors List
     */
    export type MonitorList = {
        /**
         * Total number of monitors that matched your query.
         */
        total: number;
        /**
         * List of monitors.
         */
        monitors: Monitor[];
    };

    /**
     * Alerts List
     */
    export type AlertList = {
        /**
         * Total number of alerts that matched your query.
         */
        total: number;
        /**
         * List of alerts.
         */
        alerts: Alert[];
    };

    /**
     * Escalations List
     */
    export type EscalationList = {
        /**
         * Total number of escalations that matched your query.
         */
        total: number;
        /**
         * List of escalations.
         */
        escalations: Escalation[];
    };

    /**
     * API Keys List
     */
    export type KeyList = {
        /**
         * Total number of keys that matched your query.
         */
        total: number;
        /**
         * List of keys.
         */
        keys: Key[];
    };

    /**
     * Countries List
     */
    export type CountryList = {
        /**
         * Total number of countries that matched your query.
         */
        total: number;
        /**
         * List of countries.
         */
        countries: Country[];
    };

    /**
     * Continents List
     */
    export type ContinentList = {
        /**
         * Total number of continents that matched your query.
         */
        total: number;
        /**
         * List of continents.
         */
        continents: Continent[];
    };

    /**
     * Languages List
     */
    export type LanguageList = {
        /**
         * Total number of languages that matched your query.
         */
        total: number;
        /**
         * List of languages.
         */
        languages: Language[];
    };

    /**
     * Currencies List
     */
    export type CurrencyList = {
        /**
         * Total number of currencies that matched your query.
         */
        total: number;
        /**
         * List of currencies.
         */
        currencies: Currency[];
    };

    /**
     * Phones List
     */
    export type PhoneList = {
        /**
         * Total number of phones that matched your query.
         */
        total: number;
        /**
         * List of phones.
         */
        phones: Phone[];
    };

    /**
     * Variables List
     */
    export type VariableList = {
        /**
         * Total number of variables that matched your query.
         */
        total: number;
        /**
         * List of variables.
         */
        variables: Variable[];
    };

    /**
     * Mock Numbers List
     */
    export type MockNumberList = {
        /**
         * Total number of mockNumbers that matched your query.
         */
        total: number;
        /**
         * List of mockNumbers.
         */
        mockNumbers: MockNumber[];
    };

    /**
     * Policies List
     */
    export type PolicyList = {
        /**
         * Total number of policies in the given project.
         */
        total: number;
        /**
         * List of policies.
         */
        policies: (
            | Models.PolicyPasswordDictionary
            | Models.PolicyPasswordHistory
            | Models.PolicyPasswordStrength
            | Models.PolicyPasswordPersonalData
            | Models.PolicyPasswordPwned
            | Models.PolicyPasswordRotation
            | Models.PolicySessionAlert
            | Models.PolicySessionDuration
            | Models.PolicySessionInvalidation
            | Models.PolicySessionLimit
            | Models.PolicyUserLimit
            | Models.PolicyMembershipPrivacy
            | Models.PolicyMfaFactors
            | Models.PolicyDenyAliasedEmail
            | Models.PolicyDenyDisposableEmail
            | Models.PolicyDenyFreeEmail
            | Models.PolicyDenyCorporateEmail
            | Models.PolicyDenyRealtimeGuests
            | Models.PolicyPasskey
            | Models.PolicyAccountDevices
            | Models.PolicyAiData
        )[];
    };

    /**
     * Email Templates List
     */
    export type EmailTemplateList = {
        /**
         * Total number of templates that matched your query.
         */
        total: number;
        /**
         * List of templates.
         */
        templates: EmailTemplate[];
    };

    /**
     * Rule List
     */
    export type ProxyRuleList = {
        /**
         * Total number of rules that matched your query.
         */
        total: number;
        /**
         * List of rules.
         */
        rules: ProxyRule[];
    };

    /**
     * Locale codes list
     */
    export type LocaleCodeList = {
        /**
         * Total number of localeCodes that matched your query.
         */
        total: number;
        /**
         * List of localeCodes.
         */
        localeCodes: LocaleCode[];
    };

    /**
     * Provider list
     */
    export type ProviderList = {
        /**
         * Total number of providers that matched your query.
         */
        total: number;
        /**
         * List of providers.
         */
        providers: Provider[];
    };

    /**
     * Message list
     */
    export type MessageList = {
        /**
         * Total number of messages that matched your query.
         */
        total: number;
        /**
         * List of messages.
         */
        messages: Message[];
    };

    /**
     * Topic list
     */
    export type TopicList = {
        /**
         * Total number of topics that matched your query.
         */
        total: number;
        /**
         * List of topics.
         */
        topics: Topic[];
    };

    /**
     * Subscriber list
     */
    export type SubscriberList = {
        /**
         * Total number of subscribers that matched your query.
         */
        total: number;
        /**
         * List of subscribers.
         */
        subscribers: Subscriber[];
    };

    /**
     * Target list
     */
    export type TargetList = {
        /**
         * Total number of targets that matched your query.
         */
        total: number;
        /**
         * List of targets.
         */
        targets: Target[];
    };

    /**
     * Transaction List
     */
    export type TransactionList = {
        /**
         * Total number of transactions that matched your query.
         */
        total: number;
        /**
         * List of transactions.
         */
        transactions: Transaction[];
    };

    /**
     * Migrations List
     */
    export type MigrationList = {
        /**
         * Total number of migrations that matched your query.
         */
        total: number;
        /**
         * List of migrations.
         */
        migrations: Migration[];
    };

    /**
     * Specifications List
     */
    export type SpecificationList = {
        /**
         * Total number of specifications that matched your query.
         */
        total: number;
        /**
         * List of specifications.
         */
        specifications: Specification[];
    };

    /**
     * VectorsDB Collections List
     */
    export type VectorsdbCollectionList = {
        /**
         * Total number of collections that matched your query.
         */
        total: number;
        /**
         * List of collections.
         */
        collections: VectorsdbCollection[];
    };

    /**
     * Embedding list
     */
    export type EmbeddingList = {
        /**
         * Total number of embeddings that matched your query.
         */
        total: number;
        /**
         * List of embeddings.
         */
        embeddings: Embedding[];
    };

    /**
     * Insights List
     */
    export type InsightList = {
        /**
         * Total number of insights that matched your query.
         */
        total: number;
        /**
         * List of insights.
         */
        insights: Insight[];
    };

    /**
     * Reports List
     */
    export type ReportList = {
        /**
         * Total number of reports that matched your query.
         */
        total: number;
        /**
         * List of reports.
         */
        reports: Report[];
    };

    /**
     * Database
     */
    export type Database = {
        /**
         * Database ID.
         */
        $id: string;
        /**
         * Database name.
         */
        name: string;
        /**
         * Optional description for the database.
         */
        description: string;
        /**
         * Database creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Database update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * If database is enabled. Can be 'enabled' or 'disabled'. When disabled, the database is inaccessible to users, but remains accessible to Server SDKs using API keys.
         */
        enabled: boolean;
        /**
         * Database type.
         */
        type: DatabaseType;
        /**
         * Dedicated database lifecycle status. Null when the database has no valid dedicated backing.
         */
        status?: DatabaseStatus | null;
        /**
         * Underlying engine of the dedicated backing: postgresql, mysql, or mongodb. A managed product (tablesdb, documentsdb, vectorsdb) reports the engine it runs on, so its type and engine can differ. Null when the database has no dedicated backing.
         */
        engine?: string | null;
        /**
         * Compute specification identifier of the dedicated backing, e.g. s-2vcpu-2gb. Null when the database has no dedicated backing.
         */
        specification?: string | null;
        /**
         * Number of secondary high availability replicas, excluding the primary. Null when backing configuration is unavailable.
         */
        replicas?: number | null;
        /**
         * Error message when the dedicated backing failed. Null when the database has no dedicated backing or has not failed.
         */
        error?: string | null;
        /**
         * Container status of the dedicated backing: active, inactive, or failed (a wake was declined because the backing namespace is gone). Null when the database has no dedicated backing or the runtime has not reported one.
         */
        containerStatus?: string | null;
        /**
         * Idle-lifecycle state of the dedicated backing: active, warm, cold, or hibernated. Null when the database has no dedicated backing or the runtime has not reported one.
         */
        lifecycleState?: string | null;
        /**
         * Database backup policies.
         */
        policies?: BackupPolicy[] | null;
        /**
         * Database backup archives.
         */
        archives?: BackupArchive[] | null;
    };

    /**
     * Embedding
     */
    export type Embedding = {
        /**
         * Embedding model used to generate embeddings.
         */
        model: string;
        /**
         * Number of dimensions for each embedding vector.
         */
        dimension: number;
        /**
         * Embedding vector values. If an error occurs, this will be an empty array.
         */
        embedding: number[];
        /**
         * Error message if embedding generation fails. Empty string if no error.
         */
        error: string;
    };

    /**
     * Collection
     */
    export type Collection = {
        /**
         * Collection ID.
         */
        $id: string;
        /**
         * Collection creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Collection update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * Database ID.
         */
        databaseId: string;
        /**
         * Collection name.
         */
        name: string;
        /**
         * Optional description for the collection.
         */
        description: string;
        /**
         * Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.
         */
        enabled: boolean;
        /**
         * Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        documentSecurity: boolean;
        /**
         * Collection attributes.
         */
        attributes: (
            | Models.AttributeBoolean
            | Models.AttributeBigint
            | Models.AttributeInteger
            | Models.AttributeFloat
            | Models.AttributeEmail
            | Models.AttributeEnum
            | Models.AttributeUrl
            | Models.AttributeIp
            | Models.AttributeDatetime
            | Models.AttributeRelationship
            | Models.AttributePoint
            | Models.AttributeLine
            | Models.AttributePolygon
            | Models.AttributeVarchar
            | Models.AttributeText
            | Models.AttributeMediumtext
            | Models.AttributeLongtext
            | Models.AttributeString
        )[];
        /**
         * Collection indexes.
         */
        indexes: Index[];
        /**
         * Maximum document size in bytes. Returns 0 when no limit applies.
         */
        bytesMax: number;
        /**
         * Currently used document size in bytes based on defined attributes.
         */
        bytesUsed: number;
    };

    /**
     * Attributes List
     */
    export type AttributeList = {
        /**
         * Total number of attributes in the given collection.
         */
        total: number;
        /**
         * List of attributes.
         */
        attributes: (
            | Models.AttributeBoolean
            | Models.AttributeBigint
            | Models.AttributeInteger
            | Models.AttributeFloat
            | Models.AttributeEmail
            | Models.AttributeEnum
            | Models.AttributeUrl
            | Models.AttributeIp
            | Models.AttributeDatetime
            | Models.AttributeRelationship
            | Models.AttributePoint
            | Models.AttributeLine
            | Models.AttributePolygon
            | Models.AttributeVarchar
            | Models.AttributeText
            | Models.AttributeMediumtext
            | Models.AttributeLongtext
            | Models.AttributeString
        )[];
    };

    /**
     * AttributeString
     */
    export type AttributeString = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Attribute size.
         */
        size: number;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
        /**
         * Defines whether this attribute is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * AttributeInteger
     */
    export type AttributeInteger = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Minimum value to enforce for new documents.
         */
        min?: number | bigint | null;
        /**
         * Maximum value to enforce for new documents.
         */
        max?: number | bigint | null;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: number | null;
    };

    /**
     * AttributeBigInt
     */
    export type AttributeBigint = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Minimum value to enforce for new documents.
         */
        min?: number | bigint | null;
        /**
         * Maximum value to enforce for new documents.
         */
        max?: number | bigint | null;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: number | bigint | null;
    };

    /**
     * AttributeFloat
     */
    export type AttributeFloat = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Minimum value to enforce for new documents.
         */
        min?: number | null;
        /**
         * Maximum value to enforce for new documents.
         */
        max?: number | null;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: number | null;
    };

    /**
     * AttributeBoolean
     */
    export type AttributeBoolean = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: boolean | null;
    };

    /**
     * AttributeEmail
     */
    export type AttributeEmail = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
    };

    /**
     * AttributeEnum
     */
    export type AttributeEnum = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Array of elements in enumerated type.
         */
        elements: string[];
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
    };

    /**
     * AttributeIP
     */
    export type AttributeIp = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
    };

    /**
     * AttributeURL
     */
    export type AttributeUrl = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
    };

    /**
     * AttributeDatetime
     */
    export type AttributeDatetime = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ISO 8601 format.
         */
        format: string;
        /**
         * Default value for attribute when not provided. Only null is optional
         */
        default?: string | null;
    };

    /**
     * AttributeRelationship
     */
    export type AttributeRelationship = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * The ID of the related collection.
         */
        relatedCollection: string;
        /**
         * The type of the relationship.
         */
        relationType: string;
        /**
         * Is the relationship two-way?
         */
        twoWay: boolean;
        /**
         * The key of the two-way relationship.
         */
        twoWayKey: string;
        /**
         * How deleting the parent document will propagate to child documents.
         */
        onDelete: string;
        /**
         * Whether this is the parent or child side of the relationship
         */
        side: string;
    };

    /**
     * AttributePoint
     */
    export type AttributePoint = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: number[] | null;
    };

    /**
     * AttributeLine
     */
    export type AttributeLine = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: number[][] | null;
    };

    /**
     * AttributePolygon
     */
    export type AttributePolygon = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: number[][][] | null;
    };

    /**
     * AttributeVarchar
     */
    export type AttributeVarchar = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Attribute size.
         */
        size: number;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
        /**
         * Defines whether this attribute is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * AttributeText
     */
    export type AttributeText = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
        /**
         * Defines whether this attribute is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * AttributeMediumtext
     */
    export type AttributeMediumtext = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
        /**
         * Defines whether this attribute is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * AttributeLongtext
     */
    export type AttributeLongtext = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for attribute when not provided. Cannot be set when attribute is required.
         */
        default?: string | null;
        /**
         * Defines whether this attribute is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * VectorsDB Collection
     */
    export type VectorsdbCollection = {
        /**
         * Collection ID.
         */
        $id: string;
        /**
         * Collection creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Collection update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Collection permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * Database ID.
         */
        databaseId: string;
        /**
         * Collection name.
         */
        name: string;
        /**
         * Optional description for the collection.
         */
        description: string;
        /**
         * Collection enabled. Can be 'enabled' or 'disabled'. When disabled, the collection is inaccessible to users, but remains accessible to Server SDKs using API keys.
         */
        enabled: boolean;
        /**
         * Whether document-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        documentSecurity: boolean;
        /**
         * Collection attributes.
         */
        attributes: (Models.AttributeObject | Models.AttributeVector)[];
        /**
         * Collection indexes.
         */
        indexes: Index[];
        /**
         * Maximum document size in bytes. Returns 0 when no limit applies.
         */
        bytesMax: number;
        /**
         * Currently used document size in bytes based on defined attributes.
         */
        bytesUsed: number;
        /**
         * Embedding dimension.
         */
        dimension: number;
    };

    /**
     * AttributeObject
     */
    export type AttributeObject = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
    };

    /**
     * AttributeVector
     */
    export type AttributeVector = {
        /**
         * Attribute Key.
         */
        key: string;
        /**
         * Optional description for the attribute.
         */
        description: string;
        /**
         * Attribute type.
         */
        type: string;
        /**
         * Attribute status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: AttributeStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an attribute.
         */
        error: string;
        /**
         * Is attribute required?
         */
        required: boolean;
        /**
         * Is attribute an array?
         */
        array?: boolean | null;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Vector dimensions.
         */
        size: number;
    };

    /**
     * Table
     */
    export type Table = {
        /**
         * Table ID.
         */
        $id: string;
        /**
         * Table creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Table update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Table permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * Database ID.
         */
        databaseId: string;
        /**
         * Table name.
         */
        name: string;
        /**
         * Optional description for the table.
         */
        description: string;
        /**
         * Table enabled. Can be 'enabled' or 'disabled'. When disabled, the table is inaccessible to users, but remains accessible to Server SDKs using API keys.
         */
        enabled: boolean;
        /**
         * Whether row-level permissions are enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        rowSecurity: boolean;
        /**
         * Table columns.
         */
        columns: (
            | Models.ColumnBoolean
            | Models.ColumnBigint
            | Models.ColumnInteger
            | Models.ColumnFloat
            | Models.ColumnEmail
            | Models.ColumnEnum
            | Models.ColumnUrl
            | Models.ColumnIp
            | Models.ColumnDatetime
            | Models.ColumnRelationship
            | Models.ColumnPoint
            | Models.ColumnLine
            | Models.ColumnPolygon
            | Models.ColumnVarchar
            | Models.ColumnText
            | Models.ColumnMediumtext
            | Models.ColumnLongtext
            | Models.ColumnString
        )[];
        /**
         * Table indexes.
         */
        indexes: ColumnIndex[];
        /**
         * Maximum row size in bytes. Returns 0 when no limit applies.
         */
        bytesMax: number;
        /**
         * Currently used row size in bytes based on defined columns.
         */
        bytesUsed: number;
    };

    /**
     * Columns List
     */
    export type ColumnList = {
        /**
         * Total number of columns in the given table.
         */
        total: number;
        /**
         * List of columns.
         */
        columns: (
            | Models.ColumnBoolean
            | Models.ColumnBigint
            | Models.ColumnInteger
            | Models.ColumnFloat
            | Models.ColumnEmail
            | Models.ColumnEnum
            | Models.ColumnUrl
            | Models.ColumnIp
            | Models.ColumnDatetime
            | Models.ColumnRelationship
            | Models.ColumnPoint
            | Models.ColumnLine
            | Models.ColumnPolygon
            | Models.ColumnVarchar
            | Models.ColumnText
            | Models.ColumnMediumtext
            | Models.ColumnLongtext
            | Models.ColumnString
        )[];
    };

    /**
     * ColumnString
     */
    export type ColumnString = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Column size.
         */
        size: number;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
        /**
         * Defines whether this column is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * ColumnInteger
     */
    export type ColumnInteger = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Minimum value to enforce for new documents.
         */
        min?: number | bigint | null;
        /**
         * Maximum value to enforce for new documents.
         */
        max?: number | bigint | null;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: number | null;
    };

    /**
     * ColumnBigInt
     */
    export type ColumnBigint = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Minimum value to enforce for new documents.
         */
        min?: number | bigint | null;
        /**
         * Maximum value to enforce for new documents.
         */
        max?: number | bigint | null;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: number | bigint | null;
    };

    /**
     * ColumnFloat
     */
    export type ColumnFloat = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Minimum value to enforce for new documents.
         */
        min?: number | null;
        /**
         * Maximum value to enforce for new documents.
         */
        max?: number | null;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: number | null;
    };

    /**
     * ColumnBoolean
     */
    export type ColumnBoolean = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: boolean | null;
    };

    /**
     * ColumnEmail
     */
    export type ColumnEmail = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
    };

    /**
     * ColumnEnum
     */
    export type ColumnEnum = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Array of elements in enumerated type.
         */
        elements: string[];
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
    };

    /**
     * ColumnIP
     */
    export type ColumnIp = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
    };

    /**
     * ColumnURL
     */
    export type ColumnUrl = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * String format.
         */
        format: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
    };

    /**
     * ColumnDatetime
     */
    export type ColumnDatetime = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ISO 8601 format.
         */
        format: string;
        /**
         * Default value for column when not provided. Only null is optional
         */
        default?: string | null;
    };

    /**
     * ColumnRelationship
     */
    export type ColumnRelationship = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * The ID of the related table.
         */
        relatedTable: string;
        /**
         * The type of the relationship.
         */
        relationType: string;
        /**
         * Is the relationship two-way?
         */
        twoWay: boolean;
        /**
         * The key of the two-way relationship.
         */
        twoWayKey: string;
        /**
         * How deleting the parent document will propagate to child documents.
         */
        onDelete: string;
        /**
         * Whether this is the parent or child side of the relationship
         */
        side: string;
    };

    /**
     * ColumnPoint
     */
    export type ColumnPoint = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: number[] | null;
    };

    /**
     * ColumnLine
     */
    export type ColumnLine = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: number[][] | null;
    };

    /**
     * ColumnPolygon
     */
    export type ColumnPolygon = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: number[][][] | null;
    };

    /**
     * ColumnVarchar
     */
    export type ColumnVarchar = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Column size.
         */
        size: number;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
        /**
         * Defines whether this column is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * ColumnText
     */
    export type ColumnText = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
        /**
         * Defines whether this column is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * ColumnMediumtext
     */
    export type ColumnMediumtext = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
        /**
         * Defines whether this column is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * ColumnLongtext
     */
    export type ColumnLongtext = {
        /**
         * Column Key.
         */
        key: string;
        /**
         * Optional description for the column.
         */
        description: string;
        /**
         * Column type.
         */
        type: string;
        /**
         * Column status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: ColumnStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an column.
         */
        error: string;
        /**
         * Is column required?
         */
        required: boolean;
        /**
         * Is column an array?
         */
        array?: boolean | null;
        /**
         * Column creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Column update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Default value for column when not provided. Cannot be set when column is required.
         */
        default?: string | null;
        /**
         * Defines whether this column is encrypted or not.
         */
        encrypt?: boolean | null;
    };

    /**
     * Index
     */
    export type Index = {
        /**
         * Index ID.
         */
        $id: string;
        /**
         * Index creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Index update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Index key.
         */
        key: string;
        /**
         * Optional description for the index.
         */
        description: string;
        /**
         * Index type.
         */
        type: string;
        /**
         * Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: IndexStatus;
        /**
         * Error message. Displays error generated on failure of creating or deleting an index.
         */
        error: string;
        /**
         * Index attributes.
         */
        attributes: string[];
        /**
         * Index attributes length.
         */
        lengths: number[];
        /**
         * Index orders.
         */
        orders?: string[] | null;
    };

    /**
     * Index
     */
    export type ColumnIndex = {
        /**
         * Index ID.
         */
        $id: string;
        /**
         * Index creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Index update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Index Key.
         */
        key: string;
        /**
         * Optional description for the index.
         */
        description: string;
        /**
         * Index type.
         */
        type: string;
        /**
         * Index status. Possible values: `available`, `processing`, `deleting`, `stuck`, or `failed`
         */
        status: string;
        /**
         * Error message. Displays error generated on failure of creating or deleting an index.
         */
        error: string;
        /**
         * Index columns.
         */
        columns: string[];
        /**
         * Index columns length.
         */
        lengths: number[];
        /**
         * Index orders.
         */
        orders?: string[] | null;
    };

    /**
     * Row
     */
    export type Row = {
        /**
         * Row ID.
         */
        $id: string;
        /**
         * Row sequence ID.
         */
        $sequence: string;
        /**
         * Table ID.
         */
        $tableId: string;
        /**
         * Database ID.
         */
        $databaseId: string;
        /**
         * Row creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Row update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Row permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
    };

    export type DefaultRow = Row & {
        [key: string]: any;
        [__default]: true;
    };

    /**
     * Document
     */
    export type Document = {
        /**
         * Document ID.
         */
        $id: string;
        /**
         * Document sequence ID.
         */
        $sequence: string;
        /**
         * Collection ID.
         */
        $collectionId: string;
        /**
         * Database ID.
         */
        $databaseId: string;
        /**
         * Document creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Document update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Document permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
    };

    export type DefaultDocument = Document & {
        [key: string]: any;
        [__default]: true;
    };

    /**
     * Presence
     */
    export type Presence = {
        /**
         * Presence ID.
         */
        $id: string;
        /**
         * Presence creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Presence update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Presence permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * User ID.
         */
        userId: string;
        /**
         * Presence status.
         */
        status?: string | null;
        /**
         * Presence source.
         */
        source: string;
        /**
         * Presence expiry date in ISO 8601 format.
         */
        expiresAt?: string | null;
        /**
         * Presence metadata.
         */
        metadata?: object | null;
    };

    /**
     * User
     */
    export type User<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * User ID.
         */
        $id: string;
        /**
         * User creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * User update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * User name.
         */
        name: string;
        /**
         * Hashed user password.
         */
        password?: string | null;
        /**
         * Password hashing algorithm.
         */
        hash?: string | null;
        /**
         * Password hashing algorithm configuration.
         */
        hashOptions?: object | null;
        /**
         * User registration date in ISO 8601 format.
         */
        registration: string;
        /**
         * User status. Pass `true` for enabled and `false` for disabled.
         */
        status: boolean;
        /**
         * Labels for the user.
         */
        labels: string[];
        /**
         * Password update time in ISO 8601 format.
         */
        passwordUpdate: string;
        /**
         * User email address.
         */
        email: string;
        /**
         * User phone number in E.164 format.
         */
        phone: string;
        /**
         * Email verification status.
         */
        emailVerification: boolean;
        /**
         * Canonical form of the user email address.
         */
        emailCanonical?: string | null;
        /**
         * Whether the user email is from a free email provider.
         */
        emailIsFree?: boolean | null;
        /**
         * Whether the user email is from a disposable email provider.
         */
        emailIsDisposable?: boolean | null;
        /**
         * Whether the user email is from a corporate domain.
         */
        emailIsCorporate?: boolean | null;
        /**
         * Whether the user email is in its canonical form.
         */
        emailIsCanonical?: boolean | null;
        /**
         * Whether the password was found in a known data breach the last time it was checked. Null when the password has never been checked.
         */
        passwordPwned?: boolean | null;
        /**
         * Phone verification status.
         */
        phoneVerification: boolean;
        /**
         * Multi factor authentication status.
         */
        mfa: boolean;
        /**
         * User preferences as a key-value object
         */
        prefs: Preferences;
        /**
         * A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.
         */
        targets: Target[];
        /**
         * Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.
         */
        accessedAt: string;
        /**
         * Whether the user can impersonate other users.
         */
        impersonator?: boolean | null;
        /**
         * ID of the original actor performing the impersonation. Present only when the current request is impersonating another user. Internal audit logs attribute the action to this user, while the impersonated target is recorded only in internal audit payload data.
         */
        impersonatorUserId?: string | null;
    };

    /**
     * AlgoMD5
     */
    export type AlgoMd5 = {
        /**
         * Algo type.
         */
        type: string;
    };

    /**
     * AlgoSHA
     */
    export type AlgoSha = {
        /**
         * Algo type.
         */
        type: string;
    };

    /**
     * AlgoPHPass
     */
    export type AlgoPhpass = {
        /**
         * Algo type.
         */
        type: string;
    };

    /**
     * AlgoBcrypt
     */
    export type AlgoBcrypt = {
        /**
         * Algo type.
         */
        type: string;
    };

    /**
     * AlgoScrypt
     */
    export type AlgoScrypt = {
        /**
         * Algo type.
         */
        type: string;
        /**
         * CPU complexity of computed hash.
         */
        costCpu: number;
        /**
         * Memory complexity of computed hash.
         */
        costMemory: number;
        /**
         * Parallelization of computed hash.
         */
        costParallel: number;
        /**
         * Length used to compute hash.
         */
        length: number;
    };

    /**
     * AlgoScryptModified
     */
    export type AlgoScryptModified = {
        /**
         * Algo type.
         */
        type: string;
        /**
         * Salt used to compute hash.
         */
        salt: string;
        /**
         * Separator used to compute hash.
         */
        saltSeparator: string;
        /**
         * Key used to compute hash.
         */
        signerKey: string;
    };

    /**
     * AlgoArgon2
     */
    export type AlgoArgon2 = {
        /**
         * Algo type.
         */
        type: string;
        /**
         * Memory used to compute hash.
         */
        memoryCost: number;
        /**
         * Amount of time consumed to compute hash
         */
        timeCost: number;
        /**
         * Number of threads used to compute hash.
         */
        threads: number;
    };

    /**
     * Account
     */
    export type Account<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * User ID.
         */
        $id: string;
        /**
         * User creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * User update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * User name.
         */
        name: string;
        /**
         * User registration date in ISO 8601 format.
         */
        registration: string;
        /**
         * User status. Pass `true` for enabled and `false` for disabled.
         */
        status: boolean;
        /**
         * Labels for the user.
         */
        labels: string[];
        /**
         * Password update time in ISO 8601 format.
         */
        passwordUpdate: string;
        /**
         * User email address.
         */
        email: string;
        /**
         * User phone number in E.164 format.
         */
        phone: string;
        /**
         * Email verification status.
         */
        emailVerification: boolean;
        /**
         * Canonical form of the user email address.
         */
        emailCanonical?: string | null;
        /**
         * Whether the user email is from a free email provider.
         */
        emailIsFree?: boolean | null;
        /**
         * Whether the user email is from a disposable email provider.
         */
        emailIsDisposable?: boolean | null;
        /**
         * Whether the user email is from a corporate domain.
         */
        emailIsCorporate?: boolean | null;
        /**
         * Whether the user email is in its canonical form.
         */
        emailIsCanonical?: boolean | null;
        /**
         * Whether the password was found in a known data breach the last time it was checked. Null when the password has never been checked.
         */
        passwordPwned?: boolean | null;
        /**
         * Phone verification status.
         */
        phoneVerification: boolean;
        /**
         * Multi factor authentication status.
         */
        mfa: boolean;
        /**
         * User preferences as a key-value object
         */
        prefs: Preferences;
        /**
         * A user-owned message receiver. A single user may have multiple e.g. emails, phones, and a browser. Each target is registered with a single provider.
         */
        targets: Target[];
        /**
         * Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.
         */
        accessedAt: string;
        /**
         * Whether the user can impersonate other users.
         */
        impersonator?: boolean | null;
        /**
         * ID of the original actor performing the impersonation. Present only when the current request is impersonating another user. Internal audit logs attribute the action to this user, while the impersonated target is recorded only in internal audit payload data.
         */
        impersonatorUserId?: string | null;
        /**
         * Default Payment method
         */
        paymentMethod?: string | null;
        /**
         * Payment methods
         */
        paymentMethods?: PaymentMethod[] | null;
    };

    /**
     * Preferences
     */
    export type Preferences = {};

    export type DefaultPreferences = Preferences & {
        [key: string]: any;
        [__default]: true;
    };

    /**
     * Session
     */
    export type Session = {
        /**
         * Session ID.
         */
        $id: string;
        /**
         * Session creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Session update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Name of the user the session belongs to. Lets a client label the account, for example in an account switcher.
         */
        userName: string;
        /**
         * Session expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * Session Provider.
         */
        provider: string;
        /**
         * Session Provider User ID.
         */
        providerUid: string;
        /**
         * Session Provider Access Token.
         */
        providerAccessToken: string;
        /**
         * The date of when the access token expires in ISO 8601 format.
         */
        providerAccessTokenExpiry: string;
        /**
         * Session Provider Refresh Token.
         */
        providerRefreshToken: string;
        /**
         * IP in use when the session was created.
         */
        ip: string;
        /**
         * Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).
         */
        osCode: string;
        /**
         * Operating system name.
         */
        osName: string;
        /**
         * Operating system version.
         */
        osVersion: string;
        /**
         * Client type.
         */
        clientType: string;
        /**
         * Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).
         */
        clientCode: string;
        /**
         * Client name.
         */
        clientName: string;
        /**
         * Client version.
         */
        clientVersion: string;
        /**
         * Client engine name.
         */
        clientEngine: string;
        /**
         * Client engine name.
         */
        clientEngineVersion: string;
        /**
         * Device name.
         */
        deviceName: string;
        /**
         * Device brand name.
         */
        deviceBrand: string;
        /**
         * Device model name.
         */
        deviceModel: string;
        /**
         * Country two-character ISO 3166-1 alpha code.
         */
        countryCode: string;
        /**
         * Country name.
         */
        countryName: string;
        /**
         * Returns true if this the current user session.
         */
        current: boolean;
        /**
         * Returns a list of active session factors.
         */
        factors: string[];
        /**
         * Secret used to authenticate the user. Only included if the request was made with an API key
         */
        secret: string;
        /**
         * Most recent date in ISO 8601 format when the session successfully passed MFA challenge.
         */
        mfaUpdatedAt: string;
        /**
         * City
         */
        city?: string | null;
        /**
         * Name of timezone
         */
        timeZone?: string | null;
        /**
         * Postal code
         */
        postalCode?: string | null;
        /**
         * Latitude
         */
        latitude?: number | null;
        /**
         * Longitude
         */
        longitude?: number | null;
        /**
         * Continent code in [ISO 3166-1 alpha-2](https://en.wikipedia.org/wiki/List_of_country_codes) two-character format
         */
        continentCode?: string | null;
        /**
         * Weather code associated with the session location
         */
        weatherCode?: string | null;
        /**
         * Autonomous System Number (ASN) of the session IP
         */
        autonomousSystemNumber?: string | null;
        /**
         * Organization that owns the ASN
         */
        autonomousSystemOrganization?: string | null;
        /**
         * Connection type of the session IP (e.g. cable, cellular, corporate)
         */
        connectionType?: string | null;
        /**
         * User type classification of the session IP (e.g. residential, business, hosting)
         */
        connectionUsageType?: string | null;
        /**
         * Registered organization of the session IP
         */
        connectionOrganization?: string | null;
        /**
         * Internet service provider of the session IP
         */
        isp?: string | null;
    };

    /**
     * Device
     */
    export type Device = {
        /**
         * Device ID.
         */
        $id: string;
        /**
         * Device creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Device update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Device expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * ID of the session that is currently active on the device. Empty when no session is active, for example right after the active session was deleted.
         */
        activeSessionId: string;
        /**
         * List of sessions the device holds. Switch between them to change the active account.
         */
        sessions: Session[];
        /**
         * Secret used to authenticate the device. Carried by the device cookie; only included in the response if the request was made with an API key.
         */
        secret: string;
    };

    /**
     * Identity
     */
    export type Identity = {
        /**
         * Identity ID.
         */
        $id: string;
        /**
         * Identity creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Identity update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Identity Provider.
         */
        provider: string;
        /**
         * ID of the User in the Identity Provider.
         */
        providerUid: string;
        /**
         * Email of the User in the Identity Provider.
         */
        providerEmail: string;
        /**
         * Identity Provider Access Token.
         */
        providerAccessToken: string;
        /**
         * The date of when the access token expires in ISO 8601 format.
         */
        providerAccessTokenExpiry: string;
        /**
         * Identity Provider Refresh Token.
         */
        providerRefreshToken: string;
        /**
         * Identity Provider ID token (JWT) from the most recent native sign-in. Empty for identities created through the browser OAuth2 flow.
         */
        providerIdToken: string;
    };

    /**
     * Token
     */
    export type Token = {
        /**
         * Token ID.
         */
        $id: string;
        /**
         * Token creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Token secret key. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.
         */
        secret: string;
        /**
         * Token expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.
         */
        phrase: string;
    };

    /**
     * JWT
     */
    export type Jwt = {
        /**
         * JWT encoded string.
         */
        jwt: string;
    };

    /**
     * Locale
     */
    export type Locale = {
        /**
         * User IP address.
         */
        ip: string;
        /**
         * Country code in [ISO 3166-1](http://en.wikipedia.org/wiki/ISO_3166-1) two-character format
         */
        countryCode: string;
        /**
         * Country name. This field support localization.
         */
        country: string;
        /**
         * Continent code. A two character continent code "AF" for Africa, "AN" for Antarctica, "AS" for Asia, "EU" for Europe, "NA" for North America, "OC" for Oceania, and "SA" for South America.
         */
        continentCode: string;
        /**
         * Continent name. This field support localization.
         */
        continent: string;
        /**
         * True if country is part of the European Union.
         */
        eu: boolean;
        /**
         * Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format
         */
        currency: string;
        /**
         * City
         */
        city?: string | null;
        /**
         * Name of timezone
         */
        timeZone?: string | null;
        /**
         * Postal code
         */
        postalCode?: string | null;
        /**
         * Latitude
         */
        latitude?: number | null;
        /**
         * Longitude
         */
        longitude?: number | null;
        /**
         * Autonomous System Number (ASN) of the IP
         */
        autonomousSystemNumber?: string | null;
        /**
         * Organization that owns the ASN
         */
        autonomousSystemOrganization?: string | null;
        /**
         * Internet service provider of the IP
         */
        isp?: string | null;
        /**
         * Connection type of the IP (e.g. cable, cellular, corporate)
         */
        connectionType?: string | null;
        /**
         * User type classification of the IP (e.g. residential, business, hosting)
         */
        connectionUsageType?: string | null;
        /**
         * Registered organization of the IP
         */
        connectionOrganization?: string | null;
    };

    /**
     * LocaleCode
     */
    export type LocaleCode = {
        /**
         * Locale codes in [ISO 639-1](https://en.wikipedia.org/wiki/List_of_ISO_639-1_codes)
         */
        code: string;
        /**
         * Locale name
         */
        name: string;
    };

    /**
     * File
     */
    export type File = {
        /**
         * File ID.
         */
        $id: string;
        /**
         * Bucket ID.
         */
        bucketId: string;
        /**
         * File creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * File update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * File permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * File name.
         */
        name: string;
        /**
         * Virtual folder containing the file, with a trailing slash. Empty for the bucket root.
         */
        folder: string;
        /**
         * Full virtual path of the file: the folder followed by the file name.
         */
        key: string;
        /**
         * File MD5 signature.
         */
        signature: string;
        /**
         * File mime type.
         */
        mimeType: string;
        /**
         * File original size in bytes.
         */
        sizeOriginal: number;
        /**
         * File actual stored size in bytes after compression and/or encryption.
         */
        sizeActual: number;
        /**
         * Total number of chunks available
         */
        chunksTotal: number;
        /**
         * Total number of chunks uploaded
         */
        chunksUploaded: number;
        /**
         * Whether file contents are encrypted at rest.
         */
        encryption: boolean;
        /**
         * Compression algorithm used for the file. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).
         */
        compression: string;
    };

    /**
     * Bucket
     */
    export type Bucket = {
        /**
         * Bucket ID.
         */
        $id: string;
        /**
         * Bucket creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Bucket update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Bucket permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * Whether file-level security is enabled. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        fileSecurity: boolean;
        /**
         * Bucket name.
         */
        name: string;
        /**
         * Optional description for the bucket.
         */
        description: string;
        /**
         * Bucket enabled.
         */
        enabled: boolean;
        /**
         * Maximum file size supported in bytes. A value of 0 uses the server or plan limit.
         */
        maximumFileSize: number;
        /**
         * Allowed file extensions.
         */
        allowedFileExtensions: string[];
        /**
         * Compression algorithm chosen for compression. Will be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd).
         */
        compression: string;
        /**
         * Bucket is encrypted.
         */
        encryption: boolean;
        /**
         * Virus scanning is enabled.
         */
        antivirus: boolean;
        /**
         * Image transformations are enabled.
         */
        transformations: boolean;
        /**
         * Metadata such as location, device and capture time is removed from uploaded images.
         */
        stripMetadata: boolean;
        /**
         * Total size of this bucket in bytes.
         */
        totalSize: number;
    };

    /**
     * ResourceToken
     */
    export type ResourceToken = {
        /**
         * Token ID.
         */
        $id: string;
        /**
         * Token creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Resource ID.
         */
        resourceId: string;
        /**
         * Resource type.
         */
        resourceType: string;
        /**
         * Token expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * JWT encoded string.
         */
        secret: string;
        /**
         * Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.
         */
        accessedAt: string;
    };

    /**
     * Team
     */
    export type Team<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * Team ID.
         */
        $id: string;
        /**
         * Team creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Team update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Team name.
         */
        name: string;
        /**
         * Total number of team members.
         */
        total: number;
        /**
         * Team preferences as a key-value object
         */
        prefs: Preferences;
        /**
         * Whether members on the team's verified domains must reach it through single sign-on. Owners are exempt and can always sign in with any method.
         */
        ssoRequired: boolean;
    };

    /**
     * Membership
     */
    export type Membership = {
        /**
         * Membership ID.
         */
        $id: string;
        /**
         * Membership creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Membership update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * User name. Hide this attribute by toggling membership privacy in the Console.
         */
        userName: string;
        /**
         * User email address. Hide this attribute by toggling membership privacy in the Console.
         */
        userEmail: string;
        /**
         * User phone number. Hide this attribute by toggling membership privacy in the Console.
         */
        userPhone: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Team name.
         */
        teamName: string;
        /**
         * Date, the user has been invited to join the team in ISO 8601 format.
         */
        invited: string;
        /**
         * Date, the user has accepted the invitation to join the team in ISO 8601 format.
         */
        joined: string;
        /**
         * User confirmation status, true if the user has joined the team or false otherwise.
         */
        confirm: boolean;
        /**
         * Multi factor authentication status, true if the user has MFA enabled or false otherwise. Hide this attribute by toggling membership privacy in the Console.
         */
        mfa: boolean;
        /**
         * Most recent access date in ISO 8601 format. Show this attribute by toggling membership privacy in the Console.
         */
        userAccessedAt: string;
        /**
         * User list of roles
         */
        roles: string[];
    };

    /**
     * Site
     */
    export type Site = {
        /**
         * Site ID.
         */
        $id: string;
        /**
         * Site creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Site update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Site name.
         */
        name: string;
        /**
         * Optional description for the site.
         */
        description: string;
        /**
         * Site enabled.
         */
        enabled: boolean;
        /**
         * Is the site deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the site to update it with the latest configuration.
         */
        live: boolean;
        /**
         * When disabled, request logs will exclude logs and errors, and site responses will be slightly faster.
         */
        logging: boolean;
        /**
         * Site framework.
         */
        framework: string;
        /**
         * How many days to keep the non-active deployments before they will be automatically deleted.
         */
        deploymentRetention: number;
        /**
         * Site's active deployment ID.
         */
        deploymentId: string;
        /**
         * Active deployment creation date in ISO 8601 format.
         */
        deploymentCreatedAt: string;
        /**
         * Screenshot of active deployment with light theme preference file ID.
         */
        deploymentScreenshotLight: string;
        /**
         * Screenshot of active deployment with dark theme preference file ID.
         */
        deploymentScreenshotDark: string;
        /**
         * Site's latest deployment ID.
         */
        latestDeploymentId: string;
        /**
         * Latest deployment creation date in ISO 8601 format.
         */
        latestDeploymentCreatedAt: string;
        /**
         * Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".
         */
        latestDeploymentStatus: string;
        /**
         * Allowed permission scopes.
         */
        scopes: string[];
        /**
         * Site variables.
         */
        vars: Variable[];
        /**
         * Site request timeout in seconds.
         */
        timeout: number;
        /**
         * The install command used to install the site dependencies.
         */
        installCommand: string;
        /**
         * The build command used to build the site.
         */
        buildCommand: string;
        /**
         * Custom command to use when starting site runtime.
         */
        startCommand: string;
        /**
         * The directory where the site build output is located.
         */
        outputDirectory: string;
        /**
         * Site VCS (Version Control System) installation id.
         */
        installationId: string;
        /**
         * VCS (Version Control System) Repository ID
         */
        providerRepositoryId: string;
        /**
         * VCS (Version Control System) branch name
         */
        providerBranch: string;
        /**
         * Path to site in VCS (Version Control System) repository
         */
        providerRootDirectory: string;
        /**
         * Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests
         */
        providerSilentMode: boolean;
        /**
         * Whether a build summary is posted on pull requests. Commit statuses are still reported when disabled.
         */
        providerComments: boolean;
        /**
         * Whether pushes that match the branch and path rules are deployed automatically.
         */
        providerDeployments: boolean;
        /**
         * Whether the build status is reported on each commit.
         */
        providerStatuses: boolean;
        /**
         * List of branch name patterns that trigger automatic deployments. Supports glob wildcards. Empty list deploys on all branches.
         */
        providerBranches: string[];
        /**
         * List of file path patterns that trigger automatic deployments. Supports glob wildcards. Empty list deploys on all file changes.
         */
        providerPaths: string[];
        /**
         * Machine specification for deployment builds.
         */
        buildSpecification: string;
        /**
         * Machine specification for SSR executions.
         */
        runtimeSpecification: string;
        /**
         * Site build runtime.
         */
        buildRuntime: string;
        /**
         * Site framework adapter.
         */
        adapter: string;
        /**
         * Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.
         */
        fallbackFile: string;
        /**
         * Whether the analytics tracker is injected into pages served on the site's production domains.
         */
        analyticsEnabled: boolean;
        /**
         * ID of the analytics property the site reports to. Kept when analytics is turned off, so turning it back on resumes the same property.
         */
        analyticsPropertyId: string;
    };

    /**
     * Function
     */
    export type Function = {
        /**
         * Function ID.
         */
        $id: string;
        /**
         * Function creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Function update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Execution permissions.
         */
        execute: string[];
        /**
         * Function name.
         */
        name: string;
        /**
         * Optional description for the function.
         */
        description: string;
        /**
         * Function enabled.
         */
        enabled: boolean;
        /**
         * Is the function deployed with the latest configuration? This is set to false if you've changed an environment variables, entrypoint, commands, or other settings that needs redeploy to be applied. When the value is false, redeploy the function to update it with the latest configuration.
         */
        live: boolean;
        /**
         * When disabled, executions will exclude logs and errors, and will be slightly faster.
         */
        logging: boolean;
        /**
         * Function execution and build runtime.
         */
        runtime: string;
        /**
         * How many days to keep the non-active deployments before they will be automatically deleted.
         */
        deploymentRetention: number;
        /**
         * Function's active deployment ID.
         */
        deploymentId: string;
        /**
         * Active deployment creation date in ISO 8601 format.
         */
        deploymentCreatedAt: string;
        /**
         * Function's latest deployment ID.
         */
        latestDeploymentId: string;
        /**
         * Latest deployment creation date in ISO 8601 format.
         */
        latestDeploymentCreatedAt: string;
        /**
         * Status of latest deployment. Possible values are "waiting", "processing", "building", "ready", and "failed".
         */
        latestDeploymentStatus: string;
        /**
         * Allowed permission scopes.
         */
        scopes: string[];
        /**
         * Function variables.
         */
        vars: Variable[];
        /**
         * Function trigger events.
         */
        events: string[];
        /**
         * Function execution schedule in CRON format.
         */
        schedule: string;
        /**
         * Minutes between scheduled executions. 0 when the function has no interval.
         */
        interval?: number | null;
        /**
         * Function execution timeout in seconds.
         */
        timeout: number;
        /**
         * The entrypoint file used to execute the deployment.
         */
        entrypoint: string;
        /**
         * The build command used to build the deployment.
         */
        commands: string;
        /**
         * Web framework the function runs, such as `express`. Empty for a function written for the Appwrite runtime.
         */
        framework: string;
        /**
         * Version of Open Runtimes used for the function.
         */
        version: string;
        /**
         * Function VCS (Version Control System) installation id.
         */
        installationId: string;
        /**
         * VCS (Version Control System) Repository ID
         */
        providerRepositoryId: string;
        /**
         * VCS (Version Control System) branch name
         */
        providerBranch: string;
        /**
         * Path to function in VCS (Version Control System) repository
         */
        providerRootDirectory: string;
        /**
         * Is VCS (Version Control System) connection is in silent mode? When in silence mode, no comments will be posted on the repository pull or merge requests
         */
        providerSilentMode: boolean;
        /**
         * Whether a build summary is posted on pull requests. Commit statuses are still reported when disabled.
         */
        providerComments: boolean;
        /**
         * Whether pushes that match the branch and path rules are deployed automatically.
         */
        providerDeployments: boolean;
        /**
         * Whether the build status is reported on each commit.
         */
        providerStatuses: boolean;
        /**
         * List of branch name patterns that trigger automatic deployments. Supports glob wildcards. Empty list deploys on all branches.
         */
        providerBranches: string[];
        /**
         * List of file path patterns that trigger automatic deployments. Supports glob wildcards. Empty list deploys on all file changes.
         */
        providerPaths: string[];
        /**
         * Machine specification for deployment builds.
         */
        buildSpecification: string;
        /**
         * Machine specification for executions.
         */
        runtimeSpecification: string;
        /**
         * Whether inbound email (SMTP) may trigger this function. Opt-in; default is false. When disabled, recipients for this function are rejected.
         */
        emailEnabled: boolean;
    };

    /**
     * Runtime
     */
    export type Runtime = {
        /**
         * Runtime ID.
         */
        $id: string;
        /**
         * Parent runtime key.
         */
        key: string;
        /**
         * Runtime Name.
         */
        name: string;
        /**
         * Runtime version.
         */
        version: string;
        /**
         * Base Docker image used to build the runtime.
         */
        base: string;
        /**
         * Image name of Docker Hub.
         */
        image: string;
        /**
         * Name of the logo image.
         */
        logo: string;
        /**
         * List of supported architectures.
         */
        supports: string[];
    };

    /**
     * Framework
     */
    export type Framework = {
        /**
         * Framework key.
         */
        key: string;
        /**
         * Framework Name.
         */
        name: string;
        /**
         * Default runtime version.
         */
        buildRuntime: string;
        /**
         * List of supported runtime versions.
         */
        runtimes: string[];
        /**
         * List of supported adapters.
         */
        adapters: FrameworkAdapter[];
    };

    /**
     * Framework Adapter
     */
    export type FrameworkAdapter = {
        /**
         * Adapter key.
         */
        key: string;
        /**
         * Default command to download dependencies.
         */
        installCommand: string;
        /**
         * Default command to build site into output directory.
         */
        buildCommand: string;
        /**
         * Default output directory of build.
         */
        outputDirectory: string;
        /**
         * Name of fallback file to use instead of 404 page. If null, Appwrite 404 page will be displayed.
         */
        fallbackFile?: string | null;
    };

    /**
     * Function Framework
     */
    export type FunctionFramework = {
        /**
         * Framework key.
         */
        key: string;
        /**
         * Framework name.
         */
        name: string;
        /**
         * Runtimes the framework can run on.
         */
        runtimes: string[];
        /**
         * Default entrypoint: the file that starts the app.
         */
        entrypoint: string;
        /**
         * Default build command.
         */
        installCommand: string;
    };

    /**
     * Deployment
     */
    export type Deployment = {
        /**
         * Deployment ID.
         */
        $id: string;
        /**
         * Deployment creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Deployment update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Type of deployment.
         */
        type: string;
        /**
         * Resource ID.
         */
        resourceId: string;
        /**
         * Resource type.
         */
        resourceType: string;
        /**
         * The entrypoint file to use to execute the deployment code.
         */
        entrypoint: string;
        /**
         * The code size in bytes.
         */
        sourceSize: number;
        /**
         * The build output size in bytes.
         */
        buildSize: number;
        /**
         * The total size in bytes (source and build output).
         */
        totalSize: number;
        /**
         * The current build ID.
         */
        buildId: string;
        /**
         * Whether the deployment should be automatically activated.
         */
        activate: boolean;
        /**
         * Screenshot with light theme preference file ID.
         */
        screenshotLight: string;
        /**
         * Screenshot with dark theme preference file ID.
         */
        screenshotDark: string;
        /**
         * The deployment status. Possible values are "waiting", "processing", "building", "ready", "canceled" and "failed".
         */
        status: DeploymentStatus;
        /**
         * The build logs.
         */
        buildLogs: string;
        /**
         * The current build time in seconds.
         */
        buildDuration: number;
        /**
         * Date the build was submitted in ISO 8601 format. Build time counts from here. Null while the deployment waits to be built.
         */
        buildStartedAt?: string | null;
        /**
         * The name of the vcs provider repository
         */
        providerRepositoryName: string;
        /**
         * The name of the vcs provider repository owner
         */
        providerRepositoryOwner: string;
        /**
         * The url of the vcs provider repository
         */
        providerRepositoryUrl: string;
        /**
         * The commit hash of the vcs commit
         */
        providerCommitHash: string;
        /**
         * The url of vcs commit author
         */
        providerCommitAuthorUrl: string;
        /**
         * The name of vcs commit author
         */
        providerCommitAuthor: string;
        /**
         * The commit message
         */
        providerCommitMessage: string;
        /**
         * The url of the vcs commit
         */
        providerCommitUrl: string;
        /**
         * The branch of the vcs repository
         */
        providerBranch: string;
        /**
         * The branch of the vcs repository
         */
        providerBranchUrl: string;
    };

    /**
     * Execution
     */
    export type Execution = {
        /**
         * Execution ID.
         */
        $id: string;
        /**
         * Execution creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Execution update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Execution roles.
         */
        $permissions: string[];
        /**
         * Function or site ID.
         */
        resourceId: string;
        /**
         * Execution resource type.
         */
        resourceType: ExecutionResourceType;
        /**
         * Deployment ID used to create the execution.
         */
        deploymentId: string;
        /**
         * The trigger that caused the resource to execute. Possible values can be: `http`, `schedule`, `event`, or `email`.
         */
        trigger: ExecutionTrigger;
        /**
         * The status of the resource execution. Possible values can be: `waiting`, `processing`, `completed`, `failed`, or `scheduled`.
         */
        status: ExecutionStatus;
        /**
         * HTTP request method type.
         */
        requestMethod: string;
        /**
         * HTTP request path and query.
         */
        requestPath: string;
        /**
         * HTTP request headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.
         */
        requestHeaders: Headers[];
        /**
         * HTTP response status code.
         */
        responseStatusCode: number;
        /**
         * HTTP response body. This will return empty unless execution is created as synchronous.
         */
        responseBody: string;
        /**
         * HTTP response headers as a key-value object. This will return only whitelisted headers. All headers are returned if execution is created as synchronous.
         */
        responseHeaders: Headers[];
        /**
         * Resource logs. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.
         */
        logs: string;
        /**
         * Resource errors. Includes the last 4,000 characters. This will return an empty string unless the response is returned using an API key or as part of a webhook payload.
         */
        errors: string;
        /**
         * Total time the resource(function/site) took to respond, in seconds.
         */
        duration: number;
        /**
         * The scheduled time for execution. If left empty, execution will be queued immediately.
         */
        scheduledAt?: string | null;
    };

    /**
     * Project
     */
    export type Project<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * Project ID.
         */
        $id: string;
        /**
         * Project creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Project update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Project name.
         */
        name: string;
        /**
         * Project team ID.
         */
        teamId: string;
        /**
         * Project region
         */
        region: string;
        /**
         * Status for custom SMTP
         */
        smtpEnabled: boolean;
        /**
         * SMTP sender name
         */
        smtpSenderName: string;
        /**
         * SMTP sender email
         */
        smtpSenderEmail: string;
        /**
         * SMTP reply to name
         */
        smtpReplyToName: string;
        /**
         * SMTP reply to email
         */
        smtpReplyToEmail: string;
        /**
         * SMTP server host name
         */
        smtpHost: string;
        /**
         * SMTP server port
         */
        smtpPort: number;
        /**
         * SMTP server username
         */
        smtpUsername: string;
        /**
         * SMTP server password. This property is write-only and always returned empty.
         */
        smtpPassword: string;
        /**
         * SMTP server secure protocol
         */
        smtpSecure: string;
        /**
         * Status for LDAP sign-in
         */
        ldapEnabled: boolean;
        /**
         * LDAP directory hosts, tried in order.
         */
        ldapHosts: string[];
        /**
         * LDAP directory port.
         */
        ldapPort: number;
        /**
         * LDAP transport encryption: none, ldaps or starttls.
         */
        ldapEncryption: string;
        /**
         * Whether the LDAP directory certificate is verified.
         */
        ldapVerification: boolean;
        /**
         * Certificate in PEM format of the authority that signed the LDAP directory certificate, or the directory certificate itself when it is self-signed. Empty for the system trust store.
         */
        ldapCertificate: string;
        /**
         * Seconds to wait for the LDAP directory to connect and answer.
         */
        ldapTimeout: number;
        /**
         * LDAP subtree the user search starts from.
         */
        ldapBaseDn: string;
        /**
         * LDAP service account used to search for users, empty for anonymous search.
         */
        ldapBindDn: string;
        /**
         * LDAP service account password. This property is write-only and always returned empty.
         */
        ldapBindPassword: string;
        /**
         * LDAP filter that finds the user signing in, with {username} where the username they enter goes.
         */
        ldapUserFilter: string;
        /**
         * LDAP group a user must belong to in order to sign in, empty to allow every user.
         */
        ldapRequiredGroupDn: string;
        /**
         * LDAP attribute holding the identifier that stays the same when an entry is renamed or moved.
         */
        ldapIdAttribute: string;
        /**
         * LDAP attribute holding the email address.
         */
        ldapEmailAttribute: string;
        /**
         * LDAP attribute holding the display name.
         */
        ldapNameAttribute: string;
        /**
         * LDAP attribute holding the phone number, empty when unmapped.
         */
        ldapPhoneAttribute: string;
        /**
         * Number of times the ping was received for this project.
         */
        pingCount: number;
        /**
         * Last ping datetime in ISO 8601 format.
         */
        pingedAt: string;
        /**
         * Labels for the project.
         */
        labels: string[];
        /**
         * Project preferences as a key-value object
         */
        prefs?: Preferences | null;
        /**
         * Project status
         */
        status: string;
        /**
         * Stage progress (completed or skipped) with timestamps and actor types, keyed by stage id.
         */
        onboarding: object;
        /**
         * List of auth methods.
         */
        authMethods: ProjectAuthMethod[];
        /**
         * List of services.
         */
        services: ProjectService[];
        /**
         * List of protocols.
         */
        protocols: ProjectProtocol[];
        /**
         * Project blocks information
         */
        blocks: Block[];
        /**
         * Last time the project was accessed via console. Used with plan's projectInactivityDays to determine if project is paused.
         */
        consoleAccessedAt: string;
        /**
         * Whether WAF enforcement is enabled for the project.
         */
        wafEnabled?: boolean | null;
        /**
         * ID of the project this environment belongs to. Null when the project is not an environment.
         */
        parentId?: string | null;
        /**
         * ID of the environment, as passed in the X-Appwrite-Environment header, when the project is accessed as one. Null when the project is not an environment.
         */
        environmentId?: string | null;
        /**
         * Billing limits reached
         */
        billingLimits?: BillingLimits | null;
        /**
         * First time the project received a non-console API request. Empty until the project is used.
         */
        firstAccessedAt?: string | null;
        /**
         * Last time the project was accessed through the MCP server. Empty if it was never accessed via MCP.
         */
        mcpAccessedAt?: string | null;
        /**
         * OAuth2 server status
         */
        oAuth2ServerEnabled?: boolean | null;
        /**
         * OAuth2 server authorization URL
         */
        oAuth2ServerAuthorizationUrl?: string | null;
        /**
         * OAuth2 server allowed scopes
         */
        oAuth2ServerScopes?: string[] | null;
        /**
         * OAuth2 server scopes used when an authorization request omits the scope parameter
         */
        oAuth2ServerDefaultScopes?: string[] | null;
        /**
         * Scopes an application may request when installed on a team
         */
        oAuth2ServerInstallationScopes?: string[] | null;
        /**
         * OAuth2 server accepted RFC 9396 authorization_details types
         */
        oAuth2ServerAuthorizationDetailsTypes?: string[] | null;
        /**
         * OAuth2 server access token duration in seconds for confidential clients
         */
        oAuth2ServerAccessTokenDuration?: number | null;
        /**
         * OAuth2 server refresh token duration in seconds for confidential clients
         */
        oAuth2ServerRefreshTokenDuration?: number | null;
        /**
         * OAuth2 server access token duration in seconds for public clients (SPAs, mobile, native)
         */
        oAuth2ServerPublicAccessTokenDuration?: number | null;
        /**
         * OAuth2 server refresh token duration in seconds for public clients (SPAs, mobile, native)
         */
        oAuth2ServerPublicRefreshTokenDuration?: number | null;
        /**
         * OAuth2 server access token duration in seconds for app installation access tokens
         */
        oAuth2ServerInstallationAccessTokenDuration?: number | null;
        /**
         * When enabled, PKCE is required for confidential clients (server-side flows using client_secret). PKCE is always required for public clients regardless of this setting.
         */
        oAuth2ServerConfidentialPkce?: boolean | null;
        /**
         * URL to your application page where users enter the device flow user code. Empty when the Device Authorization Grant is not configured.
         */
        oAuth2ServerVerificationUrl?: string | null;
        /**
         * Number of characters in the device flow user code, excluding the formatting separator.
         */
        oAuth2ServerUserCodeLength?: number | null;
        /**
         * Character set for device flow user codes: `numeric`, `alphabetic`, or `alphanumeric`.
         */
        oAuth2ServerUserCodeFormat?: string | null;
        /**
         * Lifetime in seconds of device flow device codes and user codes.
         */
        oAuth2ServerDeviceCodeDuration?: number | null;
        /**
         * OAuth2 server discovery URL
         */
        oAuth2ServerDiscoveryUrl?: string | null;
    };

    /**
     * ProjectAuthMethod
     */
    export type ProjectAuthMethod = {
        /**
         * Auth method ID.
         */
        $id: ProjectAuthMethodId;
        /**
         * Auth method status.
         */
        enabled: boolean;
    };

    /**
     * ProjectService
     */
    export type ProjectService = {
        /**
         * Service ID.
         */
        $id: ProjectServiceId;
        /**
         * Service status.
         */
        enabled: boolean;
    };

    /**
     * ProjectProtocol
     */
    export type ProjectProtocol = {
        /**
         * Protocol ID.
         */
        $id: ProjectProtocolId;
        /**
         * Protocol status.
         */
        enabled: boolean;
    };

    /**
     * Webhook
     */
    export type Webhook = {
        /**
         * Webhook ID.
         */
        $id: string;
        /**
         * Webhook creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Webhook update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Webhook name.
         */
        name: string;
        /**
         * Optional description for the webhook.
         */
        description: string;
        /**
         * Webhook URL endpoint.
         */
        url: string;
        /**
         * Webhook trigger events.
         */
        events: string[];
        /**
         * Indicates if SSL / TLS certificate verification is enabled.
         */
        tls: boolean;
        /**
         * HTTP basic authentication username.
         */
        authUsername: string;
        /**
         * HTTP basic authentication password. Write-only: always returned empty.
         */
        authPassword: string;
        /**
         * Signature key which can be used to validate incoming webhook payloads. Only returned on creation and secret rotation.
         */
        secret: string;
        /**
         * Indicates if this webhook is enabled.
         */
        enabled: boolean;
        /**
         * Webhook error logs from the most recent failure.
         */
        logs: string;
        /**
         * Number of consecutive failed webhook attempts.
         */
        attempts: number;
    };

    /**
     * Monitor
     */
    export type Monitor = {
        /**
         * Monitor ID.
         */
        $id: string;
        /**
         * Monitor creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Monitor update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Monitor name.
         */
        name: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Rules that must all hold for the monitor to fire, as query strings. A usage monitor has one comparing a metric with a threshold, optionally scoped with `equal('resourceType')` and `equal('resourceId')`. A probe monitor fires when its rules match the check, over these variables: `http` `statusCode`, `latency`, `certificateDays` and `certificateLifetime`; `dns` `answer`, `answers` and `latency`; `tcp` `latency`; `smtp` `code`, `latency`, `certificateDays` and `certificateLifetime`. A failed connection fires whatever the rules.
         */
        rules: string[];
        /**
         * What the monitor checks: `usage` compares a usage metric with a threshold; `http`, `dns`, `tcp` and `smtp` probe a target on their own interval.
         */
        type: MonitorType;
        /**
         * Type of the resource the monitor watches, from its rules: the project, or one database, bucket, function or site.
         */
        resourceType: MonitorResourceType;
        /**
         * ID of the resource the monitor watches, from its rules. The project ID for a project-wide monitor.
         */
        resourceId: string;
        /**
         * Seconds a counter metric is summed over, and a growth metric is measured across. Gauges compare their latest value. Usage is read a short lag behind the evaluation (`_APP_ALERTS_USAGE_LAG`, 120 seconds by default) so events still being written are counted by the next evaluation.
         */
        window: number;
        /**
         * Minimum seconds between two team notifications of this monitor firing. Events fire on every change regardless.
         */
        cooldown: number;
        /**
         * Whether the monitor is evaluated.
         */
        enabled: boolean;
        /**
         * Organization roles whose confirmed members get an email and a console notification when the monitor fires and resolves. Empty when the alert events are the only delivery. Not used while `escalationId` is set.
         */
        notify: string[];
        /**
         * ID of the organization's escalation that notifies the team of this monitor's alerts, step by step until one is acknowledged. When set, `notify` is not used. Empty to notify the `notify` roles once.
         */
        escalationId: string;
        /**
         * How urgent the monitor's alerts are: `info`, `warning`, `error` or `critical`. Critical alerts may be delivered with higher urgency by the notification channels that support it.
         */
        severity: MonitorSeverity;
        /**
         * Whether the monitor is firing, as of its last evaluation.
         */
        status: MonitorStatus;
        /**
         * Metric value at the last evaluation. Null before the first evaluation, and when the last evaluation (`evaluatedAt`) found no usage recorded to read: without data a monitor is not compared, so it keeps its status and open alert.
         */
        value?: number | null;
        /**
         * Last evaluation date in ISO 8601 format.
         */
        evaluatedAt?: string | null;
        /**
         * ID of the alert the monitor is firing for. Empty while it is not firing.
         */
        alertId: string;
        /**
         * Date the monitor last announced an alert, in ISO 8601 format.
         */
        triggeredAt?: string | null;
        /**
         * Probe monitors: seconds between two checks, read back raised to the plan's minimum. 0 for usage monitors, which are evaluated on the server's interval.
         */
        interval: number;
        /**
         * Probe monitors: seconds a check may take before it fails.
         */
        timeout: number;
        /**
         * HTTP monitors: URL requested.
         */
        url: string;
        /**
         * HTTP monitors: method the URL is requested with. Null for other types.
         */
        method?: MonitorMethod | null;
        /**
         * HTTP monitors: headers sent, as an object of header names and values.
         */
        headers?: object;
        /**
         * HTTP monitors: request body sent.
         */
        body: string;
        /**
         * DNS monitors: domain queried.
         */
        domain: string;
        /**
         * DNS monitors: record type queried. Null for other types.
         */
        record?: MonitorRecord | null;
        /**
         * DNS monitors: resolver queried. Empty for the server's DNS resolver.
         */
        resolver: string;
        /**
         * TCP and SMTP monitors: hostname or IP address connected to.
         */
        host: string;
        /**
         * TCP and SMTP monitors: port connected to.
         */
        port: number;
        /**
         * SMTP monitors: how the connection is secured. `auto` picks implicit TLS on port 465, STARTTLS on 587 and none otherwise. Null for other types.
         */
        tlsMode?: MonitorTlsMode | null;
        /**
         * Probe monitors: what the last check found. `ok` passes; anything else opened the monitor's alert. Null before the first check.
         */
        result?: MonitorResult | null;
        /**
         * Probe monitors: milliseconds the last check took.
         */
        latency?: number | null;
        /**
         * Probe monitors: last status code an HTTP target answered with, reply code an SMTP server sent, or response code a DNS resolver returned.
         */
        code?: number | null;
        /**
         * Probe monitors: expiry date of the TLS certificate the last check saw, in ISO 8601 format. Null without TLS.
         */
        certificateExpiresAt?: string | null;
    };

    /**
     * Alert
     */
    export type Alert = {
        /**
         * Alert ID.
         */
        $id: string;
        /**
         * Date the alert started firing, in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Alert update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the monitor that raised the alert.
         */
        monitorId: string;
        /**
         * ID of the project the alert is about. Empty for an alert of the whole organization.
         */
        projectId: string;
        /**
         * Name of the monitor when the alert fired.
         */
        name: string;
        /**
         * Whether the alert is still firing or has resolved.
         */
        status: AlertStatus;
        /**
         * Date the alert resolved, in ISO 8601 format. Empty while it fires.
         */
        resolvedAt?: string | null;
        /**
         * Date a member acknowledged the alert, in ISO 8601 format. Empty while nobody has.
         */
        acknowledgedAt?: string | null;
        /**
         * ID of the user who acknowledged the alert. Empty while nobody has, or when it was acknowledged with an API key.
         */
        acknowledgedBy: string;
        /**
         * Name of the user who acknowledged the alert, when they did.
         */
        acknowledgedByName: string;
        /**
         * ID of the escalation notifying the team of this alert. Empty when the monitor notified its `notify` roles instead.
         */
        escalationId: string;
        /**
         * Index of the escalation's next step to notify, counting from 0. Equal to the number of steps once the last round has gone out.
         */
        escalationStep: number;
        /**
         * How many times the escalation's steps have been repeated for this alert.
         */
        escalationRound: number;
        /**
         * When the next step is notified, in ISO 8601 format. Null when nothing is due: the alert was acknowledged or resolved, or every step has gone out.
         */
        escalatesAt?: string | null;
        /**
         * The monitor's rules when the alert fired, as query strings.
         */
        rules: string[];
        /**
         * The monitor's severity when the alert fired: `info`, `warning`, `error` or `critical`.
         */
        severity: MonitorSeverity;
        /**
         * Metric the alert fired on. Null for a probe monitor's alert.
         */
        metric?: AlertMetric | null;
        /**
         * How the metric was compared with the threshold. Null for a probe monitor's alert.
         */
        comparator?: AlertComparator | null;
        /**
         * Threshold the metric crossed, in the metric's unit.
         */
        threshold: number;
        /**
         * Latest reading while the alert fired: the metric's value for a usage monitor, and for a probe monitor its `latency`.
         */
        value: number;
        /**
         * Reading furthest past the threshold while the alert fired.
         */
        peak: number;
        /**
         * Type of the monitor that raised the alert.
         */
        type: MonitorType;
        /**
         * Type of the resource the alert fired on: the project, or one database, bucket, function or site.
         */
        resourceType: MonitorResourceType;
        /**
         * ID of the resource the alert fired on. The project ID for a project-wide monitor.
         */
        resourceId: string;
        /**
         * How many times the alert was announced as firing: once when it fired, and again after each cooldown while it kept firing.
         */
        notifications: number;
        /**
         * Probe monitors: response time in milliseconds of the latest check recorded on the alert.
         */
        latency?: number | null;
        /**
         * What the failing check of a probe monitor found when the alert opened, such as `connect_refused`. Null for a usage monitor's alert.
         */
        result?: MonitorResult | null;
    };

    /**
     * Escalation Step
     */
    export type EscalationStep = {
        /**
         * Seconds to wait before notifying this step: after the alert fires for the first step, after the previous step for the others.
         */
        delay: number;
        /**
         * Organization roles whose confirmed members this step notifies.
         */
        roles: string[];
        /**
         * IDs of the organization's members this step notifies, whatever their role.
         */
        userIds: string[];
    };

    /**
     * Escalation
     */
    export type Escalation = {
        /**
         * Escalation ID.
         */
        $id: string;
        /**
         * Escalation creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Escalation update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Escalation name.
         */
        name: string;
        /**
         * Who is notified of a firing alert, in order, until a member acknowledges it.
         */
        steps: EscalationStep[];
        /**
         * How many more times the steps run from the first, a monitor's cooldown after the last step, while nobody has acknowledged the alert.
         */
        repeat: number;
    };

    /**
     * Key
     */
    export type Key = {
        /**
         * Key ID.
         */
        $id: string;
        /**
         * Key creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Key update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Key name.
         */
        name: string;
        /**
         * Optional description for the key.
         */
        description: string;
        /**
         * Key expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * Allowed permission scopes.
         */
        scopes: string[];
        /**
         * Secret key.
         */
        secret: string;
        /**
         * Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.
         */
        accessedAt: string;
        /**
         * List of SDK user agents that used this key.
         */
        sdks: string[];
    };

    /**
     * Ephemeral Key
     */
    export type EphemeralKey = {
        /**
         * Key ID.
         */
        $id: string;
        /**
         * Key creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Key update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Key name.
         */
        name: string;
        /**
         * Optional description for the key.
         */
        description: string;
        /**
         * Key expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * Allowed permission scopes.
         */
        scopes: string[];
        /**
         * Secret key.
         */
        secret: string;
        /**
         * Most recent access date in ISO 8601 format. This attribute is only updated again after 24 hours.
         */
        accessedAt: string;
        /**
         * List of SDK user agents that used this key.
         */
        sdks: string[];
    };

    /**
     * Mock Number
     */
    export type MockNumber = {
        /**
         * Mock phone number for testing phone authentication. Useful for testing phone authentication without sending an SMS.
         */
        number: string;
        /**
         * Mock OTP for the number.
         */
        otp: string;
        /**
         * Attribute creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Attribute update date in ISO 8601 format.
         */
        $updatedAt: string;
    };

    /**
     * OAuth2GitHub
     */
    export type OAuth2Github = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * GitHub OAuth2 client ID. For GitHub Apps, use the "App ID" when both an App ID and client ID are available.
         */
        clientId: string;
        /**
         * GitHub OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * GitHub OAuth2 prompt values.
         */
        prompt: OAuth2GithubPrompt[];
    };

    /**
     * OAuth2Discord
     */
    export type OAuth2Discord = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Discord OAuth2 client ID.
         */
        clientId: string;
        /**
         * Discord OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Discord OAuth2 prompt values.
         */
        prompt: OAuth2DiscordPrompt[];
    };

    /**
     * OAuth2Figma
     */
    export type OAuth2Figma = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Figma OAuth2 client ID.
         */
        clientId: string;
        /**
         * Figma OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Dropbox
     */
    export type OAuth2Dropbox = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Dropbox OAuth2 app key.
         */
        appKey: string;
        /**
         * Dropbox OAuth2 app secret.
         */
        appSecret: string;
    };

    /**
     * OAuth2Dailymotion
     */
    export type OAuth2Dailymotion = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Dailymotion OAuth2 API key.
         */
        apiKey: string;
        /**
         * Dailymotion OAuth2 API secret.
         */
        apiSecret: string;
    };

    /**
     * OAuth2Bitbucket
     */
    export type OAuth2Bitbucket = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Bitbucket OAuth2 key.
         */
        key: string;
        /**
         * Bitbucket OAuth2 secret.
         */
        secret: string;
    };

    /**
     * OAuth2Bitly
     */
    export type OAuth2Bitly = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Bitly OAuth2 client ID.
         */
        clientId: string;
        /**
         * Bitly OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Box
     */
    export type OAuth2Box = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Box OAuth2 client ID.
         */
        clientId: string;
        /**
         * Box OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Autodesk
     */
    export type OAuth2Autodesk = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Autodesk OAuth2 client ID.
         */
        clientId: string;
        /**
         * Autodesk OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Google
     */
    export type OAuth2Google = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Google OAuth2 client ID.
         */
        clientId: string;
        /**
         * Google OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Google OAuth2 prompt values.
         */
        prompt: OAuth2GooglePrompt[];
        /**
         * Native Google sign-in is active and can be used to create sessions from an ID token. Independent of enabled, which only controls the browser-based flow.
         */
        nativeEnabled: boolean;
        /**
         * Additional OAuth2 client IDs accepted as ID token audiences for native sign-in, next to the client ID.
         */
        nativeClientIds: string[];
    };

    /**
     * OAuth2Zoom
     */
    export type OAuth2Zoom = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Zoom OAuth2 client ID.
         */
        clientId: string;
        /**
         * Zoom OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Zoho
     */
    export type OAuth2Zoho = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Zoho OAuth2 client ID.
         */
        clientId: string;
        /**
         * Zoho OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Zoho OAuth2 prompt values.
         */
        prompt: OAuth2ZohoPrompt[];
    };

    /**
     * OAuth2Yandex
     */
    export type OAuth2Yandex = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Yandex OAuth2 client ID.
         */
        clientId: string;
        /**
         * Yandex OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2X
     */
    export type OAuth2X = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * X OAuth2 customer key.
         */
        customerKey: string;
        /**
         * X OAuth2 secret key.
         */
        secretKey: string;
    };

    /**
     * OAuth2WordPress
     */
    export type OAuth2WordPress = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * WordPress OAuth2 client ID.
         */
        clientId: string;
        /**
         * WordPress OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Webflow
     */
    export type OAuth2Webflow = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Webflow OAuth2 client ID.
         */
        clientId: string;
        /**
         * Webflow OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Twitch
     */
    export type OAuth2Twitch = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Twitch OAuth2 client ID.
         */
        clientId: string;
        /**
         * Twitch OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Stripe
     */
    export type OAuth2Stripe = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Stripe OAuth2 client ID.
         */
        clientId: string;
        /**
         * Stripe OAuth2 API secret key.
         */
        apiSecretKey: string;
    };

    /**
     * OAuth2Spotify
     */
    export type OAuth2Spotify = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Spotify OAuth2 client ID.
         */
        clientId: string;
        /**
         * Spotify OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Slack
     */
    export type OAuth2Slack = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Slack OAuth2 client ID.
         */
        clientId: string;
        /**
         * Slack OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Podio
     */
    export type OAuth2Podio = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Podio OAuth2 client ID.
         */
        clientId: string;
        /**
         * Podio OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Notion
     */
    export type OAuth2Notion = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Notion OAuth2 client ID.
         */
        oauthClientId: string;
        /**
         * Notion OAuth2 client secret.
         */
        oauthClientSecret: string;
    };

    /**
     * OAuth2Salesforce
     */
    export type OAuth2Salesforce = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Salesforce OAuth2 consumer key.
         */
        customerKey: string;
        /**
         * Salesforce OAuth2 consumer secret.
         */
        customerSecret: string;
        /**
         * Salesforce OAuth2 prompt values.
         */
        prompt: OAuth2SalesforcePrompt[];
    };

    /**
     * OAuth2Yahoo
     */
    export type OAuth2Yahoo = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Yahoo OAuth2 client ID.
         */
        clientId: string;
        /**
         * Yahoo OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Cloudflare
     */
    export type OAuth2Cloudflare = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Cloudflare OAuth2 client ID.
         */
        clientId: string;
        /**
         * Cloudflare OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2HuggingFace
     */
    export type OAuth2HuggingFace = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Hugging Face OAuth2 client ID.
         */
        clientId: string;
        /**
         * Hugging Face OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Instagram
     */
    export type OAuth2Instagram = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Instagram OAuth2 client ID.
         */
        clientId: string;
        /**
         * Instagram OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Patreon
     */
    export type OAuth2Patreon = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Patreon OAuth2 client ID.
         */
        clientId: string;
        /**
         * Patreon OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Strava
     */
    export type OAuth2Strava = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Strava OAuth2 client ID.
         */
        clientId: string;
        /**
         * Strava OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2VK
     */
    export type OAuth2VK = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * VK OAuth2 client ID.
         */
        clientId: string;
        /**
         * VK OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Netlify
     */
    export type OAuth2Netlify = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Netlify OAuth2 client ID.
         */
        clientId: string;
        /**
         * Netlify OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Clerk
     */
    export type OAuth2Clerk = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Clerk OAuth2 client ID.
         */
        clientId: string;
        /**
         * Clerk OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Clerk Frontend API domain.
         */
        endpoint: string;
    };

    /**
     * OAuth2Supabase
     */
    export type OAuth2Supabase = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Supabase OAuth2 client ID.
         */
        clientId: string;
        /**
         * Supabase OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Railway
     */
    export type OAuth2Railway = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Railway OAuth2 client ID.
         */
        clientId: string;
        /**
         * Railway OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Reddit
     */
    export type OAuth2Reddit = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Reddit OAuth2 client ID.
         */
        clientId: string;
        /**
         * Reddit OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Vercel
     */
    export type OAuth2Vercel = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Vercel OAuth2 client ID.
         */
        clientId: string;
        /**
         * Vercel OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Atlassian
     */
    export type OAuth2Atlassian = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Atlassian OAuth2 client ID.
         */
        clientId: string;
        /**
         * Atlassian OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Line
     */
    export type OAuth2Line = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * LINE OAuth2 client ID.
         */
        clientId: string;
        /**
         * LINE OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Linear
     */
    export type OAuth2Linear = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Linear OAuth2 client ID.
         */
        clientId: string;
        /**
         * Linear OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Roblox
     */
    export type OAuth2Roblox = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Roblox OAuth2 client ID.
         */
        clientId: string;
        /**
         * Roblox OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2WorkOS
     */
    export type OAuth2WorkOS = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * WorkOS OAuth2 client ID.
         */
        clientId: string;
        /**
         * WorkOS OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Linkedin
     */
    export type OAuth2Linkedin = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * LinkedIn OAuth2 client ID.
         */
        clientId: string;
        /**
         * LinkedIn OAuth2 primary client secret.
         */
        primaryClientSecret: string;
    };

    /**
     * OAuth2Disqus
     */
    export type OAuth2Disqus = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Disqus OAuth2 public key.
         */
        publicKey: string;
        /**
         * Disqus OAuth2 secret key.
         */
        secretKey: string;
    };

    /**
     * OAuth2Amazon
     */
    export type OAuth2Amazon = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Amazon OAuth2 client ID.
         */
        clientId: string;
        /**
         * Amazon OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Etsy
     */
    export type OAuth2Etsy = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Etsy OAuth2 keystring.
         */
        keyString: string;
        /**
         * Etsy OAuth2 shared secret.
         */
        sharedSecret: string;
    };

    /**
     * OAuth2Facebook
     */
    export type OAuth2Facebook = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Facebook OAuth2 app ID.
         */
        appId: string;
        /**
         * Facebook OAuth2 app secret.
         */
        appSecret: string;
    };

    /**
     * OAuth2Tradeshift
     */
    export type OAuth2Tradeshift = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Tradeshift OAuth2 client ID.
         */
        oauth2ClientId: string;
        /**
         * Tradeshift OAuth2 client secret.
         */
        oauth2ClientSecret: string;
    };

    /**
     * OAuth2Paypal
     */
    export type OAuth2Paypal = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * PayPal OAuth2 client ID.
         */
        clientId: string;
        /**
         * PayPal OAuth2 secret key.
         */
        secretKey: string;
    };

    /**
     * OAuth2Gitlab
     */
    export type OAuth2Gitlab = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * GitLab OAuth2 application ID.
         */
        applicationId: string;
        /**
         * GitLab OAuth2 secret.
         */
        secret: string;
        /**
         * GitLab OAuth2 endpoint URL. Defaults to https://gitlab.com for self-hosted instances.
         */
        endpoint: string;
    };

    /**
     * OAuth2Appwrite
     */
    export type OAuth2Appwrite = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Appwrite OAuth2 client ID.
         */
        clientId: string;
        /**
         * Appwrite OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Authentik
     */
    export type OAuth2Authentik = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Authentik OAuth2 client ID.
         */
        clientId: string;
        /**
         * Authentik OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Authentik OAuth2 endpoint domain.
         */
        endpoint: string;
    };

    /**
     * OAuth2Auth0
     */
    export type OAuth2Auth0 = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Auth0 OAuth2 client ID.
         */
        clientId: string;
        /**
         * Auth0 OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Auth0 OAuth2 prompt values.
         */
        prompt: OAuth2Auth0Prompt[];
        /**
         * Auth0 OAuth2 endpoint domain.
         */
        endpoint: string;
    };

    /**
     * OAuth2FusionAuth
     */
    export type OAuth2FusionAuth = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * FusionAuth OAuth2 client ID.
         */
        clientId: string;
        /**
         * FusionAuth OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * FusionAuth OAuth2 endpoint domain.
         */
        endpoint: string;
    };

    /**
     * OAuth2Keycloak
     */
    export type OAuth2Keycloak = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Keycloak OAuth2 client ID.
         */
        clientId: string;
        /**
         * Keycloak OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Keycloak OAuth2 endpoint domain.
         */
        endpoint: string;
        /**
         * Keycloak OAuth2 realm name.
         */
        realmName: string;
    };

    /**
     * OAuth2Oidc
     */
    export type OAuth2Oidc = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * OpenID Connect OAuth2 client ID.
         */
        clientId: string;
        /**
         * OpenID Connect OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * OpenID Connect prompt values controlling the authentication and consent screens.
         */
        prompt: OAuth2OidcPrompt[];
        /**
         * OpenID Connect well-known configuration URL. When set, authorization, token, and user info endpoints can be discovered automatically.
         */
        wellKnownURL: string;
        /**
         * OpenID Connect authorization endpoint URL.
         */
        authorizationURL: string;
        /**
         * OpenID Connect token endpoint URL.
         */
        tokenURL: string;
        /**
         * OpenID Connect user info endpoint URL.
         */
        userInfoURL: string;
        /**
         * Maximum authentication age in seconds. When set, the user must have authenticated within this many seconds.
         */
        maxAge?: number | null;
    };

    /**
     * OAuth2Okta
     */
    export type OAuth2Okta = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Okta OAuth2 client ID.
         */
        clientId: string;
        /**
         * Okta OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Okta OAuth2 prompt values.
         */
        prompt: OAuth2OktaPrompt[];
        /**
         * Okta OAuth2 domain.
         */
        domain: string;
        /**
         * Okta OAuth2 authorization server ID.
         */
        authorizationServerId: string;
    };

    /**
     * OAuth2Kick
     */
    export type OAuth2Kick = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Kick OAuth2 client ID.
         */
        clientId: string;
        /**
         * Kick OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Vipps
     */
    export type OAuth2Vipps = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Vipps MobilePay OAuth2 client ID.
         */
        clientId: string;
        /**
         * Vipps MobilePay OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Apple
     */
    export type OAuth2Apple = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Apple OAuth2 service ID.
         */
        serviceId: string;
        /**
         * Apple OAuth2 key ID.
         */
        keyId: string;
        /**
         * Apple OAuth2 team ID.
         */
        teamId: string;
        /**
         * Apple OAuth2 .p8 private key file contents. The secret key wrapped by the PEM markers is 200 characters long.
         */
        p8File: string;
        /**
         * Native Sign in with Apple is active and can be used to create sessions from an ID token. Independent of enabled, which only controls the browser-based flow.
         */
        nativeEnabled: boolean;
        /**
         * App bundle IDs accepted as ID token audiences for native Sign in with Apple, next to the Services ID.
         */
        nativeClientIds: string[];
    };

    /**
     * OAuth2Microsoft
     */
    export type OAuth2Microsoft = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Microsoft OAuth2 application ID.
         */
        applicationId: string;
        /**
         * Microsoft OAuth2 application secret.
         */
        applicationSecret: string;
        /**
         * Microsoft OAuth2 prompt values.
         */
        prompt: OAuth2MicrosoftPrompt[];
        /**
         * Microsoft Entra ID tenant identifier. Use 'common', 'organizations', 'consumers' or a specific tenant ID.
         */
        tenant: string;
    };

    /**
     * OAuth2Resend
     */
    export type OAuth2Resend = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Resend OAuth2 client ID.
         */
        clientId: string;
        /**
         * Resend OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Bird
     */
    export type OAuth2Bird = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Bird OAuth2 client ID.
         */
        clientId: string;
        /**
         * Bird OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2TikTok
     */
    export type OAuth2TikTok = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * TikTok OAuth2 client key.
         */
        clientId: string;
        /**
         * TikTok OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2Kakao
     */
    export type OAuth2Kakao = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Kakao OAuth2 REST API key.
         */
        clientId: string;
        /**
         * Kakao OAuth2 client secret.
         */
        clientSecret: string;
        /**
         * Kakao OAuth2 prompt values.
         */
        prompt: OAuth2KakaoPrompt[];
    };

    /**
     * OAuth2Naver
     */
    export type OAuth2Naver = {
        /**
         * OAuth2 provider ID.
         */
        $id: string;
        /**
         * OAuth2 provider is active and can be used to create sessions.
         */
        enabled: boolean;
        /**
         * Naver OAuth2 client ID.
         */
        clientId: string;
        /**
         * Naver OAuth2 client secret.
         */
        clientSecret: string;
    };

    /**
     * OAuth2 Providers List
     */
    export type OAuth2ProviderList = {
        /**
         * Total number of OAuth2 providers in the given project.
         */
        total: number;
        /**
         * List of OAuth2 providers.
         */
        providers: (
            | Models.OAuth2Github
            | Models.OAuth2Discord
            | Models.OAuth2Figma
            | Models.OAuth2Dropbox
            | Models.OAuth2Dailymotion
            | Models.OAuth2Bitbucket
            | Models.OAuth2Bitly
            | Models.OAuth2Box
            | Models.OAuth2Autodesk
            | Models.OAuth2Google
            | Models.OAuth2Zoom
            | Models.OAuth2Zoho
            | Models.OAuth2Yandex
            | Models.OAuth2X
            | Models.OAuth2WordPress
            | Models.OAuth2Webflow
            | Models.OAuth2Twitch
            | Models.OAuth2Stripe
            | Models.OAuth2Spotify
            | Models.OAuth2Slack
            | Models.OAuth2Podio
            | Models.OAuth2Notion
            | Models.OAuth2Salesforce
            | Models.OAuth2Yahoo
            | Models.OAuth2Linkedin
            | Models.OAuth2Disqus
            | Models.OAuth2Amazon
            | Models.OAuth2Etsy
            | Models.OAuth2Facebook
            | Models.OAuth2Tradeshift
            | Models.OAuth2Paypal
            | Models.OAuth2Gitlab
            | Models.OAuth2Appwrite
            | Models.OAuth2Authentik
            | Models.OAuth2Auth0
            | Models.OAuth2FusionAuth
            | Models.OAuth2Keycloak
            | Models.OAuth2Oidc
            | Models.OAuth2Apple
            | Models.OAuth2Okta
            | Models.OAuth2Kick
            | Models.OAuth2Microsoft
            | Models.OAuth2HuggingFace
            | Models.OAuth2Instagram
            | Models.OAuth2Patreon
            | Models.OAuth2Strava
            | Models.OAuth2VK
            | Models.OAuth2Netlify
            | Models.OAuth2Clerk
            | Models.OAuth2Supabase
            | Models.OAuth2Railway
            | Models.OAuth2Reddit
            | Models.OAuth2Vercel
            | Models.OAuth2Atlassian
            | Models.OAuth2Line
            | Models.OAuth2Linear
            | Models.OAuth2Roblox
            | Models.OAuth2WorkOS
            | Models.OAuth2Resend
            | Models.OAuth2Bird
            | Models.OAuth2Cloudflare
            | Models.OAuth2TikTok
            | Models.OAuth2Kakao
            | Models.OAuth2Naver
            | Models.OAuth2Vipps
        )[];
    };

    /**
     * Policy Password Dictionary
     */
    export type PolicyPasswordDictionary = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether password dictionary policy is enabled.
         */
        enabled: boolean;
        /**
         * Custom passwords blocked by case-sensitive equality when enabled.
         */
        denyList: string[];
    };

    /**
     * Policy Password History
     */
    export type PolicyPasswordHistory = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Password history length. A value of 0 means the policy is disabled.
         */
        total: number;
    };

    /**
     * Policy Password Strength
     */
    export type PolicyPasswordStrength = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Minimum password length required for user passwords.
         */
        min: number;
        /**
         * Whether passwords must include at least one uppercase letter.
         */
        uppercase: boolean;
        /**
         * Whether passwords must include at least one lowercase letter.
         */
        lowercase: boolean;
        /**
         * Whether passwords must include at least one number.
         */
        number: boolean;
        /**
         * Whether passwords must include at least one symbol.
         */
        symbols: boolean;
    };

    /**
     * Policy Password Personal Data
     */
    export type PolicyPasswordPersonalData = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether password personal data policy is enabled.
         */
        enabled: boolean;
        /**
         * Custom terms blocked by case-insensitive substring matching when enabled.
         */
        denyList: string[];
    };

    /**
     * Policy Password Pwned
     */
    export type PolicyPasswordPwned = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether passwords are checked against known data breaches and the result recorded on the user.
         */
        enabled: boolean;
        /**
         * Whether a sign-in with a breached password is refused until the password is reset.
         */
        sessions: boolean;
        /**
         * Whether a breached password is rejected when a user signs up or sets a new password.
         */
        users: boolean;
    };

    /**
     * Policy Password Rotation
     */
    export type PolicyPasswordRotation = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether expired passwords require a reset before email/password sign-in.
         */
        enabled: boolean;
        /**
         * Maximum password age in seconds.
         */
        maxAge: number;
    };

    /**
     * Policy Session Alert
     */
    export type PolicySessionAlert = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether session alert policy is enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy Session Duration
     */
    export type PolicySessionDuration = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Session duration in seconds.
         */
        duration: number;
    };

    /**
     * Policy Session Invalidation
     */
    export type PolicySessionInvalidation = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether session invalidation policy is enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy Session Limit
     */
    export type PolicySessionLimit = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Maximum number of sessions allowed per user. A value of 0 means the policy is disabled.
         */
        total: number;
    };

    /**
     * Policy User Limit
     */
    export type PolicyUserLimit = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Maximum number of users allowed in the project. A value of 0 means the policy is disabled.
         */
        total: number;
    };

    /**
     * Policy Membership Privacy
     */
    export type PolicyMembershipPrivacy = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether user ID is visible in memberships.
         */
        userId: boolean;
        /**
         * Whether user email is visible in memberships.
         */
        userEmail: boolean;
        /**
         * Whether user phone is visible in memberships.
         */
        userPhone: boolean;
        /**
         * Whether user name is visible in memberships.
         */
        userName: boolean;
        /**
         * Whether user MFA status is visible in memberships.
         */
        userMFA: boolean;
        /**
         * Whether user last access time is visible in memberships.
         */
        userAccessedAt: boolean;
    };

    /**
     * Policy MFA Factors
     */
    export type PolicyMfaFactors = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether TOTP can be used to complete an MFA challenge.
         */
        totp: boolean;
        /**
         * Whether email can be used to complete an MFA challenge.
         */
        email: boolean;
        /**
         * Whether phone (SMS) can be used to complete an MFA challenge.
         */
        phone: boolean;
        /**
         * Whether the custom factor can be used to complete an MFA challenge.
         */
        custom: boolean;
    };

    /**
     * Policy Passkey
     */
    export type PolicyPasskey = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Relying party ID passkeys are bound to. Empty until configured.
         */
        rpId: string;
        /**
         * Web origins passkeys work on, from the project's platforms on the relying party ID and a localhost web platform. Read-only.
         */
        origins: string[];
    };

    /**
     * Policy Deny Aliased Email
     */
    export type PolicyDenyAliasedEmail = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether the deny aliased email policy is enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy Deny Disposable Email
     */
    export type PolicyDenyDisposableEmail = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether the deny disposable email policy is enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy Deny Free Email
     */
    export type PolicyDenyFreeEmail = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether the deny free email policy is enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy Deny Corporate Email
     */
    export type PolicyDenyCorporateEmail = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether the deny non-corporate email policy is enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy Deny Realtime Guests
     */
    export type PolicyDenyRealtimeGuests = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether guests are stopped from subscribing to realtime channels.
         */
        enabled: boolean;
    };

    /**
     * Policy Account Devices
     */
    export type PolicyAccountDevices = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether account devices are enabled. When disabled, new account devices can no longer be created.
         */
        enabled: boolean;
    };

    /**
     * Platform Web
     */
    export type PlatformWeb = {
        /**
         * Platform ID.
         */
        $id: string;
        /**
         * Platform creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Platform update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Platform name.
         */
        name: string;
        /**
         * Platform type. Possible values are: windows, apple, android, linux, web.
         */
        type: PlatformType;
        /**
         * Web app hostname. Empty string for other platforms.
         */
        hostname: string;
    };

    /**
     * Platform Apple
     */
    export type PlatformApple = {
        /**
         * Platform ID.
         */
        $id: string;
        /**
         * Platform creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Platform update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Platform name.
         */
        name: string;
        /**
         * Platform type. Possible values are: windows, apple, android, linux, web.
         */
        type: PlatformType;
        /**
         * Apple bundle identifier.
         */
        bundleIdentifier: string;
    };

    /**
     * Platform Android
     */
    export type PlatformAndroid = {
        /**
         * Platform ID.
         */
        $id: string;
        /**
         * Platform creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Platform update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Platform name.
         */
        name: string;
        /**
         * Platform type. Possible values are: windows, apple, android, linux, web.
         */
        type: PlatformType;
        /**
         * Android application ID.
         */
        applicationId: string;
        /**
         * SHA-256 fingerprints of the certificates the app is signed with. Passkeys created in the app are accepted when its signature matches one.
         */
        fingerprints: string[];
    };

    /**
     * Platform Windows
     */
    export type PlatformWindows = {
        /**
         * Platform ID.
         */
        $id: string;
        /**
         * Platform creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Platform update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Platform name.
         */
        name: string;
        /**
         * Platform type. Possible values are: windows, apple, android, linux, web.
         */
        type: PlatformType;
        /**
         * Windows package identifier name.
         */
        packageIdentifierName: string;
    };

    /**
     * Platform Linux
     */
    export type PlatformLinux = {
        /**
         * Platform ID.
         */
        $id: string;
        /**
         * Platform creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Platform update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Platform name.
         */
        name: string;
        /**
         * Platform type. Possible values are: windows, apple, android, linux, web.
         */
        type: PlatformType;
        /**
         * Linux package name.
         */
        packageName: string;
    };

    /**
     * Platforms List
     */
    export type PlatformList = {
        /**
         * Total number of platforms in the given project.
         */
        total: number;
        /**
         * List of platforms.
         */
        platforms: (
            | Models.PlatformWeb
            | Models.PlatformApple
            | Models.PlatformAndroid
            | Models.PlatformWindows
            | Models.PlatformLinux
        )[];
    };

    /**
     * Variable
     */
    export type Variable = {
        /**
         * Variable ID.
         */
        $id: string;
        /**
         * Variable creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Variable creation date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Variable key.
         */
        key: string;
        /**
         * Optional description for the variable.
         */
        description: string;
        /**
         * Variable value.
         */
        value: string;
        /**
         * Variable secret flag. Secret variables can only be updated or deleted, but never read.
         */
        secret: boolean;
        /**
         * Service to which the variable belongs. Possible values are "project", "function"
         */
        resourceType: string;
        /**
         * ID of resource to which the variable belongs. If resourceType is "project", it is empty. If resourceType is "function", it is ID of the function.
         */
        resourceId: string;
    };

    /**
     * Country
     */
    export type Country = {
        /**
         * Country name.
         */
        name: string;
        /**
         * Country two-character ISO 3166-1 alpha code.
         */
        code: string;
    };

    /**
     * Continent
     */
    export type Continent = {
        /**
         * Continent name.
         */
        name: string;
        /**
         * Continent two letter code.
         */
        code: string;
    };

    /**
     * Language
     */
    export type Language = {
        /**
         * Language name.
         */
        name: string;
        /**
         * Language two-character ISO 639-1 code, or three-character ISO 639-2 code for languages without one, such as `sgn` for sign languages.
         */
        code: string;
        /**
         * Language native name.
         */
        nativeName: string;
    };

    /**
     * Currency
     */
    export type Currency = {
        /**
         * Currency symbol.
         */
        symbol: string;
        /**
         * Currency name.
         */
        name: string;
        /**
         * Currency native symbol.
         */
        symbolNative: string;
        /**
         * Number of decimal digits.
         */
        decimalDigits: number;
        /**
         * Currency digit rounding.
         */
        rounding: number;
        /**
         * Currency code in [ISO 4217-1](http://en.wikipedia.org/wiki/ISO_4217) three-character format.
         */
        code: string;
        /**
         * Currency plural name
         */
        namePlural: string;
    };

    /**
     * Phone
     */
    export type Phone = {
        /**
         * Phone code.
         */
        code: string;
        /**
         * Country two-character ISO 3166-1 alpha code.
         */
        countryCode: string;
        /**
         * Country name.
         */
        countryName: string;
    };

    /**
     * Metric
     */
    export type Metric = {
        /**
         * The value of this metric at the timestamp.
         */
        value: number;
        /**
         * The date at which this metric was aggregated in ISO 8601 format.
         */
        date: string;
    };

    /**
     * Headers
     */
    export type Headers = {
        /**
         * Header name.
         */
        name: string;
        /**
         * Header value.
         */
        value: string;
    };

    /**
     * Specification
     */
    export type Specification = {
        /**
         * Memory size in MB.
         */
        memory: number;
        /**
         * Number of CPUs.
         */
        cpus: number;
        /**
         * Is size enabled.
         */
        enabled: boolean;
        /**
         * Size slug.
         */
        slug: string;
    };

    /**
     * Rule
     */
    export type ProxyRule = {
        /**
         * Rule ID.
         */
        $id: string;
        /**
         * Rule creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Rule update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Domain name.
         */
        domain: string;
        /**
         * Action definition for the rule. Possible values are "api", "deployment", or "redirect"
         */
        type: string;
        /**
         * Defines how the rule was created. Possible values are "manual" or "deployment"
         */
        trigger: string;
        /**
         * URL to redirect to. Used if type is "redirect"
         */
        redirectUrl: string;
        /**
         * Status code to apply during redirect. Used if type is "redirect"
         */
        redirectStatusCode: number;
        /**
         * ID of deployment. Used if type is "deployment"
         */
        deploymentId: string;
        /**
         * Type of deployment resource: function, site, dedicatedDatabase, or sandbox.
         */
        deploymentResourceType?: ProxyRuleDeploymentResourceType | null;
        /**
         * ID of deployment's resource (site or function ID). Used if type is "deployment"
         */
        deploymentResourceId: string;
        /**
         * Name of Git branch that updates rule. Used if type is "deployment"
         */
        deploymentVcsProviderBranch: string;
        /**
         * Domain verification status. Possible values are "unverified", "verifying", "verified"
         */
        status: ProxyRuleStatus;
        /**
         * Logs from rule verification or certificate generation. Certificate generation logs are prioritized if both are available.
         */
        logs: string;
        /**
         * Certificate auto-renewal date in ISO 8601 format.
         */
        renewAt: string;
        /**
         * Certificate expiry date in ISO 8601 format. Empty when unknown or not checked yet.
         */
        expireAt: string;
        /**
         * Certificate status, as last reported by the certificate provider. Possible values are "pending", "processing", "issued", "renewing", "expiring", "blocked", "failed", or "unknown". "expiring" means the certificate expires soon, or has already expired, and the provider has not renewed it yet, "blocked" means the provider waits on a DNS record from the domain owner, and "failed" means the provider stopped trying or the last issuance or renewal attempt failed. Empty until the certificate is next checked.
         */
        certificateStatus: string;
        /**
         * DNS records the domain was last verified against, with what DNS returned for each. The CAA record, when listed, is required. CNAME, A and AAAA records are alternatives: the domain is verified when any one of them is. A TXT ownership record is listed once another project tried to add the domain: while it is required, the domain verifies only when the TXT record also resolves to this project. Empty until the domain is first checked.
         */
        records?: ProxyRuleRecord[] | null;
        /**
         * Ingress protocol for the rule.
         */
        protocol: ProxyRuleProtocol;
    };

    /**
     * RuleRecord
     */
    export type ProxyRuleRecord = {
        /**
         * Record check ID.
         */
        $id: string;
        /**
         * Record check creation date in ISO 8601 format. The date the record type was first checked for the rule.
         */
        $createdAt: string;
        /**
         * Record check update date in ISO 8601 format. The date DNS was last checked for this record.
         */
        $updatedAt: string;
        /**
         * DNS record type. Possible values are "CNAME", "A", "AAAA", "CAA", or "TXT". A TXT record is the domain's ownership proof: it lives at `_appwrite.<name>` and holds the ID of the project the domain belongs to.
         */
        type: string;
        /**
         * Hostname the record was looked up for. A CAA record that blocks the certificate names the parent it was found on. A TXT record names the domain, and is looked up at `_appwrite.<name>`.
         */
        name: string;
        /**
         * Value the record is expected to have.
         */
        expected: string;
        /**
         * Values DNS returned for the record type when last checked, at most 10. Empty when none were found.
         */
        current: string[];
        /**
         * What each region saw, when the record was checked from several. A record some regions see and others do not yet is still propagating. Empty when it was checked from one region only.
         */
        regions?: ProxyRuleRecordRegion[] | null;
        /**
         * Check status. Possible values are "verified" when the expected value was found, "missing" when no record of the type exists yet, "mismatch" when records exist but none has the expected value, "misplaced" when no record exists but one was found at the domain followed by its zone, as DNS providers do when the full domain is entered as the host, or "failed" when the lookup itself failed.
         */
        status: string;
        /**
         * Why the check did not pass. Empty when verified.
         */
        message: string;
        /**
         * Whether the record must be verified on its own. Records that are not required are alternatives: the domain passes when any one of them is verified.
         */
        required: boolean;
    };

    /**
     * RuleRecordRegion
     */
    export type ProxyRuleRecordRegion = {
        /**
         * Region ID.
         */
        id: string;
        /**
         * Region name.
         */
        name: string;
        /**
         * What the region saw. Possible values are "verified" when it found the expected value, "missing" when it found no record of the type, "mismatch" when it found records without the expected value, or "failed" when its lookup failed.
         */
        status: string;
        /**
         * Values the region found for the record type, at most 10. Empty when it found none.
         */
        current: string[];
    };

    /**
     * EmailTemplate
     */
    export type EmailTemplate = {
        /**
         * Template type
         */
        templateId: string;
        /**
         * Template locale
         */
        locale: string;
        /**
         * Template message
         */
        message: string;
        /**
         * Name of the sender
         */
        senderName: string;
        /**
         * Email of the sender
         */
        senderEmail: string;
        /**
         * Reply to email address
         */
        replyToEmail: string;
        /**
         * Reply to name
         */
        replyToName: string;
        /**
         * Email subject
         */
        subject: string;
    };

    /**
     * MFA Challenge
     */
    export type MfaChallenge = {
        /**
         * Token ID.
         */
        $id: string;
        /**
         * Token creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Token expiration date in ISO 8601 format.
         */
        expire: string;
    };

    /**
     * MFA Challenge Secret
     */
    export type MfaChallengeSecret = {
        /**
         * Token ID.
         */
        $id: string;
        /**
         * Token creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Token expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * Challenge code to be delivered to the end user through a custom channel.
         */
        code: string;
    };

    /**
     * Token Secret
     */
    export type TokenSecret = {
        /**
         * Token ID.
         */
        $id: string;
        /**
         * Token creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Token secret key. Exchange it for a session with the create session endpoint.
         */
        secret: string;
        /**
         * Token expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * Security phrase of a token. Empty if security phrase was not requested when creating a token. It includes randomly generated phrase which is also sent in the external resource such as email.
         */
        phrase: string;
    };

    /**
     * QR Token
     */
    export type QrToken = {
        /**
         * QR token ID.
         */
        $id: string;
        /**
         * QR token creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * QR token secret. Only included when the token is created. Keep it on the device that is signing in: it reads the token status and, once the token is approved, it is exchanged for a session with the create session endpoint.
         */
        secret: string;
        /**
         * URL to show as a QR code. It is the URL the token was created with, with the token ID added as the `tokenId` query parameter.
         */
        url: string;
        /**
         * Security phrase of the token. Empty if a security phrase was not requested when creating the token. Show it on both devices so the user can confirm they match before approving.
         */
        phrase: string;
        /**
         * QR token status. Possible values are: `pending`, `approved`, `rejected`, or `expired`.
         */
        status: string;
        /**
         * QR token expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * IP in use when the token was created: the IP of the device that is signing in.
         */
        ip: string;
        /**
         * Operating system code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/os.json).
         */
        osCode: string;
        /**
         * Operating system name.
         */
        osName: string;
        /**
         * Operating system version.
         */
        osVersion: string;
        /**
         * Client type.
         */
        clientType: string;
        /**
         * Client code name. View list of [available options](https://github.com/appwrite/appwrite/blob/master/docs/lists/clients.json).
         */
        clientCode: string;
        /**
         * Client name.
         */
        clientName: string;
        /**
         * Client version.
         */
        clientVersion: string;
        /**
         * Client engine name.
         */
        clientEngine: string;
        /**
         * Client engine version.
         */
        clientEngineVersion: string;
        /**
         * Device name.
         */
        deviceName: string;
        /**
         * Device brand name.
         */
        deviceBrand: string;
        /**
         * Device model name.
         */
        deviceModel: string;
        /**
         * Country two-character ISO 3166-1 alpha code.
         */
        countryCode: string;
        /**
         * Country name.
         */
        countryName: string;
    };

    /**
     * QR Token Approval
     */
    export type QrTokenApproval = {
        /**
         * QR token ID.
         */
        tokenId: string;
        /**
         * QR token status. Possible values are: `pending`, `approved`, `rejected`, or `expired`.
         */
        status: string;
        /**
         * ID of the user who approved the token. Empty unless the token is approved.
         */
        userId: string;
    };

    /**
     * Passkey
     */
    export type Passkey = {
        /**
         * Passkey ID.
         */
        $id: string;
        /**
         * Passkey creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Passkey update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Passkey name.
         */
        name: string;
        /**
         * Most recent sign-in with this passkey in ISO 8601 format. Empty until the passkey is used to sign in.
         */
        accessedAt: string;
    };

    /**
     * Passkey Challenge
     */
    export type PasskeyChallenge = {
        /**
         * Challenge ID. When signing in, pass it back with the credential to receive a token.
         */
        $id: string;
        /**
         * Challenge creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * ID of the passkey being registered. Empty for sign-in challenges.
         */
        passkeyId: string;
        /**
         * Challenge expiration date in ISO 8601 format.
         */
        expire: string;
        /**
         * WebAuthn options in JSON form. Pass them to `PublicKeyCredential.parseCreationOptionsFromJSON()` when registering, or `PublicKeyCredential.parseRequestOptionsFromJSON()` when signing in.
         */
        publicKey: object;
    };

    /**
     * Passkeys List
     */
    export type PasskeyList = {
        /**
         * Total number of passkeys that matched your query.
         */
        total: number;
        /**
         * List of passkeys.
         */
        passkeys: Passkey[];
    };

    /**
     * MFA Recovery Codes
     */
    export type MfaRecoveryCodes = {
        /**
         * Recovery codes.
         */
        recoveryCodes: string[];
    };

    /**
     * MFAType
     */
    export type MfaType = {
        /**
         * Secret token used for TOTP factor.
         */
        secret: string;
        /**
         * URI for authenticator apps.
         */
        uri: string;
    };

    /**
     * MFAFactors
     */
    export type MfaFactors = {
        /**
         * Can TOTP be used for MFA challenge for this account.
         */
        totp: boolean;
        /**
         * Can phone (SMS) be used for MFA challenge for this account.
         */
        phone: boolean;
        /**
         * Can email be used for MFA challenge for this account.
         */
        email: boolean;
        /**
         * Can recovery code be used for MFA challenge for this account.
         */
        recoveryCode: boolean;
        /**
         * Can custom factor be used for MFA challenge for this account.
         */
        custom: boolean;
    };

    /**
     * Provider
     */
    export type Provider = {
        /**
         * Provider ID.
         */
        $id: string;
        /**
         * Provider creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Provider update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * The name for the provider instance.
         */
        name: string;
        /**
         * The name of the provider service.
         */
        provider: string;
        /**
         * Is provider enabled?
         */
        enabled: boolean;
        /**
         * Type of provider.
         */
        type: string;
        /**
         * Provider credentials. Secret values are write-only and never returned.
         */
        credentials: object;
        /**
         * Provider options.
         */
        options?: object;
    };

    /**
     * Message
     */
    export type Message = {
        /**
         * Message ID.
         */
        $id: string;
        /**
         * Message creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Message update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Message provider type.
         */
        providerType: string;
        /**
         * Topic IDs set as recipients.
         */
        topics: string[];
        /**
         * User IDs set as recipients.
         */
        users: string[];
        /**
         * Target IDs set as recipients.
         */
        targets: string[];
        /**
         * The scheduled time for message.
         */
        scheduledAt?: string | null;
        /**
         * The time when the message was delivered.
         */
        deliveredAt?: string | null;
        /**
         * Delivery errors if any.
         */
        deliveryErrors?: string[] | null;
        /**
         * Number of recipients the message was delivered to.
         */
        deliveredTotal: number;
        /**
         * Data of the message.
         */
        data: object;
        /**
         * Status of delivery.
         */
        status: MessageStatus;
    };

    /**
     * Topic
     */
    export type Topic = {
        /**
         * Topic ID.
         */
        $id: string;
        /**
         * Topic creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Topic update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * The name of the topic.
         */
        name: string;
        /**
         * Optional description for the topic.
         */
        description: string;
        /**
         * Total count of email subscribers subscribed to the topic.
         */
        emailTotal: number;
        /**
         * Total count of SMS subscribers subscribed to the topic.
         */
        smsTotal: number;
        /**
         * Total count of push subscribers subscribed to the topic.
         */
        pushTotal: number;
        /**
         * Subscribe permissions.
         */
        subscribe: string[];
        /**
         * MQTT QoS for delivery on this topic. Null lets the subscriber choose their level.
         */
        qos?: number | null;
        /**
         * Message retention in seconds for offline delivery. Null inherits the lowest expiry of the project's enabled Appwrite providers, or the 7-day ledger window if none sets one.
         */
        expiry?: number | null;
    };

    /**
     * Transaction
     */
    export type Transaction = {
        /**
         * Transaction ID.
         */
        $id: string;
        /**
         * Transaction creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Transaction update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Current status of the transaction. One of: pending, committing, committed, rolled_back, failed.
         */
        status: string;
        /**
         * Number of operations in the transaction.
         */
        operations: number;
        /**
         * Expiration time in ISO 8601 format.
         */
        expiresAt: string;
    };

    /**
     * Subscriber
     */
    export type Subscriber = {
        /**
         * Subscriber ID.
         */
        $id: string;
        /**
         * Subscriber creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Subscriber update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Target ID.
         */
        targetId: string;
        /**
         * Target.
         */
        target: Target;
        /**
         * Topic ID.
         */
        userId: string;
        /**
         * User Name.
         */
        userName: string;
        /**
         * Topic ID.
         */
        topicId: string;
        /**
         * The target provider type. Can be one of the following: `email`, `sms` or `push`.
         */
        providerType: string;
    };

    /**
     * Target
     */
    export type Target = {
        /**
         * Target ID.
         */
        $id: string;
        /**
         * Target creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Target update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Target Name.
         */
        name: string;
        /**
         * User ID.
         */
        userId: string;
        /**
         * Provider ID.
         */
        providerId?: string | null;
        /**
         * The target provider type. Can be one of the following: `email`, `sms` or `push`.
         */
        providerType: string;
        /**
         * The target identifier.
         */
        identifier: string;
        /**
         * Is the target expired.
         */
        expired: boolean;
    };

    /**
     * Migration
     */
    export type Migration = {
        /**
         * Migration ID.
         */
        $id: string;
        /**
         * Migration creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Variable creation date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Migration status ( pending, processing, failed, completed )
         */
        status: string;
        /**
         * Migration stage ( init, processing, source-check, destination-check, migrating, finished )
         */
        stage: string;
        /**
         * A string containing the type of source of the migration.
         */
        source: string;
        /**
         * A string containing the type of destination of the migration.
         */
        destination: string;
        /**
         * Resources to migrate.
         */
        resources: string[];
        /**
         * ID of the resource being migrated.
         */
        resourceId: string;
        /**
         * Internal ID of the resource being migrated.
         */
        resourceInternalId: string;
        /**
         * Type of the resource being migrated.
         */
        resourceType: string;
        /**
         * ID of the parent resource that contains the migrated resource.
         */
        parentResourceId: string;
        /**
         * Internal ID of the parent resource that contains the migrated resource.
         */
        parentResourceInternalId: string;
        /**
         * Type of the parent resource that contains the migrated resource.
         */
        parentResourceType: string;
        /**
         * ID of the destination resource created or overwritten by the migration.
         */
        destinationResourceId: string;
        /**
         * Internal ID of the destination resource created or overwritten by the migration.
         */
        destinationResourceInternalId: string;
        /**
         * Type of the destination resource created or overwritten by the migration.
         */
        destinationResourceType: string;
        /**
         * A group of counters that represent the total progress of the migration.
         */
        statusCounters: object;
        /**
         * An array of objects containing the report data of the resources that were migrated.
         */
        resourceData: Record<string, any>[];
        /**
         * All errors that occurred during the migration process.
         */
        errors: string[];
        /**
         * Migration options used during the migration process.
         */
        options: object;
    };

    /**
     * Insight
     */
    export type Insight = {
        /**
         * Insight ID.
         */
        $id: string;
        /**
         * Insight creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Insight update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Parent report ID. Insights always belong to a report.
         */
        reportId: string;
        /**
         * Insight type. One of databaseIndex (legacy), tablesDBIndex, documentsDBIndex, vectorsDBIndex, databasePerformance, sitePerformance, siteAccessibility, siteSeo, functionPerformance. The index types are engine-specific so each CTA can pair the right service+method (databases.createIndex, tablesDB.createIndex, documentsDB.createIndex, or vectorsDB.createIndex).
         */
        type: string;
        /**
         * Insight severity. One of info, warning, critical.
         */
        severity: string;
        /**
         * Insight status. One of active, dismissed.
         */
        status: string;
        /**
         * Type of the resource the insight is about. Plural noun, e.g. databases, sites, functions.
         */
        resourceType: string;
        /**
         * ID of the resource the insight is about.
         */
        resourceId: string;
        /**
         * Plural noun for the parent resource that contains the insight's resource, e.g. an insight about a column index on a table → resourceType=indexes, parentResourceType=tables. Empty when the resource has no parent.
         */
        parentResourceType: string;
        /**
         * ID of the parent resource. Empty when the resource has no parent.
         */
        parentResourceId: string;
        /**
         * Insight title.
         */
        title: string;
        /**
         * Short markdown summary describing the insight.
         */
        summary: string;
        /**
         * List of call-to-action buttons attached to this insight.
         */
        ctas: InsightCTA[];
        /**
         * Time the insight was analyzed in ISO 8601 format.
         */
        analyzedAt?: string | null;
        /**
         * Time the insight was dismissed in ISO 8601 format. Empty when not dismissed.
         */
        dismissedAt?: string | null;
        /**
         * User ID that dismissed the insight. Empty when not dismissed.
         */
        dismissedBy?: string | null;
    };

    /**
     * InsightCTA
     */
    export type InsightCTA = {
        /**
         * Human-readable label for the CTA, used in UI.
         */
        label: string;
        /**
         * Public API service (SDK namespace) the client should invoke. Must match the engine that owns the resource — for index suggestions: databases (legacy), tablesDB, documentsDB, or vectorsDB.
         */
        service: string;
        /**
         * Public API method on the chosen service the client should invoke when this CTA is triggered.
         */
        method: string;
        /**
         * Parameter map the client should pass to the service method when this CTA is triggered. Keys match the target API's parameter names (e.g. databaseId/tableId/columns for tablesDB, databaseId/collectionId/attributes for the legacy Databases API).
         */
        params: object;
    };

    /**
     * Report
     */
    export type Report = {
        /**
         * Report ID.
         */
        $id: string;
        /**
         * Report creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Report update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the third-party app that submitted the report.
         */
        appId: string;
        /**
         * Analyzer that produced this report. e.g. lighthouse, audit, databaseAnalyzer.
         */
        type: string;
        /**
         * Short, human-readable title for the report.
         */
        title: string;
        /**
         * Markdown summary describing the report.
         */
        summary: string;
        /**
         * Plural noun describing what the report analyzes, e.g. databases, sites, urls.
         */
        targetType: string;
        /**
         * Free-form target identifier (URL for lighthouse, resource ID for db).
         */
        target: string;
        /**
         * Categories covered by the report, e.g. performance, accessibility.
         */
        categories: string[];
        /**
         * Insights nested under this report.
         */
        insights: Insight[];
        /**
         * Time the report was analyzed in ISO 8601 format.
         */
        analyzedAt?: string | null;
    };

    /**
     * Video
     */
    export type Video = {
        /**
         * Video ID.
         */
        $id: string;
        /**
         * Video creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Video update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Video permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
         */
        $permissions: string[];
        /**
         * Storage bucket ID holding the source file.
         */
        bucketId: string;
        /**
         * Source file ID.
         */
        fileId: string;
        /**
         * Video name.
         */
        name: string;
        /**
         * Source file size in bytes.
         */
        size: number;
        /**
         * Container format.
         */
        format: string;
        /**
         * Video duration in milliseconds.
         */
        duration: number;
        /**
         * Video width in pixels.
         */
        width: number;
        /**
         * Video height in pixels.
         */
        height: number;
        /**
         * Video aspect ratio.
         */
        aspectRatio: string;
        /**
         * Video codec.
         */
        videoCodec: string;
        /**
         * Video format.
         */
        videoFormat: string;
        /**
         * Video format profile.
         */
        videoFormatProfile: string;
        /**
         * Video bitrate in bits per second.
         */
        videoBitRate: number;
        /**
         * Video frame rate in frames per second.
         */
        videoFrameRate: number;
        /**
         * Video frame rate mode.
         */
        videoFrameRateMode: string;
        /**
         * Audio codec.
         */
        audioCodec: string;
        /**
         * Audio format.
         */
        audioFormat: string;
        /**
         * Audio bitrate in bits per second.
         */
        audioBitRate: number;
        /**
         * Audio sample rate in hertz.
         */
        audioSampleRate: number;
        /**
         * Thumbnail timeline job status: one of `pending`, `started`, `ready`, `skipped` (source has no video track) or `error`.
         */
        timelineStatus: VideoTimelineStatus;
        /**
         * Why the timeline job failed. Empty unless `timelineStatus` is `error`.
         */
        timelineError: string;
        /**
         * Ready renditions of the video, lowest resolution first.
         */
        renditions: VideoRendition[];
    };

    /**
     * Video codec
     */
    export type VideoCodec = {
        /**
         * Codec ID.
         */
        $id: string;
        /**
         * Codec display name.
         */
        name: string;
        /**
         * Streaming output formats this codec may be packaged into.
         */
        outputs: VideoOutput[];
    };

    /**
     * Video profile
     */
    export type VideoProfile = {
        /**
         * Video profile ID.
         */
        $id: string;
        /**
         * Video profile creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Video profile update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Video profile name.
         */
        name: string;
        /**
         * Video encode codec: one of `h264`, `hevc`, or `vp9`.
         */
        codec: VideoCodecId;
        /**
         * Target video bitrate in bits per second.
         */
        videoBitRate: number;
        /**
         * Target audio bitrate in bits per second.
         */
        audioBitRate: number;
        /**
         * Target video width in pixels.
         */
        width: number;
        /**
         * Target video height in pixels.
         */
        height: number;
    };

    /**
     * Video rendition
     */
    export type VideoRendition = {
        /**
         * Rendition ID.
         */
        $id: string;
        /**
         * Rendition creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Rendition update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Video ID.
         */
        videoId: string;
        /**
         * Video profile ID this rendition was encoded against.
         */
        profileId: string;
        /**
         * Rendition name, derived from its dimensions and bitrate.
         */
        name: string;
        /**
         * Transcoding start time in ISO 8601 format.
         */
        startedAt: string;
        /**
         * Transcoding end time in ISO 8601 format.
         */
        endedAt: string;
        /**
         * Rendition width in pixels.
         */
        width: number;
        /**
         * Rendition height in pixels.
         */
        height: number;
        /**
         * Video bitrate in bits per second.
         */
        videoBitRate: number;
        /**
         * Audio bitrate in bits per second.
         */
        audioBitRate: number;
        /**
         * Longest segment duration in seconds.
         */
        targetDuration: number;
        /**
         * Transcoding status: one of `pending`, `started`, `ended`, `ready`, `error` or `aborted`.
         */
        status: VideoRenditionStatus;
        /**
         * Why the rendition failed or was aborted. Empty unless `status` is `error` or `aborted`.
         */
        error: string;
        /**
         * Transcoding progress as a percentage, from 0 to 100.
         */
        progress: number;
        /**
         * Streaming output format: `hls`, `dash`, or `cmaf`.
         */
        output: VideoOutput;
        /**
         * Video encode codec snapshotted from the profile at create time: one of `h264`, `hevc`, or `vp9`.
         */
        codec: VideoCodecId;
        /**
         * Stored rendition size in bytes.
         */
        size: number;
    };

    /**
     * Video caption
     */
    export type VideoCaption = {
        /**
         * Caption ID.
         */
        $id: string;
        /**
         * Caption creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Caption update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Video ID.
         */
        videoId: string;
        /**
         * Storage bucket ID holding the caption file.
         */
        bucketId: string;
        /**
         * Caption file ID.
         */
        fileId: string;
        /**
         * Caption display name.
         */
        name: string;
        /**
         * Caption ISO 639-2 language code.
         */
        language: string;
        /**
         * Is this the default caption track?
         */
        default: boolean;
        /**
         * Was this track auto-extracted from the source container? Extracted tracks have no backing file; extraction runs once per video, so a deleted extracted track is not re-created.
         */
        embedded: boolean;
        /**
         * Longest segment duration in seconds.
         */
        targetDuration: number;
        /**
         * Packaging status: one of `pending`, `started`, `ready`, `error` or `aborted`.
         */
        status: VideoCaptionStatus;
        /**
         * Why the caption failed or was aborted. Empty unless `status` is `error` or `aborted`.
         */
        error: string;
        /**
         * Stored caption size in bytes.
         */
        size: number;
    };

    /**
     * ActivityEvent
     */
    export type ActivityEvent = {
        /**
         * Event ID.
         */
        $id: string;
        /**
         * Actor type.
         */
        actorType: string;
        /**
         * Actor ID.
         */
        actorId: string;
        /**
         * Actor Email.
         */
        actorEmail: string;
        /**
         * Actor Name.
         */
        actorName: string;
        /**
         * Resource parent.
         */
        resourceParent: string;
        /**
         * Resource type.
         */
        resourceType: string;
        /**
         * Resource ID.
         */
        resourceId: string;
        /**
         * Resource.
         */
        resource: string;
        /**
         * Event name.
         */
        event: string;
        /**
         * User agent.
         */
        userAgent: string;
        /**
         * IP address.
         */
        ip: string;
        /**
         * API mode when event triggered.
         */
        mode: string;
        /**
         * Location.
         */
        country: string;
        /**
         * Continent code.
         */
        continentCode: string;
        /**
         * City name.
         */
        city: string;
        /**
         * Region/state chain.
         */
        subdivisions: string;
        /**
         * Internet service provider.
         */
        isp: string;
        /**
         * Autonomous System Number (ASN).
         */
        autonomousSystemNumber: string;
        /**
         * Organization that owns the ASN.
         */
        autonomousSystemOrganization: string;
        /**
         * Connection type (e.g. cable, cellular, corporate).
         */
        connectionType: string;
        /**
         * User type (e.g. residential, business, hosting).
         */
        connectionUsageType: string;
        /**
         * Registered organization of the IP.
         */
        connectionOrganization: string;
        /**
         * Log creation date in ISO 8601 format.
         */
        time: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Hostname.
         */
        hostname: string;
        /**
         * Name of the SDK that triggered the event.
         */
        sdk: string;
        /**
         * Version of the SDK that triggered the event.
         */
        sdkVersion: string;
        /**
         * Why the actor made the request, as sent in the `X-Appwrite-Reason` header. Empty when no reason was given.
         */
        reason: string;
    };

    /**
     * RuntimeLog
     */
    export type RuntimeLog = {
        /**
         * Log ID.
         */
        $id: string;
        /**
         * Resource type: functions, sites or databases.
         */
        resourceType: string;
        /**
         * Resource ID.
         */
        resourceId: string;
        /**
         * Resource internal ID.
         */
        resourceInternalId: string;
        /**
         * Deployment ID. Empty for databases, which have no deployments.
         */
        deploymentId: string;
        /**
         * Region the runtime ran in when it wrote the log.
         */
        region: string;
        /**
         * Log timestamp.
         */
        timestamp: string;
        /**
         * Log stream.
         */
        stream: string;
        /**
         * Log message.
         */
        message: string;
    };

    /**
     * AdditionalResource
     */
    export type AdditionalResource = {
        /**
         * Resource name
         */
        name: string;
        /**
         * Resource unit
         */
        unit: string;
        /**
         * Price currency
         */
        currency: string;
        /**
         * Price
         */
        price: number;
        /**
         * Resource value
         */
        value: number;
        /**
         * Number of base units in one billed unit, such as bytes in a GB. Set only for resources measured in a smaller unit than they are billed in.
         */
        multiplier?: number | null;
        /**
         * Description on invoice
         */
        invoiceDesc: string;
    };

    /**
     * AnalyticsAnnotation
     */
    export type AnalyticsAnnotation = {
        /**
         * Annotation ID.
         */
        $id: string;
        /**
         * Annotation creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Annotation update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the analytics property the annotation belongs to.
         */
        propertyId: string;
        /**
         * Point in time the annotation marks, in ISO 8601 format.
         */
        date: string;
        /**
         * Annotation text.
         */
        content: string;
        /**
         * ID of the user who created the annotation. Empty when it was created with an API key.
         */
        userId: string;
    };

    /**
     * AnalyticsGoal
     */
    export type AnalyticsGoal = {
        /**
         * Goal ID.
         */
        $id: string;
        /**
         * Goal creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Goal update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the analytics property the goal belongs to.
         */
        propertyId: string;
        /**
         * Goal name.
         */
        name: string;
        /**
         * Goal type: `event` or `page`.
         */
        type: AnalyticsGoalType;
        /**
         * Custom event name an `event` goal completes on. Empty for a `page` goal.
         */
        eventName: string;
        /**
         * Path a `page` goal completes on. Empty for an `event` goal.
         */
        pagePath: string;
        /**
         * Custom prop filters the completing event must also match.
         */
        queries: string[];
    };

    /**
     * AnalyticsMetric
     */
    export type AnalyticsMetric = {
        /**
         * Dimension value this row covers. Null when no dimension was requested, empty when the dimension could not be derived for those events.
         */
        value?: string | null;
        /**
         * Start of the time bucket this row covers, in ISO 8601. Null when no interval was requested.
         */
        date?: string | null;
        /**
         * Unique visitors in the requested range.
         */
        visitors: number;
        /**
         * Unique sessions in the requested range.
         */
        sessions: number;
        /**
         * Total page and screen view events (events named "pageview" or "screen_view") in the requested range. The flat aggregate and the time series compute it; null on breakdown rows.
         */
        pageviews?: number | null;
        /**
         * Total events in the requested range.
         */
        events: number;
        /**
         * Unique identified users in the requested range. Anonymous events are not counted. Null on entry and exit page breakdown rows.
         */
        users?: number | null;
        /**
         * Time of the earliest event with this row's value in the requested range, in ISO 8601. Set on breakdown rows read from events; null otherwise, including the entry and exit page breakdowns. With `dimensions[]=props` and `propKey=appVersion`, this is when each app version was first seen.
         */
        firstSeen?: string | null;
        /**
         * Time of the latest event with this row's value in the requested range, in ISO 8601. Null wherever `firstSeen` is.
         */
        lastSeen?: string | null;
        /**
         * Total sessions with activity in the requested range. Only the flat aggregate computes it; null on breakdown and time-series rows.
         */
        visits?: number | null;
        /**
         * Share of bounced visits, as a percentage; a visit is a bounce unless it records two or more page or screen views, at least one interaction, or ten seconds or more of activity. An interaction is any event that is neither a view nor automatic measurement such as "app_foregrounded", "engagement_time" or "scroll_depth". Only the flat aggregate computes it; null on breakdown and time-series rows.
         */
        bounceRate?: number | null;
        /**
         * Average session length in seconds, measured first event to last event. Single-event sessions count as 0. Only the flat aggregate computes it; null on breakdown and time-series rows.
         */
        visitDuration?: number | null;
        /**
         * Average pageviews per session (pageviews divided by visits). Only the flat aggregate computes it; null on breakdown and time-series rows.
         */
        viewsPerVisit?: number | null;
        /**
         * Average scroll depth across events, as a percentage. Only the flat aggregate computes it; null on breakdown and time-series rows.
         */
        scrollDepth?: number | null;
        /**
         * Average engaged time per session in seconds, counting only foreground time. Sessions that reported no engagement are excluded. Only the flat aggregate computes it; null on breakdown and time-series rows.
         */
        engagementTime?: number | null;
        /**
         * Goal ID on a `goal` breakdown row, whose `value` is the goal name; null otherwise.
         */
        goalId?: string | null;
        /**
         * Unique visitors who completed the goal passed as `goalId`. Null when no goal was passed.
         */
        conversions?: number | null;
        /**
         * Times the goal passed as `goalId` was completed. Null when no goal was passed.
         */
        conversionEvents?: number | null;
        /**
         * Converting visitors as a percentage of the row's visitors. Null when no goal was passed.
         */
        conversionRate?: number | null;
    };

    /**
     * AnalyticsMetricList
     */
    export type AnalyticsMetricList = {
        /**
         * Total number of metric rows returned.
         */
        total: number;
        /**
         * Metric rows: one per time bucket, one per dimension value, or a single row for the flat aggregate.
         */
        metrics: AnalyticsMetric[];
        /**
         * Start of the window read, in ISO 8601. Later than requested when the range reached past the plan's data retention.
         */
        startAt: string;
        /**
         * End of the window read, in ISO 8601.
         */
        endAt: string;
    };

    /**
     * AnalyticsProperty
     */
    export type AnalyticsProperty = {
        /**
         * Analytics property ID.
         */
        $id: string;
        /**
         * Property creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Property update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Human-readable name of the tracked website or application.
         */
        name: string;
        /**
         * Primary domain being tracked (e.g. example.com). May be empty for mobile and agent properties.
         */
        domain: string;
        /**
         * Whether tracking is currently active.
         */
        enabled: boolean;
        /**
         * List of origins allowed to send tracking events. Use ["*"] to allow all. Managed by Appwrite for a property linked to a site, following the site's production domains.
         */
        allowedOrigins: string[];
        /**
         * Kind of product this property tracks. Decides which dashboard panels apply.
         */
        type: AnalyticsPropertyType;
        /**
         * Whether events sent from a signed-in client session record that user's ID.
         */
        identifyUsers: boolean;
        /**
         * Most recent event date in ISO 8601 format. This attribute is only updated again after 24 hours.
         */
        accessedAt: string;
        /**
         * First event date in ISO 8601 format. Empty until the property receives its first event.
         */
        firstAccessedAt: string;
    };

    /**
     * Archive
     */
    export type BackupArchive = {
        /**
         * Archive ID.
         */
        $id: string;
        /**
         * Archive creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Archive update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Archive policy ID.
         */
        policyId: string;
        /**
         * Archive size in bytes. Null until the size is known.
         */
        size?: number | null;
        /**
         * The status of the archive creation. Possible values: pending, processing, uploading, completed, failed, skipped.
         */
        status: string;
        /**
         * The backup start time. Null until the backup starts.
         */
        startedAt?: string | null;
        /**
         * Migration ID.
         */
        migrationId: string;
        /**
         * The services that are backed up by this archive.
         */
        services: string[];
        /**
         * The resources that are backed up by this archive.
         */
        resources: string[];
        /**
         * The resource ID to backup. Set only if this archive should backup a single resource.
         */
        resourceId?: string | null;
        /**
         * The resource type to backup. Set only if this archive should backup a single resource.
         */
        resourceType?: string | null;
    };

    /**
     * Backup
     */
    export type DedicatedDatabaseBackup = {
        /**
         * Backup ID.
         */
        $id: string;
        /**
         * Backup creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Database ID this backup belongs to.
         */
        databaseId: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Backup policy ID when the backup was created by a schedule.
         */
        policyId: string;
        /**
         * Backup trigger. Possible values: manual, schedule.
         */
        trigger: string;
        /**
         * Backup type. Possible values: full (complete database snapshot), incremental (changes since last backup), wal (write-ahead log continuous archival).
         */
        type: string;
        /**
         * Backup type that was requested. Differs from `type` when the backend could not run the requested type and took a different one instead, in which case `fallbackReason` explains why. Empty for backups taken before the requested type was recorded.
         */
        requestedType: string;
        /**
         * Why the backend ran a different backup type than the one requested. Empty when the backup ran as requested.
         */
        fallbackReason: string;
        /**
         * Backup status. Possible values: pending (queued for processing), running (currently in progress), completed (successfully finished), failed (encountered an error), verified (integrity check passed).
         */
        status: string;
        /**
         * Backup size in bytes.
         */
        sizeBytes: number;
        /**
         * Backup start time in ISO 8601 format.
         */
        startedAt?: string | null;
        /**
         * Backup completion time in ISO 8601 format.
         */
        completedAt?: string | null;
        /**
         * Backup verification time in ISO 8601 format.
         */
        verifiedAt?: string | null;
        /**
         * Backup expiration time in ISO 8601 format.
         */
        expiresAt?: string | null;
        /**
         * Transaction-log position the backup anchors at, in the engine's own notation: PostgreSQL `{walSegment}|{lsn}`, MySQL and MariaDB `{binlogFile}|{offset}`, MongoDB `{seconds}|{increment}`. Empty when the backup recorded no position, which is the case for backup types that carry none.
         */
        logPosition?: string | null;
        /**
         * Error message if backup failed.
         */
        error: string;
    };

    /**
     * BackupList
     */
    export type DedicatedDatabaseBackupList = {
        /**
         * Total number of backups.
         */
        total: number;
        /**
         * List of backups.
         */
        backups: DedicatedDatabaseBackup[];
    };

    /**
     * BackupStorageConfig
     */
    export type DedicatedDatabaseBackupStorage = {
        /**
         * Storage provider. Possible values: s3 (Amazon S3 or S3-compatible), gcs (Google Cloud Storage), azure (Azure Blob Storage).
         */
        provider: string;
        /**
         * Storage bucket or container name.
         */
        bucket: string;
        /**
         * Storage region.
         */
        region: string;
        /**
         * Object key prefix for backups.
         */
        prefix: string;
        /**
         * Custom endpoint for S3-compatible storage.
         */
        endpoint: string;
    };

    /**
     * Address
     */
    export type BillingAddress = {
        /**
         * Region ID
         */
        $id: string;
        /**
         * User ID
         */
        userId: string;
        /**
         * Street address
         */
        streetAddress: string;
        /**
         * Address line 2
         */
        addressLine2?: string | null;
        /**
         * Address country
         */
        country: string;
        /**
         * city
         */
        city: string;
        /**
         * state
         */
        state?: string | null;
        /**
         * postal code
         */
        postalCode?: string | null;
    };

    /**
     * Limits
     */
    export type BillingLimits = {
        /**
         * Bandwidth limit
         */
        bandwidth?: number | null;
        /**
         * Storage limit
         */
        storage?: number | null;
        /**
         * Users limit
         */
        users?: number | null;
        /**
         * Executions limit
         */
        executions?: number | null;
        /**
         * GBHours limit
         */
        GBHours?: number | null;
        /**
         * Image transformations limit
         */
        imageTransformations?: number | null;
        /**
         * Code review credits limit
         */
        reviewCredits?: number | null;
        /**
         * Auth phone limit
         */
        authPhone?: number | null;
        /**
         * Budget limit percentage
         */
        budgetLimit?: number | null;
    };

    /**
     * billingPlan
     */
    export type BillingPlan = {
        /**
         * Plan ID.
         */
        $id: string;
        /**
         * Plan name
         */
        name: string;
        /**
         * Plan description
         */
        desc: string;
        /**
         * Plan order
         */
        order: number;
        /**
         * Price
         */
        price: number;
        /**
         * Trial days
         */
        trial: number;
        /**
         * Bandwidth
         */
        bandwidth: number;
        /**
         * Storage
         */
        storage: number;
        /**
         * Image Transformations
         */
        imageTransformations: number;
        /**
         * Screenshots generated
         */
        screenshotsGenerated: number;
        /**
         * Code review credits included per month
         */
        reviewCredits: number;
        /**
         * Members
         */
        members?: number | null;
        /**
         * Webhooks
         */
        webhooks: number;
        /**
         * Maximum WAF rules per project
         */
        wafRules: number;
        /**
         * Maximum environments per project. 0 when the plan does not offer environments.
         */
        environments: number;
        /**
         * Projects
         */
        projects: number;
        /**
         * Platforms
         */
        platforms: number;
        /**
         * Users
         */
        users: number;
        /**
         * Teams
         */
        teams: number;
        /**
         * Databases
         */
        databases: number;
        /**
         * Database reads per month
         */
        databasesReads: number;
        /**
         * Database writes per month
         */
        databasesWrites: number;
        /**
         * Database batch size limit
         */
        databasesBatchSize: number;
        /**
         * Buckets
         */
        buckets: number;
        /**
         * File size
         */
        fileSize: number;
        /**
         * Functions
         */
        functions: number;
        /**
         * Sites
         */
        sites: number;
        /**
         * Function executions
         */
        executions: number;
        /**
         * Rolling max executions retained per function/site
         */
        executionsRetentionCount: number;
        /**
         * Days non-active deployments are kept when a function or site sets no retention.
         */
        deploymentRetention?: number | null;
        /**
         * Maximum deployment retention in days a function or site can set. 0 means unlimited.
         */
        deploymentRetentionMax?: number | null;
        /**
         * Non-active deployments kept per function or site. 0 means unlimited.
         */
        deploymentsRetentionCount?: number | null;
        /**
         * GB hours for functions
         */
        GBHours: number;
        /**
         * Realtime connections
         */
        realtime: number;
        /**
         * Realtime messages
         */
        realtimeMessages: number;
        /**
         * Messages per month
         */
        messages: number;
        /**
         * Topics for messaging
         */
        topics: number;
        /**
         * SMS authentications per month
         */
        authPhone: number;
        /**
         * Custom domains
         */
        domains: number;
        /**
         * Analytics properties per project. 0 means unlimited.
         */
        analyticsProperties: number;
        /**
         * Activity log days
         */
        activityLogs?: number | null;
        /**
         * Usage history days
         */
        usageLogs: number;
        /**
         * Usage log time intervals allowed for this plan (e.g. 15m, 1h, 1d).
         */
        usageLogsIntervals?: string[] | null;
        /**
         * Metrics this plan only records as a total. They cannot be broken down by dimension or filtered, because the stored events cover a fraction of the real traffic.
         */
        usageAggregateOnlyMetrics?: string[] | null;
        /**
         * Number of days of console inactivity before a project is paused. 0 means pausing is disabled.
         */
        projectInactivityDays: number;
        /**
         * Alert threshold percentage
         */
        alertLimit: number;
        /**
         * Maximum usage monitors per project. 0 means unlimited.
         */
        monitors: number;
        /**
         * Maximum synthetic checks (HTTP, DNS, TCP and SMTP monitors) per organization. 0 means unlimited; checks past the included ones are billed through the probes addon.
         */
        probes: number;
        /**
         * Does the plan allow synthetic checks (HTTP, DNS, TCP and SMTP monitors) or only usage and budget monitors.
         */
        monitorsAllowProbes: boolean;
        /**
         * Seconds between usage monitor evaluations.
         */
        alertInterval: number;
        /**
         * Shortest seconds between two checks of a synthetic check. 0 means the plan sets no minimum.
         */
        probeInterval: number;
        /**
         * Maximum escalations per organization. 0 means unlimited.
         */
        escalations: number;
        /**
         * Maximum steps per escalation. 0 means unlimited.
         */
        escalationSteps: number;
        /**
         * Most times an escalation's steps run again. Null when the plan does not cap repeats.
         */
        escalationRepeat?: number | null;
        /**
         * Days resolved alerts are kept. 0 means they are kept indefinitely.
         */
        alertRetention: number;
        /**
         * Additional resources. Null when the plan does not support usage billing.
         */
        usage?: UsageBillingPlan | null;
        /**
         * Addons
         */
        addons: BillingPlanAddon;
        /**
         * Budget cap enabled or disabled.
         */
        budgetCapEnabled: boolean;
        /**
         * Custom SMTP
         */
        customSmtp: boolean;
        /**
         * Appwrite branding in email
         */
        emailBranding: boolean;
        /**
         * Does plan require payment method
         */
        requiresPaymentMethod: boolean;
        /**
         * Does plan require billing address
         */
        requiresBillingAddress: boolean;
        /**
         * ISO country codes eligible for this regional plan. Empty means no restriction.
         */
        eligibleCountries?: string[] | null;
        /**
         * Is the billing plan available
         */
        isAvailable: boolean;
        /**
         * Can user change the plan themselves
         */
        selfService: boolean;
        /**
         * Does plan enable premium support
         */
        premiumSupport: boolean;
        /**
         * Does plan support budget cap
         */
        budgeting: boolean;
        /**
         * Does plan support mock numbers
         */
        supportsMockNumbers: boolean;
        /**
         * Does plan support organization roles
         */
        supportsOrganizationRoles: boolean;
        /**
         * Does plan support credit
         */
        supportsCredits: boolean;
        /**
         * Does plan support dedicated databases.
         */
        supportsDedicatedDatabases: boolean;
        /**
         * Does plan support the AI service.
         */
        supportsAI: boolean;
        /**
         * Does plan support blocking disposable email addresses.
         */
        supportsDisposableEmailValidation: boolean;
        /**
         * Does plan support requiring canonical email addresses.
         */
        supportsCanonicalEmailValidation: boolean;
        /**
         * Does plan support blocking free email addresses.
         */
        supportsFreeEmailValidation: boolean;
        /**
         * Does plan support restricting sign-ups to corporate email addresses only.
         */
        supportsCorporateEmailValidation: boolean;
        /**
         * Does plan support project-specific member roles.
         */
        supportsProjectSpecificRoles: boolean;
        /**
         * Does plan support backup policies.
         */
        backupsEnabled?: boolean | null;
        /**
         * Whether usage addons are calculated per project.
         */
        usagePerProject: boolean;
        /**
         * Supported addons for this plan
         */
        supportedAddons: BillingPlanSupportedAddons;
        /**
         * How many policies does plan support
         */
        backupPolicies?: number | null;
        /**
         * Maximum function and site deployment size in MB
         */
        deploymentSize: number;
        /**
         * Maximum function and site deployment size in MB
         */
        buildSize: number;
        /**
         * Shortest function schedule interval allowed, in minutes. 0 allows every interval.
         */
        functionsIntervalMinimum: number;
        /**
         * Does the plan allow cron function schedules or only intervals.
         */
        functionsAllowCron: boolean;
        /**
         * Does the plan support encrypted string attributes or not.
         */
        databasesAllowEncrypt: boolean;
        /**
         * Plan specific limits
         */
        limits?: BillingPlanLimits | null;
        /**
         * Group of this billing plan for variants
         */
        group: BillingPlanGroup;
        /**
         * Details of the program this plan is a part of.
         */
        program?: Program | null;
        /**
         * Included monthly dedicated-database compute credit in USD. Resets each billing cycle with no roll-over.
         */
        databaseComputeCredit: number;
        /**
         * Dedicated database limits available to this plan.
         */
        dedicatedDatabases?: BillingPlanDedicatedDatabaseLimits | null;
    };

    /**
     * Addon
     */
    export type BillingPlanAddon = {
        /**
         * Addon seats
         */
        seats?: BillingPlanAddonDetails | null;
        /**
         * Addon projects
         */
        projects?: BillingPlanAddonDetails | null;
        /**
         * Addon synthetic checks
         */
        probes?: BillingPlanAddonDetails | null;
        /**
         * Addon on-call responders
         */
        responders?: BillingPlanAddonDetails | null;
    };

    /**
     * Details
     */
    export type BillingPlanAddonDetails = {
        /**
         * Is the addon supported in the plan?
         */
        supported: boolean;
        /**
         * Addon plan included value
         */
        planIncluded: number;
        /**
         * Addon limit
         */
        limit: number;
        /**
         * Addon type
         */
        type: string;
        /**
         * Price currency
         */
        currency?: string | null;
        /**
         * Price
         */
        price: number;
        /**
         * Resource value
         */
        value: number;
        /**
         * Description on invoice
         */
        invoiceDesc: string;
    };

    /**
     * PlanLimits
     */
    export type BillingPlanLimits = {
        /**
         * Credits limit per billing cycle
         */
        credits?: number | null;
        /**
         * Daily credits limit (if applicable)
         */
        dailyCredits?: number | null;
    };

    /**
     * dedicatedDatabaseLimits
     */
    export type BillingPlanDedicatedDatabaseLimits = {
        /**
         * Minimum CPU allocation in millicores.
         */
        minCpu?: number | null;
        /**
         * Maximum CPU allocation in millicores.
         */
        maxCpu?: number | null;
        /**
         * Minimum memory allocation in megabytes.
         */
        minMemoryMb?: number | null;
        /**
         * Maximum memory allocation in megabytes.
         */
        maxMemoryMb?: number | null;
        /**
         * Minimum storage allocation in gigabytes.
         */
        minStorageGb?: number | null;
        /**
         * Maximum storage allocation in gigabytes.
         */
        maxStorageGb?: number | null;
        /**
         * Maximum number of high-availability replicas per dedicated database.
         */
        maxReplicas?: number | null;
        /**
         * Maximum number of client connections.
         */
        maxConnections?: number | null;
        /**
         * Maximum number of entries allowed in the IP allowlist.
         */
        maxIpAllowlistSize?: number | null;
        /**
         * Maximum number of database extensions that can be enabled.
         */
        maxExtensions?: number | null;
        /**
         * Maximum number of days a backup can be retained.
         */
        maxBackupRetentionDays?: number | null;
        /**
         * Maximum number of days of point-in-time recovery data that can be retained.
         */
        maxPitrRetentionDays?: number | null;
        /**
         * Maximum number of rows a single SQL API query can return.
         */
        maxSqlApiMaxRows?: number | null;
        /**
         * Maximum response size in bytes for a single SQL API query.
         */
        maxSqlApiMaxBytes?: number | null;
        /**
         * Maximum execution time in seconds for a single SQL API query.
         */
        maxSqlApiTimeoutSeconds?: number | null;
        /**
         * Maximum number of SQL statement types that can be permitted through the SQL API.
         */
        maxSqlApiAllowedStatements?: number | null;
        /**
         * SQL statement types permitted through the SQL API.
         */
        allowedSqlStatements?: string[] | null;
        /**
         * Storage classes available for dedicated databases.
         */
        allowedStorageClasses?: string[] | null;
        /**
         * Replica synchronization modes available for dedicated databases.
         */
        allowedSyncModes?: string[] | null;
    };

    /**
     * BillingPlanSupportedAddons
     */
    export type BillingPlanSupportedAddons = {
        /**
         * Whether the plan supports BAA (Business Associate Agreement) addon
         */
        baa: boolean;
        /**
         * Whether the plan supports Premium Geo DB addon (project-level)
         */
        premiumGeoDB: boolean;
        /**
         * Whether the plan supports Premium Geo DB addon (organization-level)
         */
        premiumGeoDBOrg: boolean;
        /**
         * Whether the plan supports the Single sign-on addon (project-level)
         */
        sso: boolean;
        /**
         * Whether the plan supports the Single sign-on addon (organization-level)
         */
        ssoOrg: boolean;
        /**
         * Whether the plan supports the backup and recovery addon
         */
        backup_recovery: boolean;
        /**
         * Whether the plan supports the LDAP addon (project-level)
         */
        ldap: boolean;
    };

    /**
     * Block
     */
    export type Block = {
        /**
         * Block creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Resource type that is blocked
         */
        resourceType: string;
        /**
         * Resource identifier that is blocked
         */
        resourceId: string;
        /**
         * Block mode. full blocks reads and writes; readOnly blocks writes only.
         */
        mode: string;
        /**
         * Block expiration date in ISO 8601 format. Can be null if the block does not expire.
         */
        expiredAt?: string | null;
    };

    /**
     * Branch
     */
    export type DedicatedDatabaseBranch = {
        /**
         * Branch identifier.
         */
        branchId: string;
        /**
         * Branch name.
         */
        branchName: string;
        /**
         * Kubernetes namespace where the branch is deployed.
         */
        namespace: string;
        /**
         * Unix timestamp when the branch expires.
         */
        expiresAt: number;
        /**
         * Branch hostname for direct connections.
         */
        host: string;
        /**
         * Branch port. Null until the backing reports one.
         */
        port?: number | null;
        /**
         * Advertised catalog the client connects to. MySQL/MariaDB use default; Postgres uses the routing label.
         */
        database: string;
        /**
         * Database username. Shared with the parent database.
         */
        username: string;
        /**
         * Database password. Shared with the parent database.
         */
        password: string;
        /**
         * Whether SSL is required.
         */
        ssl: boolean;
        /**
         * Database engine. Possible values: postgresql, mysql, mongodb.
         */
        engine: string;
        /**
         * Full connection string for the branch.
         */
        connectionString: string;
    };

    /**
     * BranchList
     */
    export type DedicatedDatabaseBranchList = {
        /**
         * Total number of branches.
         */
        total: number;
        /**
         * List of branches.
         */
        branches: DedicatedDatabaseBranch[];
    };

    /**
     * Database Migration
     */
    export type DatabaseMigration = {
        /**
         * Database migration ID.
         */
        $id: string;
        /**
         * Migration creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Migration update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Project ID that owns the migrating database.
         */
        projectId: string;
        /**
         * Logical database ID being migrated.
         */
        databaseId: string;
        /**
         * Dedicated compute specification provisioned for the migration target.
         */
        specification: string;
        /**
         * Migration phase. Possible values: pending, provisioned, capturing, backfilling, catching_up, verifying, ready_to_cutover, cutover, soaking, done, failed, rolled_back.
         */
        phase: string;
        /**
         * Number of times a migration step has failed and been recorded.
         */
        attempt: number;
        /**
         * Reason the most recent migration step failed, empty while none has.
         */
        lastError: string;
        /**
         * Number of documents still pending replication to the target.
         */
        lagDocuments: number;
        /**
         * Highest source changelog sequence applied to the target so far.
         */
        changelogWatermark: number;
        /**
         * Time the migrated data was verified against the source in ISO 8601 format.
         */
        verifiedAt: string;
        /**
         * Time routing was flipped to the target in ISO 8601 format.
         */
        cutoverAt: string;
        /**
         * Time the post-cutover soak window ends in ISO 8601 format.
         */
        soakUntil: string;
        /**
         * Whether the migration cuts over automatically once ready. Set when the migration is created and never changed afterwards, so it always reports what was asked for.
         */
        autoCutover: boolean;
        /**
         * Whether a cutover has been requested and not yet attempted. Set by the cutover endpoint and cleared when the attempt is made, so a cutover that fails a check parks the migration again rather than retrying on its own.
         */
        cutoverRequested: boolean;
        /**
         * Whether the migration is paused.
         */
        paused: boolean;
    };

    /**
     * DedicatedDatabase
     */
    export type DedicatedDatabase = {
        /**
         * Dedicated database ID.
         */
        $id: string;
        /**
         * Database creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Database update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Project ID that owns this database.
         */
        projectId: string;
        /**
         * Database display name.
         */
        name: string;
        /**
         * Product API that owns this database: tablesdb, documentsdb, vectorsdb, mysql, postgresql, or mongodb.
         */
        api?: string | null;
        /**
         * Database engine: postgresql, mysql, or mongodb. Null until the backing reports one.
         */
        engine?: string | null;
        /**
         * Database engine version.
         */
        version: string;
        /**
         * Specification identifier.
         */
        specification: string;
        /**
         * Database backend provider. Possible values: edge.
         */
        backend: string;
        /**
         * Database hostname for connections.
         */
        hostname: string;
        /**
         * Database port for connections. Derived from the engine when the backing has not reported one yet.
         */
        connectionPort?: number | null;
        /**
         * Database username for connections.
         */
        connectionUser: string;
        /**
         * Database password for connections.
         */
        connectionPassword: string;
        /**
         * Committed generation of the primary connection credentials. Null until the rotation contract has been initialized.
         */
        credentialGeneration?: number | null;
        /**
         * Full database connection string (URI format).
         */
        connectionString: string;
        /**
         * Whether SSL/TLS is required for client connections.
         */
        ssl: boolean;
        /**
         * Database status. Possible values: provisioning, ready, inactive, paused, failed, deleted, restoring, scaling.
         */
        status: string;
        /**
         * Container status for lifecycle-managed database runtimes: active, inactive, or failed (a wake was declined because the backing namespace is gone).
         */
        containerStatus: string;
        /**
         * Last activity timestamp in ISO 8601 format.
         */
        lastAccessedAt?: string | null;
        /**
         * Display-only timestamp when the database is expected to be considered idle (ISO 8601 format). Derived from last activity; lifecycle transitions are driven by lifecycleState.
         */
        idleUntil?: string | null;
        /**
         * Idle-lifecycle state of the database. Possible values: active, warm, cold, hibernated.
         */
        lifecycleState: string;
        /**
         * Minutes of inactivity before container scales to zero.
         */
        idleTimeoutMinutes: number;
        /**
         * CPU allocated in millicores.
         */
        cpu: number;
        /**
         * Memory allocated in MB.
         */
        memory: number;
        /**
         * Storage allocated in GB.
         */
        storage: number;
        /**
         * Storage resize status. Possible values: idle (no resize in flight), resizing (the volume is growing towards storageTargetGb).
         */
        storageStatus: string;
        /**
         * Size in GB the volume is growing towards while storageStatus is resizing. 0 when no resize is in flight.
         */
        storageTargetGb: number;
        /**
         * Time the in-flight storage resize started, in ISO 8601 format.
         */
        storageResizeStartedAt?: string | null;
        /**
         * Storage class. Currently always 'ssd'; DigitalOcean exposes a single block-storage class.
         */
        storageClass: string;
        /**
         * Maximum storage allowed in GB. 0 means use system default.
         */
        storageMaxGb: number;
        /**
         * Kubernetes node pool where the database is scheduled.
         */
        nodePool: string;
        /**
         * Number of high availability replicas. High availability is enabled when greater than 0.
         */
        replicas: number;
        /**
         * Replication sync mode: async, sync, or quorum.
         */
        syncMode: string;
        /**
         * Maximum concurrent client connections. This is the limit a client pool may reach; the engine's own max_connections reported by the status endpoint is a smaller backend limit the pooler multiplexes onto and does not constrain a client pool.
         */
        networkMaxConnections: number;
        /**
         * Connection idle timeout in seconds.
         */
        networkIdleTimeoutSeconds: number;
        /**
         * IP addresses/CIDR ranges allowed to connect.
         */
        networkIPAllowlist: string[];
        /**
         * Whether automatic backups are enabled.
         */
        backupEnabled: boolean;
        /**
         * Whether point-in-time recovery is enabled.
         */
        pitr: boolean;
        /**
         * Number of days to retain PITR data.
         */
        pitrRetentionDays: number;
        /**
         * Whether automatic storage expansion is enabled.
         */
        storageAutoscaling: boolean;
        /**
         * Storage usage percentage that triggers automatic expansion.
         */
        storageAutoscalingThresholdPercent: number;
        /**
         * Maximum storage size in GB for autoscaling. Defaults to 3 times the specification's storage. 0 means no limit.
         */
        storageAutoscalingMaxGb: number;
        /**
         * Day of the week for the maintenance window. Possible values: sun, mon, tue, wed, thu, fri, sat.
         */
        maintenanceWindowDay: string;
        /**
         * Hour in UTC (0-23) when the maintenance window starts.
         */
        maintenanceWindowHourUtc: number;
        /**
         * Whether metrics collection is enabled.
         */
        metricsEnabled: boolean;
        /**
         * Whether the SQL API sidecar is enabled for this database.
         */
        sqlApiEnabled: boolean;
        /**
         * Statement types accepted by the SQL API. Defaults to read/write DML only; DDL/DCL types (CREATE, ALTER, DROP, TRUNCATE, GRANT, REVOKE) are opt-in per database. Allowed values: SELECT, INSERT, UPDATE, DELETE, CREATE, ALTER, DROP, TRUNCATE, GRANT, REVOKE.
         */
        sqlApiAllowedStatements: string[];
        /**
         * Maximum rows returned per SQL API execution. Results larger than this are truncated.
         */
        sqlApiMaxRows: number;
        /**
         * Maximum serialised SQL API result payload in bytes. Results larger than this are truncated.
         */
        sqlApiMaxBytes: number;
        /**
         * Maximum server-side SQL API execution time in seconds before the query is cancelled.
         */
        sqlApiTimeoutSeconds: number;
        /**
         * Error message if status is failed.
         */
        error: string;
    };

    /**
     * Execution
     */
    export type DedicatedDatabaseExecution = {
        /**
         * Result rows as a list of column-name => value maps. Empty for non-returning statements.
         */
        rows: Record<string, any>[];
        /**
         * Number of rows returned (for SELECT) or affected (for INSERT/UPDATE/DELETE).
         */
        rowCount: number;
        /**
         * Column metadata in result-set order.
         */
        columns: DedicatedDatabaseExecutionColumn[];
        /**
         * Server-side execution time in milliseconds.
         */
        durationMs: number;
        /**
         * True when the configured row or byte cap was hit and the result was truncated.
         */
        truncated: boolean;
        /**
         * Serialised payload size in bytes.
         */
        bytes: number;
    };

    /**
     * ExecutionColumn
     */
    export type DedicatedDatabaseExecutionColumn = {
        /**
         * Column name as returned by the database.
         */
        name: string;
        /**
         * Engine-specific column type (e.g. int4, text, timestamptz).
         */
        type: string;
    };

    /**
     * Restoration
     */
    export type DedicatedDatabaseRestoration = {
        /**
         * Restoration ID.
         */
        $id: string;
        /**
         * Restoration creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Database ID being restored into.
         */
        databaseId: string;
        /**
         * Source database ID when restoring a backup into another database.
         */
        sourceDatabaseId?: string | null;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Backup ID used for restoration (null for PITR).
         */
        backupId?: string | null;
        /**
         * Restoration type. Possible values: backup (restore from a specific backup snapshot), pitr (point-in-time recovery to a specific timestamp).
         */
        type: string;
        /**
         * Where the backup was restored. Possible values: in_place (replayed over the database that took the backup), clone (recovered onto a second workload beside the database, which keeps serving until the clone is promoted onto its endpoint), copy (recovered onto a separate database with its own endpoint).
         */
        restoreMode: string;
        /**
         * Restoration status. Possible values: pending (queued for processing), running (currently in progress), completed (successfully finished), failed (encountered an error).
         */
        status: string;
        /**
         * Target time for PITR restoration in ISO 8601 format.
         */
        targetTime?: string | null;
        /**
         * Restoration start time in ISO 8601 format.
         */
        startedAt?: string | null;
        /**
         * Restoration completion time in ISO 8601 format.
         */
        completedAt?: string | null;
        /**
         * Error message if restoration failed.
         */
        error: string;
    };

    /**
     * Status
     */
    export type DatabaseStatus = {
        /**
         * Overall health status: healthy, degraded, unhealthy, or unknown when nothing could be measured.
         */
        health: string;
        /**
         * Whether the database is ready to accept connections.
         */
        ready: boolean;
        /**
         * Database engine: postgresql, mysql, or mongodb.
         */
        engine: string;
        /**
         * Database engine version.
         */
        version: string;
        /**
         * Database uptime in seconds.
         */
        uptime: number;
        /**
         * Connection statistics. Null when the database has not been probed.
         */
        connections?: DatabaseStatusConnections | null;
        /**
         * Requested replication sync mode. Possible values: async, sync, quorum. Compare with effectiveSyncMode for what the primary is enforcing.
         */
        syncMode: string;
        /**
         * Replication sync mode the primary is actually enforcing. Null when high availability is disabled or the state could not be read.
         */
        effectiveSyncMode?: string | null;
        /**
         * Whether the enforced replication is weaker than the requested syncMode.
         */
        syncDegraded: boolean;
        /**
         * Number of standby acknowledgements the primary waits for before a write is committed.
         */
        syncAcknowledgements: number;
        /**
         * Number of standbys registered with the primary for synchronous replication.
         */
        syncStandbyCount: number;
        /**
         * Whether the other sync fields are an engine reading rather than a recorded estimate. True when the primary answered what it is enforcing, including when that answer contradicted the record, in which case the contradicted values are replaced by the ones the engine reports. False when the reading could not be taken: the probe did not answer, there was no engine to ask, or the values describe a configuration change just applied rather than anything measured. Absent when no engine was asked at all, so an unprobed database is distinguishable from an unconfirmed one. False never means a standby was found lagging, because it is the absence of a reading rather than a negative one, so draw no conclusion about replication health from it or from a response that omits it.
         */
        syncStateConfirmed?: boolean | null;
        /**
         * List of database replicas and their status. Every configured member appears, including one the backend has not brought up, which is reported as not healthy.
         */
        replicas: DatabaseStatusReplica[];
        /**
         * Storage volume information.
         */
        volumes: DatabaseStatusVolume[];
    };

    /**
     * DNSRecord
     */
    export type DnsRecord = {
        /**
         * DNS Record ID.
         */
        $id: string;
        /**
         * DNS Record creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * DNS Record update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * DNS record type (e.g. A, CNAME, MX).
         */
        type: string;
        /**
         * Record name relative to the domain, or `@` for the domain itself.
         */
        name: string;
        /**
         * Value of the record (IP address, domain, etc.).
         */
        value: string;
        /**
         * Time to live (in seconds).
         */
        ttl: number;
        /**
         * Record priority (commonly used for MX).
         */
        priority: number;
        /**
         * Whether this record is locked (read-only).
         */
        lock: boolean;
        /**
         * Record weight (used for SRV records).
         */
        weight: number;
        /**
         * Target port (used for SRV records).
         */
        port: number;
        /**
         * Comment for the DNS record.
         */
        comment: string;
    };

    /**
     * SSODomain
     */
    export type SsoDomain = {
        /**
         * Domain ID.
         */
        $id: string;
        /**
         * Domain creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Domain update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the team that claimed the domain.
         */
        teamId: string;
        /**
         * Domain, for example `example.com`.
         */
        domain: string;
        /**
         * Whether the TXT record proved the team owns the domain: `unverified` or `verified`.
         */
        status: SsoDomainStatus;
        /**
         * Name of the TXT record that proves ownership of the domain.
         */
        recordName: string;
        /**
         * Value of the TXT record that proves ownership of the domain.
         */
        recordValue: string;
    };

    /**
     * SSO domains list
     */
    export type SsoDomainList = {
        /**
         * Total number of domains that matched your query.
         */
        total: number;
        /**
         * List of domains.
         */
        domains: SsoDomain[];
    };

    /**
     * SSOProvider
     */
    export type SsoProvider = {
        /**
         * Identity provider ID.
         */
        $id: string;
        /**
         * Identity provider creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Identity provider update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the team the identity provider signs people in to.
         */
        teamId: string;
        /**
         * Protocol the identity provider speaks.
         */
        type: SsoProviderType;
        /**
         * Name people see when they choose how to sign in.
         */
        name: string;
        /**
         * Roles people get when they join the team through this identity provider.
         */
        roles: string[];
        /**
         * Whether people can sign in through the identity provider.
         */
        enabled: boolean;
        /**
         * Client ID of the OpenID Connect application registered at the identity provider.
         */
        oidcClientId: string;
        /**
         * Whether an OpenID Connect client secret is stored. The secret itself is never returned.
         */
        oidcClientSecretSet: boolean;
        /**
         * OpenID Connect discovery URL.
         */
        oidcWellKnownURL: string;
        /**
         * OpenID Connect authorization endpoint, overriding the one from the discovery URL.
         */
        oidcAuthorizationURL: string;
        /**
         * OpenID Connect token endpoint, overriding the one from the discovery URL.
         */
        oidcTokenURL: string;
        /**
         * OpenID Connect user info endpoint, overriding the one from the discovery URL.
         */
        oidcUserInfoURL: string;
    };

    /**
     * SSO providers list
     */
    export type SsoProviderList = {
        /**
         * Total number of providers that matched your query.
         */
        total: number;
        /**
         * List of providers.
         */
        providers: SsoProvider[];
    };

    /**
     * Domain
     */
    export type Domain = {
        /**
         * Domain ID.
         */
        $id: string;
        /**
         * Domain creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Domain update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Domain name.
         */
        domain: string;
        /**
         * Domain registrar (e.g. "appwrite" or "third_party").
         */
        registrar: string;
        /**
         * Nameservers setting. "Appwrite" or empty string.
         */
        nameservers: string;
        /**
         * Domain expiry date in ISO 8601 format.
         */
        expire: string;
        /**
         * Domain renewal date in ISO 8601 format.
         */
        renewal: string;
        /**
         * If set to true, the domain will automatically renew.
         */
        autoRenewal: boolean;
        /**
         * Renewal price (in cents).
         */
        renewalPrice: number;
        /**
         * Transfer status for domains being transferred in. Null when the domain is not being transferred.
         */
        transferStatus?: DomainTransferStatusEnum | null;
        /**
         * Registrant email address that still has to be confirmed. Null when no verification is pending.
         */
        registrantVerificationEmail?: string | null;
        /**
         * Date by which the registrant must confirm their email address, in ISO 8601 format. The domain can be suspended once it passes. Null when no verification is pending.
         */
        registrantVerificationDeadline?: string | null;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Dns records
         */
        dnsRecords: DnsRecord[];
    };

    /**
     * DomainPrice
     */
    export type DomainPrice = {
        /**
         * Domain name.
         */
        domain: string;
        /**
         * Top-level domain for the requested domain.
         */
        tld: string;
        /**
         * Whether the domain is currently available for registration.
         */
        available: boolean;
        /**
         * Domain registration price. Null when the price could not be resolved, for example for an unsupported TLD.
         */
        price?: number | null;
        /**
         * Price period in years.
         */
        periodYears: number;
        /**
         * Whether the domain is a premium domain.
         */
        premium: boolean;
        /**
         * Domain renewal price for the same period. Null when the domain was not priced or the registrar has no renewal price for it.
         */
        renewalPrice?: number | null;
        /**
         * Renewal price period in years.
         */
        renewalPeriodYears: number;
        /**
         * Why the domain was not priced for the requested registration type, for example a transfer of an unregistered domain. Empty otherwise.
         */
        reason?: string | null;
    };

    /**
     * domainPrivacy
     */
    export type DomainPrivacy = {
        /**
         * Whether the registrant's contact details are hidden in WHOIS.
         */
        enabled: boolean;
    };

    /**
     * domainTransferStatus
     */
    export type DomainTransferStatus = {
        /**
         * Transfer status.
         */
        status: DomainTransferStatusEnum;
        /**
         * Additional transfer status information.
         */
        reason: string;
        /**
         * Transfer status timestamp in ISO 8601 format.
         */
        timestamp: string;
    };

    /**
     * Extensions
     */
    export type DedicatedDatabaseExtensions = {
        /**
         * List of installed extensions.
         */
        installed: string[];
        /**
         * List of available extensions that can be installed.
         */
        available: string[];
        /**
         * Curated metadata (display name, description, category) for each available extension.
         */
        metadata: PostgresExtension[];
    };

    /**
     * Member
     */
    export type DedicatedDatabaseMember = {
        /**
         * Member identifier.
         */
        $id: string;
        /**
         * Member role. Possible values: primary (accepts reads and writes), replica (read-only follower), unknown (placement not established; reported while a transition is moving or restarting the topology and this member has not been probed, so no member can be named the write target).
         */
        role: string;
        /**
         * Member pod status. Possible values: pending (configured but absent from the backend topology, so nothing is bringing it up), provisioning (pod missing or Pending), starting (Running but not Ready), active (Running and Ready), failed (Failed phase or CrashLoopBackOff container), or the lowercased pod phase reported by the cluster.
         */
        status: string;
        /**
         * Whether the engine reports this member's replication stream as up. Null when no reading was taken: a primary has no stream to report, and a member that is not active, or whose probe did not answer, has none yet. False is a reading and null is the absence of one, so the two are not interchangeable. Read it beside lagSeconds before expecting a failover that names no target to find a promotable standby: a member streaming at a known lag is one, and a member reporting null is not evidence either way.
         */
        replicating?: boolean | null;
        /**
         * Replication lag in seconds. Null when the lag is not known: a primary has none to report, and a member the backend has not probed has none yet. Also null against `replicating: true`, for a member that is streaming but whose engine printed no numeric lag.
         */
        lagSeconds?: number | null;
    };

    /**
     * Operation
     */
    export type DedicatedDatabaseOperation = {
        /**
         * Operation ID.
         */
        $id: string;
        /**
         * Operation creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Database ID the operation ran against.
         */
        databaseId: string;
        /**
         * Operation type, such as provision, update, credentials-update, restore, pausing, resuming, failover, backup-create or cross-region-enable.
         */
        type: string;
        /**
         * Operation status. Possible values: queued (accepted and waiting to resume), running (in progress), completed (finished successfully), failed (ended in an error).
         */
        status: string;
        /**
         * Number of times this operation has been attempted.
         */
        attempts: number;
        /**
         * Time the operation was requested, in ISO 8601 format.
         */
        requestedAt?: string | null;
        /**
         * Time the operation started, in ISO 8601 format.
         */
        startedAt?: string | null;
        /**
         * Time the operation reached a terminal state, in ISO 8601 format.
         */
        completedAt?: string | null;
        /**
         * Machine-readable failure code. `Interrupted` marks an attempt that ended before its outcome could be confirmed.
         */
        errorCode: string;
        /**
         * Failure message if the operation failed.
         */
        errorMessage: string;
    };

    /**
     * OperationList
     */
    export type DedicatedDatabaseOperationList = {
        /**
         * Total number of operations.
         */
        total: number;
        /**
         * List of operations.
         */
        operations: DedicatedDatabaseOperation[];
    };

    /**
     * Replicas
     */
    export type DedicatedDatabaseReplicas = {
        /**
         * Number of configured replicas. Zero means high availability is disabled.
         */
        replicas: number;
        /**
         * Requested replication sync mode. Possible values: async (asynchronous, fastest), sync (synchronous, strong consistency), quorum (quorum-based, majority of replicas must confirm). This is what was asked for; compare it with effectiveSyncMode for what the primary is enforcing.
         */
        syncMode: string;
        /**
         * Replication sync mode the primary is actually enforcing. Null when high availability is disabled or the state could not be read. A value below the requested syncMode means writes are being acknowledged with weaker durability than configured.
         */
        effectiveSyncMode?: string | null;
        /**
         * Whether the enforced replication is weaker than the requested syncMode.
         */
        syncDegraded: boolean;
        /**
         * Number of standby acknowledgements the primary waits for before a write is committed. Zero means writes are acknowledged locally.
         */
        syncAcknowledgements: number;
        /**
         * Number of standbys registered with the primary for synchronous replication.
         */
        syncStandbyCount: number;
        /**
         * Whether the other sync fields are an engine reading rather than a recorded estimate. True when the primary answered what it is enforcing, including when that answer contradicted the record, in which case the contradicted values are replaced by the ones the engine reports. False when the reading could not be taken: the probe did not answer, there was no engine to ask, or the values describe a configuration change just applied rather than anything measured. Absent when no engine was asked at all, so an unprobed database is distinguishable from an unconfirmed one. False never means a standby was found lagging, because it is the absence of a reading rather than a negative one, so draw no conclusion about replication health from it or from a response that omits it.
         */
        syncStateConfirmed?: boolean | null;
        /**
         * Per-pod statuses for the primary and every replica.
         */
        members: DedicatedDatabaseMember[];
    };

    /**
     * Invalidation
     */
    export type ProxyInvalidation = {
        /**
         * Domain name.
         */
        domain: string;
        /**
         * Invalidation type. Possible values are "tag", "path", or "all".
         */
        type: string;
        /**
         * Invalidated reference. Depending on type this is a cache tag name, a URL path, or empty when type is all.
         */
        reference: string;
        /**
         * Invalidation status.
         */
        status: string;
    };

    /**
     * Organization
     */
    export type Organization<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    > = {
        /**
         * Team ID.
         */
        $id: string;
        /**
         * Team creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Team update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Team name.
         */
        name: string;
        /**
         * Total number of team members.
         */
        total: number;
        /**
         * Team preferences as a key-value object
         */
        prefs: Preferences;
        /**
         * Project budget limit. Null when no budget is set.
         */
        billingBudget?: number | null;
        /**
         * Project budget limit
         */
        budgetAlerts: number[];
        /**
         * Organization roles whose confirmed members are emailed when a budget alert fires.
         */
        budgetNotify: string[];
        /**
         * Budget alert percentages whose push notifications are critical.
         */
        budgetCritical: number[];
        /**
         * Whether code reviews keep running past the included review credits and bill the extra. When false, reviews stop at the allowance and no extra credits are billed.
         */
        reviewCreditsOverage: boolean;
        /**
         * Organization's billing plan ID.
         */
        billingPlan: string;
        /**
         * Organization's billing plan ID.
         */
        billingPlanId: string;
        /**
         * Organization's billing plan.
         */
        billingPlanDetails: BillingPlan;
        /**
         * Billing email set for the organization.
         */
        billingEmail: string;
        /**
         * Billing cycle start date.
         */
        billingStartDate?: string | null;
        /**
         * Current invoice cycle start date.
         */
        billingCurrentInvoiceDate?: string | null;
        /**
         * Next invoice cycle start date.
         */
        billingNextInvoiceDate?: string | null;
        /**
         * Start date of trial.
         */
        billingTrialStartDate?: string | null;
        /**
         * Number of trial days.
         */
        billingTrialDays?: number | null;
        /**
         * Current active aggregation id.
         */
        billingAggregationId?: string | null;
        /**
         * Current active aggregation id.
         */
        billingInvoiceId?: string | null;
        /**
         * Default payment method.
         */
        paymentMethodId?: string | null;
        /**
         * Default payment method.
         */
        billingAddressId?: string | null;
        /**
         * Backup payment method.
         */
        backupPaymentMethodId?: string | null;
        /**
         * Team status.
         */
        status: string;
        /**
         * Remarks on team status.
         */
        remarks?: string | null;
        /**
         * Organization agreements
         */
        agreementBAA?: string | null;
        /**
         * Program manager's name.
         */
        programManagerName?: string | null;
        /**
         * Program manager's calendar link.
         */
        programManagerCalendar?: string | null;
        /**
         * Program's discord channel name.
         */
        programDiscordChannelName?: string | null;
        /**
         * Program's discord channel URL.
         */
        programDiscordChannelUrl?: string | null;
        /**
         * When the education plan ends, for an organization on it.
         */
        educationExpiresAt?: string | null;
        /**
         * Billing limits reached
         */
        billingLimits?: BillingLimits | null;
        /**
         * Billing plan selected for downgrade.
         */
        billingPlanDowngrade?: string | null;
        /**
         * Tax Id
         */
        billingTaxId?: string | null;
        /**
         * Marked for deletion
         */
        markedForDeletion: boolean;
        /**
         * Whether members on the organization's verified domains must reach it through single sign-on. Owners are exempt and can always sign in with any method.
         */
        ssoRequired: boolean;
        /**
         * Product with which the organization is associated (appwrite or imagine)
         */
        platform: string;
        /**
         * Selected projects
         */
        projects: string[];
    };

    /**
     * paymentMethod
     */
    export type PaymentMethod = {
        /**
         * Payment Method ID.
         */
        $id: string;
        /**
         * Payment method creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Payment method update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Payment method permissions. [Learn more about permissions](/docs/permissions).
         */
        $permissions: string[];
        /**
         * Payment method ID from the payment provider
         */
        providerMethodId: string;
        /**
         * Client secret hash for payment setup
         */
        clientSecret: string;
        /**
         * User ID from the payment provider.
         */
        providerUserId: string;
        /**
         * ID of the Team.
         */
        userId: string;
        /**
         * Expiry month of the payment method.
         */
        expiryMonth?: number | null;
        /**
         * Expiry year of the payment method.
         */
        expiryYear?: number | null;
        /**
         * Last 4 digit of the payment method
         */
        last4?: string | null;
        /**
         * Payment method brand
         */
        brand?: string | null;
        /**
         * Name of the owner
         */
        name?: string | null;
        /**
         * Mandate ID of the payment method
         */
        mandateId?: string | null;
        /**
         * Country of the payment method
         */
        country?: string | null;
        /**
         * State of the payment method
         */
        state?: string | null;
        /**
         * Billing address of the payment method: the one Appwrite stores for it, or else the one at the payment provider. Only returned when getting a single payment method; null when it has none, and always null when listing.
         */
        billingAddress?: BillingAddress | null;
        /**
         * Last payment error associated with the payment method.
         */
        lastError?: string | null;
        /**
         * True when it's the default payment method.
         */
        default: boolean;
        /**
         * True when payment method has expired.
         */
        expired: boolean;
        /**
         * True when payment method has failed to process multiple times.
         */
        failed: boolean;
    };

    /**
     * PITRWindows
     */
    export type DedicatedDatabasePITRWindows = {
        /**
         * Earliest available recovery point.
         */
        earliest: string;
        /**
         * Latest available recovery point.
         */
        latest: string;
    };

    /**
     * backup
     */
    export type BackupPolicy = {
        /**
         * Backup policy ID.
         */
        $id: string;
        /**
         * Backup policy name.
         */
        name: string;
        /**
         * Policy creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Policy update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * The services that are backed up by this policy.
         */
        services: string[];
        /**
         * The resources that are backed up by this policy.
         */
        resources: string[];
        /**
         * The resource ID to backup. Set only if this policy should backup a single resource.
         */
        resourceId?: string | null;
        /**
         * The resource type to backup. Set only if this policy should backup a single resource.
         */
        resourceType?: string | null;
        /**
         * How many days to keep the backup before it will be automatically deleted.
         */
        retention: number;
        /**
         * Policy backup schedule in CRON format.
         */
        schedule: string;
        /**
         * Backup type. Possible values: full (complete database snapshot), incremental (changes since last backup).
         */
        type: string;
        /**
         * Is this policy enabled.
         */
        enabled: boolean;
    };

    /**
     * Policy AI Data
     */
    export type PolicyAiData = {
        /**
         * Policy ID.
         */
        $id: string;
        /**
         * Whether models that may keep the data may be used.
         */
        retention: boolean;
        /**
         * Regions models must run in. Empty when any region is allowed.
         */
        regions: AIRegion[];
        /**
         * Whether models that may train on the data may be used.
         */
        training: boolean;
    };

    /**
     * PoolerConfig
     */
    export type DedicatedDatabasePooler = {
        /**
         * Whether connection pooling is enabled.
         */
        enabled: boolean;
        /**
         * Connection pool mode. Possible values: transaction (releases connections back to pool after each transaction), session (holds connections for the entire client session).
         */
        mode: string;
        /**
         * Client-connection ceiling the pooler accepts. Enforced on MySQL and MariaDB; on PostgreSQL the pooler has no client cap, so this reports the database's advertised networkMaxConnections and cannot be set here.
         */
        maxConnections: number;
        /**
         * Default pool size per user.
         */
        defaultPoolSize: number;
        /**
         * Pooler listening port.
         */
        port: number;
        /**
         * Whether SELECTs are routed to HA replicas while writes and locked reads stay on the primary. Active only when HA is enabled.
         */
        readWriteSplitting: boolean;
    };

    /**
     * Postgres extension
     */
    export type PostgresExtension = {
        /**
         * Extension key used with CREATE EXTENSION.
         */
        key: string;
        /**
         * Human-readable extension name.
         */
        name: string;
        /**
         * Short description of what the extension provides.
         */
        description: string;
        /**
         * Category the extension belongs to.
         */
        category: string;
    };

    /**
     * Program
     */
    export type Program = {
        /**
         * Program ID
         */
        $id: string;
        /**
         * Program title
         */
        title: string;
        /**
         * Program description
         */
        description: string;
        /**
         * Program tag for highlighting on console
         */
        tag: string;
        /**
         * Program icon for highlighting on console
         */
        icon: string;
        /**
         * URL for more information on this program
         */
        url: string;
        /**
         * Whether this program is active
         */
        active: boolean;
        /**
         * Whether this program is external
         */
        external: boolean;
        /**
         * Billing plan ID that this is program is associated with.
         */
        billingPlanId: string;
    };

    /**
     * Environment
     */
    export type Environment = {
        /**
         * Environment ID, as passed in the X-Appwrite-Environment header.
         */
        $id: string;
        /**
         * Environment creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Environment update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the project the environment belongs to, as passed in the X-Appwrite-Project header.
         */
        projectId: string;
        /**
         * Environment name.
         */
        name: string;
    };

    /**
     * Environments list
     */
    export type EnvironmentList = {
        /**
         * Total number of environments that matched your query.
         */
        total: number;
        /**
         * List of environments.
         */
        environments: Environment[];
    };

    /**
     * Sandbox
     */
    export type Sandbox = {
        /**
         * Sandbox ID.
         */
        $id: string;
        /**
         * Sandbox creation date in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Sandbox update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Image the sandbox runs.
         */
        image: string;
        /**
         * CPU and memory size of the sandbox.
         */
        specification: string;
        /**
         * Sandbox status. Possible values: creating, ready, failed, stopping, stopped, starting, deleting. A stopped sandbox keeps its files and starts again on the next call that uses it.
         */
        status: string;
        /**
         * URL the sandbox serves its own exec, files and processes API on, for direct access without going through Appwrite. Anyone holding it can run commands in the sandbox, so treat it as a secret. Empty in lists, and until the sandbox is ready.
         */
        url: string;
        /**
         * Maximum duration of one request to the sandbox URL, in seconds. 0 means no limit.
         */
        timeout: number;
        /**
         * Seconds without traffic after which the sandbox is stopped.
         */
        idleTimeout: number;
        /**
         * When the sandbox was last stopped, in ISO 8601 format. Empty while it runs.
         */
        stoppedAt?: string | null;
        /**
         * Size in bytes of the files the sandbox saved when it last stopped.
         */
        storage: number;
    };

    /**
     * Sandbox execution
     */
    export type SandboxExecution = {
        /**
         * Exit code of the command. 124 when the timeout killed it.
         */
        exitCode: number;
        /**
         * Standard output of the command, up to 1 MiB.
         */
        stdout: string;
        /**
         * Standard error of the command, up to 1 MiB.
         */
        stderr: string;
        /**
         * Whether stdout or stderr went past 1 MiB and was cut. Write large output to a file, or run the command as a process and read its output.
         */
        truncated: boolean;
        /**
         * How long the command ran, in seconds.
         */
        duration: number;
    };

    /**
     * Sandbox file
     */
    export type SandboxFile = {
        /**
         * File or directory name.
         */
        name: string;
        /**
         * Entry type. Possible values: file, directory.
         */
        type: string;
        /**
         * File size in bytes.
         */
        size: number;
    };

    /**
     * Sandbox process
     */
    export type SandboxProcess = {
        /**
         * Process ID, unique within its sandbox.
         */
        $id: string;
        /**
         * Command the process runs. Empty for a terminal running an interactive shell.
         */
        command: string;
        /**
         * Whether the process runs on a terminal.
         */
        pty: boolean;
        /**
         * Whether the process is still running.
         */
        running: boolean;
        /**
         * Exit code once the process has exited, 128 plus the signal number when a signal killed it. Null while it runs.
         */
        exitCode?: number | null;
        /**
         * Terminal width in columns. 0 without a terminal.
         */
        cols: number;
        /**
         * Terminal height in rows. 0 without a terminal.
         */
        rows: number;
        /**
         * Process start date in ISO 8601 format.
         */
        startedAt: string;
        /**
         * Process exit date in ISO 8601 format. Null while it runs.
         */
        endedAt?: string | null;
    };

    /**
     * Sandbox process output
     */
    export type SandboxProcessOutput = {
        /**
         * Output written since `offset`, stdout and stderr in the order written. For a terminal, the raw screen output including escape sequences.
         */
        data: string;
        /**
         * Byte offset `data` starts at. Later than the offset asked for when that output is no longer kept: a sandbox keeps the last 1 MiB of each process's output.
         */
        offset: number;
        /**
         * Byte offset to read from next.
         */
        nextOffset: number;
        /**
         * Whether the process is still running. Once false and `data` is empty, all output has been read.
         */
        running: boolean;
        /**
         * Exit code once the process has exited. Null while it runs.
         */
        exitCode?: number | null;
    };

    /**
     * Sandbox port
     */
    export type SandboxPort = {
        /**
         * TCP port in the sandbox.
         */
        port: number;
        /**
         * Whether something in the sandbox listens on the port, such as a dev server. Reported when ports are listed; false when a port is exposed.
         */
        listening: boolean;
        /**
         * Whether the port is reachable from the internet at its URL.
         */
        exposed: boolean;
        /**
         * Public URL of an exposed port. Anyone with it can open the port, and only this port: it never grants access to commands in the sandbox. Empty when the port is not exposed.
         */
        url: string;
    };

    /**
     * Restoration
     */
    export type BackupRestoration = {
        /**
         * Restoration ID.
         */
        $id: string;
        /**
         * Restoration creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Restoration update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Backup archive ID.
         */
        archiveId: string;
        /**
         * Backup policy ID.
         */
        policyId: string;
        /**
         * The status of the restoration. Possible values: pending, downloading, processing, completed, failed.
         */
        status: string;
        /**
         * The restoration start time. Null until the restoration starts.
         */
        startedAt?: string | null;
        /**
         * Migration ID.
         */
        migrationId: string;
        /**
         * The services that are backed up by this policy.
         */
        services: string[];
        /**
         * The resources that are backed up by this policy.
         */
        resources: string[];
        /**
         * Restoration options as a key-value object.
         */
        options: object;
    };

    /**
     * Dedicated database restorations list
     */
    export type DedicatedDatabaseRestorationList = {
        /**
         * Total number of restorations that matched your query.
         */
        total: number;
        /**
         * List of restorations.
         */
        restorations: DedicatedDatabaseRestoration[];
    };

    /**
     * Specification
     */
    export type DedicatedDatabaseSpecification = {
        /**
         * Specification slug. Use this value when creating a dedicated database.
         */
        slug: string;
        /**
         * Human readable specification name.
         */
        name: string;
        /**
         * Monthly price of the specification in USD.
         */
        price: number;
        /**
         * Price per GB of storage above the included amount, per month, in USD.
         */
        storageOverageRate: number;
        /**
         * Price per GB of bandwidth above the included amount, per month, in USD.
         */
        bandwidthOverageRate: number;
        /**
         * High availability replica price as a fraction of the specification price.
         */
        replicaRate: number;
        /**
         * Point-in-time recovery price as a fraction of the specification price.
         */
        pitrRate: number;
        /**
         * Allocated CPU in millicores.
         */
        cpu: number;
        /**
         * Allocated memory in MB.
         */
        memory: number;
        /**
         * Maximum number of concurrent connections.
         */
        maxConnections: number;
        /**
         * Included storage in GB before overage charges apply.
         */
        includedStorage: number;
        /**
         * Included bandwidth in GB before overage charges apply.
         */
        includedBandwidth: number;
        /**
         * Whether the specification is available on the current plan.
         */
        enabled: boolean;
    };

    /**
     * SpecificationList
     */
    export type DedicatedDatabaseSpecificationList = {
        /**
         * List of dedicated database specifications.
         */
        specifications: DedicatedDatabaseSpecification[];
        /**
         * Total number of specifications.
         */
        total: number;
    };

    /**
     * Connections
     */
    export type DatabaseStatusConnections = {
        /**
         * Current number of active connections.
         */
        current: number;
        /**
         * The engine's own max_connections. On a pooled database this is the backend limit the pooler multiplexes onto, not the ceiling a client pool may reach — that is networkMaxConnections on the database resource.
         */
        max: number;
    };

    /**
     * Replica
     */
    export type DatabaseStatusReplica = {
        /**
         * Member index within the database. Read `role` for which member accepts writes: a failover moves the primary without renumbering the indexes.
         */
        index: number;
        /**
         * Member role. Possible values: primary (accepts reads and writes), replica (read-only follower), unknown (placement not established; reported while a transition is moving or restarting the topology, so no member can be named the write target).
         */
        role: string;
        /**
         * Whether the replica is healthy.
         */
        healthy: boolean;
        /**
         * Whether the engine reports this member's replication stream as up. Null when no reading was taken: a primary has no stream to report, and a member that is not healthy, or whose probe did not answer, has none yet. `healthy` is a reachability probe of the member itself and says nothing about replication, so a healthy member may still not be replicating.
         */
        replicating?: boolean | null;
        /**
         * Replication lag in seconds (null for primary). Also null against `replicating: true`, for a member that is streaming but whose engine printed no numeric lag.
         */
        lagSeconds?: number | null;
    };

    /**
     * Volume
     */
    export type DatabaseStatusVolume = {
        /**
         * Mount path of the volume.
         */
        path: string;
        /**
         * Percentage of storage used.
         */
        usedPercent: string;
        /**
         * Available storage space.
         */
        available: string;
        /**
         * Whether the volume is mounted.
         */
        mounted: boolean;
    };

    /**
     * UsageApp
     */
    export type UsageApp = {
        /**
         * Time range of the usage stats.
         */
        range: string;
        /**
         * Current number of teams that have the application installed.
         */
        installationsTotal: number;
        /**
         * Current number of users who have authorized the application.
         */
        usersTotal: number;
        /**
         * Number of installations at the end of each period.
         */
        installations: Metric[];
        /**
         * Number of authorized users at the end of each period.
         */
        users: Metric[];
    };

    /**
     * usageBillingPlan
     */
    export type UsageBillingPlan = {
        /**
         * Bandwidth additional resources
         */
        bandwidth?: AdditionalResource | null;
        /**
         * Executions additional resources
         */
        executions?: AdditionalResource | null;
        /**
         * Member additional resources
         */
        member?: AdditionalResource | null;
        /**
         * Realtime additional resources
         */
        realtime?: AdditionalResource | null;
        /**
         * Realtime messages additional resources
         */
        realtimeMessages?: AdditionalResource | null;
        /**
         * Realtime bandwidth additional resources
         */
        realtimeBandwidth?: AdditionalResource | null;
        /**
         * Storage additional resources
         */
        storage?: AdditionalResource | null;
        /**
         * User additional resources
         */
        users?: AdditionalResource | null;
        /**
         * GBHour additional resources
         */
        GBHours?: AdditionalResource | null;
        /**
         * Image transformation additional resources
         */
        imageTransformations?: AdditionalResource | null;
        /**
         * Credits additional resources
         */
        credits?: AdditionalResource | null;
        /**
         * Analytics event additional resources
         */
        analyticsEvents?: AdditionalResource | null;
        /**
         * Review credit additional resources
         */
        reviewCredits?: AdditionalResource | null;
        /**
         * Generated screenshot additional resources
         */
        screenshotsGenerated?: AdditionalResource | null;
        /**
         * Database write additional resources
         */
        databasesWrites?: AdditionalResource | null;
        /**
         * Database read additional resources
         */
        databasesReads?: AdditionalResource | null;
        /**
         * Nomic text embedding token additional resources
         */
        embeddingsNomicTokens?: AdditionalResource | null;
        /**
         * MiniLM text embedding token additional resources
         */
        embeddingsMinilmTokens?: AdditionalResource | null;
        /**
         * Dedicated database storage additional resources
         */
        dedicatedDbStorage?: AdditionalResource | null;
        /**
         * Dedicated database bandwidth additional resources
         */
        dedicatedDbBandwidth?: AdditionalResource | null;
        /**
         * Dedicated database replica additional resources
         */
        dedicatedDbReplica?: AdditionalResource | null;
        /**
         * Dedicated database cross-region replica additional resources
         */
        dedicatedDbCrossRegionReplica?: AdditionalResource | null;
        /**
         * Dedicated database point-in-time recovery additional resources
         */
        dedicatedDbPitr?: AdditionalResource | null;
        /**
         * Dedicated database extension additional resources
         */
        dedicatedDbExtensions?: AdditionalResource | null;
    };

    /**
     * App
     */
    export type App = {
        /**
         * App ID.
         */
        $id: string;
        /**
         * App creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * App update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Application name.
         */
        name: string;
        /**
         * Application description shown to users during OAuth2 consent.
         */
        description: string;
        /**
         * Application homepage URL shown to users during OAuth2 consent.
         */
        clientUri: string;
        /**
         * Application logo URL shown to users during OAuth2 consent.
         */
        logoUri: string;
        /**
         * Application privacy policy URL shown to users during OAuth2 consent.
         */
        privacyPolicyUrl: string;
        /**
         * Application terms of service URL shown to users during OAuth2 consent.
         */
        termsUrl: string;
        /**
         * Application support or security contact emails.
         */
        contacts: string[];
        /**
         * Application tagline shown to users during OAuth2 consent.
         */
        tagline: string;
        /**
         * Application tags shown to users during OAuth2 consent.
         */
        tags: string[];
        /**
         * Application labels. Read-only for clients; only a server SDK using a project API key can update them.
         */
        labels: string[];
        /**
         * Application image URLs shown to users during OAuth2 consent.
         */
        images: string[];
        /**
         * Application support URL shown to users during OAuth2 consent.
         */
        supportUrl: string;
        /**
         * Application data deletion URL shown to users during OAuth2 consent.
         */
        dataDeletionUrl: string;
        /**
         * List of authorized redirect URIs. These URIs can be used to redirect users after they authenticate.
         */
        redirectUris: string[];
        /**
         * List of authorized post-logout redirect URIs for OpenID Connect RP-Initiated Logout. The logout endpoint only redirects users to URIs in this list after ending their session.
         */
        postLogoutRedirectUris: string[];
        /**
         * Whether the app is enabled or not.
         */
        enabled: boolean;
        /**
         * OAuth2 client type. `public` for SPAs, mobile, and native apps that cannot keep a client secret (PKCE required); `confidential` for server-side clients that authenticate with a client secret.
         */
        type: string;
        /**
         * Whether this client may use the OAuth2 Device Authorization Grant (RFC 8628).
         */
        deviceFlow: boolean;
        /**
         * ID of team that owns the application, if owned by team. Otherwise, user ID will be used.
         */
        teamId: string;
        /**
         * ID of user who owns the application, if owned by user. Otherwise, team ID will be used.
         */
        userId: string;
        /**
         * Scopes the application requests when installed on a team. Organization-level and project-level scopes only.
         */
        installationScopes: string[];
        /**
         * URL users are redirected to after creating or updating an installation of this application. Empty for no redirect.
         */
        installationRedirectUrl: string;
        /**
         * Number of teams that have installed this application plus users that have authorized it.
         */
        installs: number;
        /**
         * List of application secrets.
         */
        secrets: AppSecret[];
    };

    /**
     * AppSecret
     */
    export type AppSecret = {
        /**
         * Secret ID.
         */
        $id: string;
        /**
         * Secret creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Secret update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Application ID this secret belongs to.
         */
        appId: string;
        /**
         * Always empty. The application client secret is returned only once, in the response of the createSecret method.
         */
        secret: string;
        /**
         * Last few characters of the client secret, used to help identify it.
         */
        hint: string;
        /**
         * ID of the user who created the secret.
         */
        createdById: string;
        /**
         * Name of the user who created the secret.
         */
        createdByName: string;
        /**
         * Time the secret was last used for authentication in ISO 8601 format. Null if never used.
         */
        lastAccessedAt?: string | null;
    };

    /**
     * AppSecretPlaintext
     */
    export type AppSecretPlaintext = {
        /**
         * Secret ID.
         */
        $id: string;
        /**
         * Secret creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Secret update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Application ID this secret belongs to.
         */
        appId: string;
        /**
         * Application client secret. Returned only when the secret is created; subsequent reads always return an empty value.
         */
        secret: string;
        /**
         * Last few characters of the client secret, used to help identify it.
         */
        hint: string;
        /**
         * ID of the user who created the secret.
         */
        createdById: string;
        /**
         * Name of the user who created the secret.
         */
        createdByName: string;
        /**
         * Time the secret was last used for authentication in ISO 8601 format. Null if never used.
         */
        lastAccessedAt?: string | null;
    };

    /**
     * AppScope
     */
    export type AppScope = {
        /**
         * Scope value as requested by apps.
         */
        value: string;
        /**
         * Human-readable description of what the scope grants.
         */
        description: string;
        /**
         * What the scope grants access to. One of `account`, `project`, or `organization`. Only `project` and `organization` scopes are installable.
         */
        type: string;
        /**
         * Scope category, used to group scopes on consent and installation screens.
         */
        category: string;
        /**
         * Whether the scope is deprecated. Deprecated scopes can still be requested but should not be offered for new grants.
         */
        deprecated: boolean;
    };

    /**
     * AppInstallation
     */
    export type AppInstallation = {
        /**
         * Installation ID.
         */
        $id: string;
        /**
         * Installation creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Installation update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the installed application.
         */
        appId: string;
        /**
         * ID of the team the application is installed on.
         */
        teamId: string;
        /**
         * Scopes granted to the application. Snapshot of the application's installation scopes taken when the installation was created or last updated.
         */
        scopes: string[];
        /**
         * Authorization details granted to the application. Rich authorization request (RFC 9396) style entries; the Appwrite Console stores authorized project IDs here.
         */
        authorizationDetails: Record<string, any>[];
        /**
         * ID of the user who created the installation.
         */
        createdById: string;
        /**
         * Name of the user who created the installation.
         */
        createdByName: string;
        /**
         * Time an access token was last issued for the installation in ISO 8601 format. Null if never used.
         */
        lastAccessedAt?: string | null;
    };

    /**
     * AppKey
     */
    export type AppKey = {
        /**
         * App key ID.
         */
        $id: string;
        /**
         * App key creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * App key update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Application ID this app key belongs to.
         */
        appId: string;
        /**
         * App key secret.
         */
        secret: string;
        /**
         * Last few characters of the app key secret, used to help identify it.
         */
        hint: string;
        /**
         * ID of the user who created the app key.
         */
        createdById: string;
        /**
         * Name of the user who created the app key.
         */
        createdByName: string;
        /**
         * Time the app key was last used for authentication in ISO 8601 format. Null if never used.
         */
        lastAccessedAt?: string | null;
    };

    /**
     * OAuth2 Authorize
     */
    export type Oauth2Authorize = {
        /**
         * OAuth2 grant ID. Set when the user must give explicit consent; pass it to the approve or reject endpoint. Empty when a redirect URL is returned instead.
         */
        grantId: string;
        /**
         * URL the end user should be redirected to when the flow can complete without consent. Empty when consent is still required.
         */
        redirectUrl: string;
    };

    /**
     * OAuth2 Approve
     */
    export type Oauth2Approve = {
        /**
         * URL the end user should be redirected to after the grant is approved, carrying the authorization `code` and/or `id_token` along with the original `state`.
         */
        redirectUrl: string;
    };

    /**
     * OAuth2 Reject
     */
    export type Oauth2Reject = {
        /**
         * URL the end user should be redirected to after the grant is rejected, carrying an `access_denied` error.
         */
        redirectUrl: string;
    };

    /**
     * OAuth2 Grant
     */
    export type Oauth2Grant = {
        /**
         * Grant ID.
         */
        $id: string;
        /**
         * Grant creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Grant update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the user the grant belongs to.
         */
        userId: string;
        /**
         * ID of the OAuth2 client (app) the grant was requested for.
         */
        appId: string;
        /**
         * Requested OAuth2 scopes the user is being asked to consent to.
         */
        scopes: string[];
        /**
         * Requested RFC 8707 resource indicators the user is being asked to consent to.
         */
        resources: string[];
        /**
         * Requested authorization_details the user is being asked to consent to, as a JSON string. Each entry has a `type` plus project-defined fields.
         */
        authorizationDetails: string;
        /**
         * OIDC prompt directive the consent screen should honor. Space-separated list of: login, consent, select_account.
         */
        prompt: string;
        /**
         * Redirect URI the user will be sent to after the flow completes.
         */
        redirectUri: string;
        /**
         * Unix timestamp of when the user last authenticated.
         */
        authTime: number;
        /**
         * Grant expiration time in ISO 8601 format.
         */
        expire: string;
    };

    /**
     * OAuth2 Device Authorization
     */
    export type Oauth2DeviceAuthorization = {
        /**
         * Device verification code used by the client to poll the token endpoint.
         */
        device_code: string;
        /**
         * Short code the end user enters on the verification page.
         */
        user_code: string;
        /**
         * URL where the end user enters the user code.
         */
        verification_uri: string;
        /**
         * Verification URL with the user code prefilled as a query parameter.
         */
        verification_uri_complete: string;
        /**
         * Lifetime of the device code and user code in seconds.
         */
        expires_in: number;
        /**
         * Minimum polling interval for the token endpoint in seconds.
         */
        interval: number;
    };

    /**
     * OAuth2 PAR
     */
    export type Oauth2PAR = {
        /**
         * Authorization request handle to pass to the authorize endpoint.
         */
        request_uri: string;
        /**
         * Lifetime of the authorization request handle in seconds.
         */
        expires_in: number;
    };

    /**
     * OAuth2 Token
     */
    export type Oauth2Token = {
        /**
         * OAuth2 access token.
         */
        access_token: string;
        /**
         * OAuth2 token type.
         */
        token_type: string;
        /**
         * Access token lifetime in seconds.
         */
        expires_in: number;
        /**
         * OAuth2 refresh token.
         */
        refresh_token: string;
        /**
         * Space-separated scopes granted to the access token.
         */
        scope: string;
        /**
         * Granted RFC 9396 authorization details as a JSON string.
         */
        authorization_details?: string | null;
        /**
         * OpenID Connect ID token. Returned when the `openid` scope is granted.
         */
        id_token?: string | null;
    };

    /**
     * OAuth2 Introspection
     */
    export type Oauth2Introspection = {
        /**
         * Whether the token is currently active. An inactive token carries no other claims (RFC 7662).
         */
        active: boolean;
        /**
         * Kind of token that was introspected. Can be one of: `access_token` or `refresh_token`.
         */
        token_use?: string | null;
        /**
         * OAuth2 token type.
         */
        token_type?: string | null;
        /**
         * Space-separated scopes granted to the token.
         */
        scope?: string | null;
        /**
         * OAuth2 client ID the token was issued to.
         */
        client_id?: string | null;
        /**
         * ID of the user who authorized the token.
         */
        sub?: string | null;
        /**
         * Audiences the token is intended for. The first entry is the project API base URL; any further entries are the resource indicators requested at authorization time (RFC 8707).
         */
        aud?: string[] | null;
        /**
         * Issuer URL of the token.
         */
        iss?: string | null;
        /**
         * Expiration time as a Unix timestamp in seconds.
         */
        exp?: number | null;
        /**
         * Issued-at time as a Unix timestamp in seconds.
         */
        iat?: number | null;
        /**
         * Unique identifier of the token.
         */
        jti?: string | null;
        /**
         * Granted RFC 9396 authorization details, restricted to what the user can currently access.
         */
        authorization_details?: Record<string, any>[] | null;
    };

    /**
     * OAuth2 Consent
     */
    export type Oauth2Consent = {
        /**
         * Consent ID.
         */
        $id: string;
        /**
         * Consent creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Consent update date in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * ID of the user the consent belongs to.
         */
        userId: string;
        /**
         * ID of the registered app the consent was given to. Empty for URL-form (CIMD) clients.
         */
        appId: string;
        /**
         * Client ID metadata document URL of the client the consent was given to. Empty for registered apps.
         */
        cimdUrl: string;
        /**
         * OAuth2 scopes the user consented to.
         */
        scopes: string[];
        /**
         * RFC 8707 resource indicators the user consented to.
         */
        resources: string[];
        /**
         * Authorization details the user consented to, as a JSON string. Each entry has a `type` plus project-defined fields.
         */
        authorizationDetails: string;
        /**
         * Consent expiration time in ISO 8601 format. Empty when the consent has no token-bound expiry yet.
         */
        expire: string;
    };

    /**
     * OAuth2 Consent Token
     */
    export type Oauth2ConsentToken = {
        /**
         * Token family ID.
         */
        $id: string;
        /**
         * Token creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * Token update date in ISO 8601 format. Refreshing the token family updates this.
         */
        $updatedAt: string;
        /**
         * ID of the consent the token family was issued under.
         */
        consentId: string;
        /**
         * ID of the user the token family belongs to.
         */
        userId: string;
        /**
         * ID of the registered app the token family was issued to. Empty for URL-form (CIMD) clients.
         */
        appId: string;
        /**
         * Client ID metadata document URL of the client the token family was issued to. Empty for registered apps.
         */
        cimdUrl: string;
        /**
         * OAuth2 scopes granted on the token family.
         */
        scopes: string[];
        /**
         * RFC 8707 resource indicators granted on the token family.
         */
        resources: string[];
        /**
         * Authorization details granted on the token family, as a JSON string. Each entry has a `type` plus project-defined fields.
         */
        authorizationDetails: string;
        /**
         * Expiration time of the current access token of this family in ISO 8601 format.
         */
        expire: string;
    };

    /**
     * WafRuleBypass
     */
    export type WafRuleBypass = {
        /**
         * Rule ID.
         */
        $id: string;
        /**
         * WAF rule creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * WAF rule last update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Human friendly rule name.
         */
        name: string;
        /**
         * Optional description for the rule.
         */
        description: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Resource type the rule is scoped to.
         */
        resourceType: string;
        /**
         * Resource identifier. Empty for API-wide rules.
         */
        resourceId: string;
        /**
         * Action performed when the rule matches.
         */
        action: WafRuleAction;
        /**
         * Evaluation priority. Lower values execute earlier.
         */
        priority: number;
        /**
         * Whether the rule is active.
         */
        enabled: boolean;
        /**
         * List of conditions evaluated for this rule.
         */
        conditions: Record<string, any>[];
        /**
         * Action specific configuration.
         */
        config: object;
        /**
         * When the rule is active: mode, days, interval, anchor, startTime, endTime and timezone. Null when the rule is always active.
         */
        schedule?: object | null;
    };

    /**
     * WafRuleDeny
     */
    export type WafRuleDeny = {
        /**
         * Rule ID.
         */
        $id: string;
        /**
         * WAF rule creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * WAF rule last update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Human friendly rule name.
         */
        name: string;
        /**
         * Optional description for the rule.
         */
        description: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Resource type the rule is scoped to.
         */
        resourceType: string;
        /**
         * Resource identifier. Empty for API-wide rules.
         */
        resourceId: string;
        /**
         * Action performed when the rule matches.
         */
        action: WafRuleAction;
        /**
         * Evaluation priority. Lower values execute earlier.
         */
        priority: number;
        /**
         * Whether the rule is active.
         */
        enabled: boolean;
        /**
         * List of conditions evaluated for this rule.
         */
        conditions: Record<string, any>[];
        /**
         * Action specific configuration.
         */
        config: object;
        /**
         * When the rule is active: mode, days, interval, anchor, startTime, endTime and timezone. Null when the rule is always active.
         */
        schedule?: object | null;
    };

    /**
     * WafRuleChallenge
     */
    export type WafRuleChallenge = {
        /**
         * Rule ID.
         */
        $id: string;
        /**
         * WAF rule creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * WAF rule last update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Human friendly rule name.
         */
        name: string;
        /**
         * Optional description for the rule.
         */
        description: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Resource type the rule is scoped to.
         */
        resourceType: string;
        /**
         * Resource identifier. Empty for API-wide rules.
         */
        resourceId: string;
        /**
         * Action performed when the rule matches.
         */
        action: WafRuleAction;
        /**
         * Evaluation priority. Lower values execute earlier.
         */
        priority: number;
        /**
         * Whether the rule is active.
         */
        enabled: boolean;
        /**
         * List of conditions evaluated for this rule.
         */
        conditions: Record<string, any>[];
        /**
         * Action specific configuration.
         */
        config: object;
        /**
         * When the rule is active: mode, days, interval, anchor, startTime, endTime and timezone. Null when the rule is always active.
         */
        schedule?: object | null;
        /**
         * Challenge type enforced when the rule matches.
         */
        challengeType: string;
        /**
         * Challenge difficulty from 1 (easiest) to 5 (hardest) enforced when the rule matches.
         */
        difficulty: number;
        /**
         * Seconds a visitor stays cleared after passing the challenge before being challenged again.
         */
        ttl: number;
    };

    /**
     * WafRuleRateLimit
     */
    export type WafRuleRateLimit = {
        /**
         * Rule ID.
         */
        $id: string;
        /**
         * WAF rule creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * WAF rule last update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Human friendly rule name.
         */
        name: string;
        /**
         * Optional description for the rule.
         */
        description: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Resource type the rule is scoped to.
         */
        resourceType: string;
        /**
         * Resource identifier. Empty for API-wide rules.
         */
        resourceId: string;
        /**
         * Action performed when the rule matches.
         */
        action: WafRuleAction;
        /**
         * Evaluation priority. Lower values execute earlier.
         */
        priority: number;
        /**
         * Whether the rule is active.
         */
        enabled: boolean;
        /**
         * List of conditions evaluated for this rule.
         */
        conditions: Record<string, any>[];
        /**
         * Action specific configuration.
         */
        config: object;
        /**
         * When the rule is active: mode, days, interval, anchor, startTime, endTime and timezone. Null when the rule is always active.
         */
        schedule?: object | null;
        /**
         * Maximum number of matching requests allowed for the given interval.
         */
        limit: number;
        /**
         * Interval in seconds for the rate limit window.
         */
        interval: number;
        /**
         * Rate limit key: `ip` limits per client IP, `userId` limits per authenticated user.
         */
        key: string;
        /**
         * Rate limit strategy: `fixedWindow`, `slidingWindow`, or `tokenBucket`.
         */
        strategy: string;
        /**
         * Maximum burst capacity in tokens, applied by the `tokenBucket` strategy. The sustained refill rate is `limit / interval`. Defaults to `limit`.
         */
        maxBucketSize: number;
    };

    /**
     * WafRuleRedirect
     */
    export type WafRuleRedirect = {
        /**
         * Rule ID.
         */
        $id: string;
        /**
         * WAF rule creation time in ISO 8601 format.
         */
        $createdAt: string;
        /**
         * WAF rule last update time in ISO 8601 format.
         */
        $updatedAt: string;
        /**
         * Human friendly rule name.
         */
        name: string;
        /**
         * Optional description for the rule.
         */
        description: string;
        /**
         * Team ID.
         */
        teamId: string;
        /**
         * Project ID.
         */
        projectId: string;
        /**
         * Resource type the rule is scoped to.
         */
        resourceType: string;
        /**
         * Resource identifier. Empty for API-wide rules.
         */
        resourceId: string;
        /**
         * Action performed when the rule matches.
         */
        action: WafRuleAction;
        /**
         * Evaluation priority. Lower values execute earlier.
         */
        priority: number;
        /**
         * Whether the rule is active.
         */
        enabled: boolean;
        /**
         * List of conditions evaluated for this rule.
         */
        conditions: Record<string, any>[];
        /**
         * Action specific configuration.
         */
        config: object;
        /**
         * When the rule is active: mode, days, interval, anchor, startTime, endTime and timezone. Null when the rule is always active.
         */
        schedule?: object | null;
        /**
         * Target location for the redirect.
         */
        location: string;
        /**
         * HTTP status code used for the redirect.
         */
        statusCode: number;
    };

    /**
     * WAF rule list
     */
    export type WafRuleList = {
        /**
         * Total number of rules that matched your query.
         */
        total: number;
        /**
         * List of rules.
         */
        rules: (
            | Models.WafRuleBypass
            | Models.WafRuleDeny
            | Models.WafRuleChallenge
            | Models.WafRuleRateLimit
            | Models.WafRuleRedirect
        )[];
    };

    /**
     * OAuth2 Project
     */
    export type Oauth2Project = {
        /**
         * Project ID.
         */
        $id: string;
        /**
         * Region ID the project is deployed in.
         */
        region: string;
        /**
         * API endpoint of the region the project is deployed in. Empty when the region has no public hostname configured.
         */
        endpoint: string;
    };

    /**
     * OAuth2 Organization
     */
    export type Oauth2Organization = {
        /**
         * Organization ID.
         */
        $id: string;
    };

    /**
     * OAuth2 accessible projects list
     */
    export type Oauth2ProjectList = {
        /**
         * Total number of projects that matched your query.
         */
        total: number;
        /**
         * List of projects.
         */
        projects: Oauth2Project[];
    };

    /**
     * OAuth2 accessible organizations list
     */
    export type Oauth2OrganizationList = {
        /**
         * Total number of organizations that matched your query.
         */
        total: number;
        /**
         * List of organizations.
         */
        organizations: Oauth2Organization[];
    };

    /**
     * OAuth2 consents list
     */
    export type Oauth2ConsentList = {
        /**
         * Total number of consents that matched your query.
         */
        total: number;
        /**
         * List of consents.
         */
        consents: Oauth2Consent[];
    };

    /**
     * OAuth2 consent tokens list
     */
    export type Oauth2ConsentTokenList = {
        /**
         * Total number of tokens that matched your query.
         */
        total: number;
        /**
         * List of tokens.
         */
        tokens: Oauth2ConsentToken[];
    };

    /**
     * Activity event list
     */
    export type ActivityEventList = {
        /**
         * Total number of events that matched your query.
         */
        total: number;
        /**
         * List of events.
         */
        events: ActivityEvent[];
    };

    /**
     * Runtime log list
     */
    export type RuntimeLogList = {
        /**
         * Total number of logs that matched your query.
         */
        total: number;
        /**
         * List of logs.
         */
        logs: RuntimeLog[];
    };

    /**
     * Analytics properties list
     */
    export type AnalyticsPropertyList = {
        /**
         * Total number of properties that matched your query.
         */
        total: number;
        /**
         * List of properties.
         */
        properties: AnalyticsProperty[];
    };

    /**
     * Analytics annotations list
     */
    export type AnalyticsAnnotationList = {
        /**
         * Total number of annotations that matched your query.
         */
        total: number;
        /**
         * List of annotations.
         */
        annotations: AnalyticsAnnotation[];
    };

    /**
     * Analytics goals list
     */
    export type AnalyticsGoalList = {
        /**
         * Total number of goals that matched your query.
         */
        total: number;
        /**
         * List of goals.
         */
        goals: AnalyticsGoal[];
    };

    /**
     * Backup archive list
     */
    export type BackupArchiveList = {
        /**
         * Total number of archives that matched your query.
         */
        total: number;
        /**
         * List of archives.
         */
        archives: BackupArchive[];
    };

    /**
     * Backup policy list
     */
    export type BackupPolicyList = {
        /**
         * Total number of policies that matched your query.
         */
        total: number;
        /**
         * List of policies.
         */
        policies: BackupPolicy[];
    };

    /**
     * Backup restoration list
     */
    export type BackupRestorationList = {
        /**
         * Total number of restorations that matched your query.
         */
        total: number;
        /**
         * List of restorations.
         */
        restorations: BackupRestoration[];
    };

    /**
     * Sandboxes list
     */
    export type SandboxList = {
        /**
         * Total number of sandboxes that matched your query.
         */
        total: number;
        /**
         * List of sandboxes.
         */
        sandboxes: Sandbox[];
    };

    /**
     * Sandbox files list
     */
    export type SandboxFileList = {
        /**
         * Total number of files that matched your query.
         */
        total: number;
        /**
         * List of files.
         */
        files: SandboxFile[];
    };

    /**
     * Sandbox processes list
     */
    export type SandboxProcessList = {
        /**
         * Total number of processes that matched your query.
         */
        total: number;
        /**
         * List of processes.
         */
        processes: SandboxProcess[];
    };

    /**
     * Sandbox ports list
     */
    export type SandboxPortList = {
        /**
         * Total number of ports that matched your query.
         */
        total: number;
        /**
         * List of ports.
         */
        ports: SandboxPort[];
    };

    /**
     * Database Migrations List
     */
    export type DatabaseMigrationList = {
        /**
         * Total number of migrations that matched your query.
         */
        total: number;
        /**
         * List of migrations.
         */
        migrations: DatabaseMigration[];
    };

    /**
     * Dedicated databases list
     */
    export type DedicatedDatabaseList = {
        /**
         * Total number of databases that matched your query.
         */
        total: number;
        /**
         * List of databases.
         */
        databases: DedicatedDatabase[];
    };

    /**
     * DNS records list
     */
    export type DnsRecordsList = {
        /**
         * Total number of dnsRecords that matched your query.
         */
        total: number;
        /**
         * List of dnsRecords.
         */
        dnsRecords: DnsRecord[];
    };

    /**
     * Domain prices list
     */
    export type DomainPricesList = {
        /**
         * Total number of prices that matched your query.
         */
        total: number;
        /**
         * List of prices.
         */
        prices: DomainPrice[];
    };

    /**
     * Domains list
     */
    export type DomainsList = {
        /**
         * Total number of domains that matched your query.
         */
        total: number;
        /**
         * List of domains.
         */
        domains: Domain[];
    };

    /**
     * Apps list
     */
    export type AppsList = {
        /**
         * Total number of apps that matched your query.
         */
        total: number;
        /**
         * List of apps.
         */
        apps: App[];
    };

    /**
     * App secrets list
     */
    export type AppSecretList = {
        /**
         * Total number of secrets that matched your query.
         */
        total: number;
        /**
         * List of secrets.
         */
        secrets: AppSecret[];
    };

    /**
     * App scopes list
     */
    export type AppScopeList = {
        /**
         * Total number of scopes that matched your query.
         */
        total: number;
        /**
         * List of scopes.
         */
        scopes: AppScope[];
    };

    /**
     * App installations list
     */
    export type AppInstallationList = {
        /**
         * Total number of installations that matched your query.
         */
        total: number;
        /**
         * List of installations.
         */
        installations: AppInstallation[];
    };

    /**
     * App keys list
     */
    export type AppKeyList = {
        /**
         * Total number of keys that matched your query.
         */
        total: number;
        /**
         * List of keys.
         */
        keys: AppKey[];
    };
}
