import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { properties } from './properties';

export class Revnu implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Revnu',
		name: 'revnu',
		icon: { light: 'file:revnu.svg', dark: 'file:revnu.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Send tasks to your growth agent and read leads, results and review items',
		defaults: {
			name: 'Revnu',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'revnuApi', required: true }],
		requestDefaults: {
			baseURL: 'https://revnu.com/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties,
	};
}
