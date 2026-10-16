import type { INodeProperties } from 'n8n-workflow';

export const properties: INodeProperties[] = [
	{
		displayName: 'Resource',
		name: 'resource',
		type: 'options',
		noDataExpression: true,
		options: [
			{ name: 'Account', value: 'account' },
			{ name: 'Lead', value: 'lead' },
			{ name: 'Message', value: 'message' },
			{ name: 'Result', value: 'results' },
			{ name: 'Review', value: 'review' },
			{ name: 'Workflow', value: 'workflow' },
		],
		default: 'message',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['account'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get account',
				description: 'Get the connected account and token scopes',
				routing: {
					request: { method: 'GET', url: '/me' },
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'me' } }] },
				},
			},
		],
		default: 'get',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['message'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a message',
				description: 'Get a message status and the agent replies',
				routing: {
					request: {
						method: 'GET',
						url: '=/agent/messages/{{encodeURIComponent($parameter.requestId)}}',
					},
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'message' } }] },
				},
			},
			{
				name: 'Send',
				value: 'send',
				action: 'Send a message',
				description: 'Queue a task without interrupting current work',
				routing: {
					request: { method: 'POST', url: '/agent/messages', body: { queue: true } },
				},
			},
		],
		default: 'send',
	},
	{
		displayName: 'Message',
		name: 'text',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		displayOptions: { show: { resource: ['message'], operation: ['send'] } },
		description:
			'Task or message for the agent, up to 4,000 characters. Requires agent:message scope.',
		routing: { send: { type: 'body', property: 'text' } },
	},
	{
		displayName: 'Request ID',
		name: 'requestId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['message'], operation: ['get'] } },
		description: 'Request ID returned by Send Message. Requires agent:message scope.',
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		default: {},
		placeholder: 'Add Field',
		displayOptions: { show: { resource: ['message'], operation: ['send'] } },
		options: [
			{
				displayName: 'Client Request ID',
				name: 'clientRequestId',
				type: 'string',
				default: '',
				description:
					'Stable source event ID to prevent duplicate messages on retries. Up to 128 letters, digits, underscores, periods, colons or hyphens.',
				routing: { send: { type: 'body', property: 'clientRequestId' } },
			},
		],
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['lead'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get a lead',
				description: 'Get a lead and its contacts',
				routing: {
					request: { method: 'GET', url: '=/leads/{{encodeURIComponent($parameter.leadId)}}' },
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many leads',
				description: 'Get leads, newest first',
				routing: {
					request: { method: 'GET', url: '/leads', qs: { limit: 100 } },
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'leads' } }] },
				},
			},
		],
		default: 'getAll',
	},
	{
		displayName: 'Lead ID',
		name: 'leadId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['lead'], operation: ['get'] } },
		description: 'ID of the lead. Requires leads:read scope.',
	},
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		displayOptions: { show: { resource: ['lead'], operation: ['getAll'] } },
		description: 'Whether to return all results or only up to a given limit',
		routing: {
			send: { paginate: '={{$value}}' },
			operations: {
				pagination: {
					type: 'generic',
					properties: {
						continue: '={{ !!$response.body.nextCursor }}',
						request: { qs: { cursor: '={{$response.body.nextCursor}}' } },
					},
				},
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		default: 50,
		typeOptions: { minValue: 1, maxValue: 100 },
		displayOptions: { show: { resource: ['lead'], operation: ['getAll'], returnAll: [false] } },
		description: 'Max number of results to return',
		routing: { send: { type: 'query', property: 'limit' }, output: { maxResults: '={{$value}}' } },
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		default: {},
		placeholder: 'Add Filter',
		displayOptions: { show: { resource: ['lead'], operation: ['getAll'] } },
		options: [
			{
				displayName: 'Status',
				name: 'status',
				type: 'string',
				default: '',
				description: 'Filter by lead status, for example replied. Requires leads:read scope.',
				routing: { send: { type: 'query', property: 'status' } },
			},
		],
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['results'] } },
		options: [
			{
				name: 'Get',
				value: 'get',
				action: 'Get results',
				description: 'Get the growth scoreboard for the last 24 hours',
				routing: {
					request: { method: 'GET', url: '/results' },
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'results' } }] },
				},
			},
		],
		default: 'get',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['review'] } },
		options: [
			{
				name: 'Get Queue',
				value: 'getQueue',
				action: 'Get the review queue',
				description: 'Get up to 100 pending review items. Requires review:read scope.',
				routing: {
					request: { method: 'GET', url: '/review', qs: { status: 'pending', limit: 100 } },
					output: { postReceive: [{ type: 'rootProperty', properties: { property: 'items' } }] },
				},
			},
		],
		default: 'getQueue',
	},
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['workflow'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many workflows',
				description: 'Get recurring workflows and schedules. Requires results:read scope.',
				routing: {
					request: { method: 'GET', url: '/workflows' },
					output: {
						postReceive: [{ type: 'rootProperty', properties: { property: 'workflows' } }],
					},
				},
			},
		],
		default: 'getAll',
	},
];
