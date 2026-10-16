import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

export class RevnuApi implements ICredentialType {
	name = 'revnuApi';

	displayName = 'Revnu API';

	icon: Icon = { light: 'file:../nodes/Revnu/revnu.svg', dark: 'file:../nodes/Revnu/revnu.svg' };

	documentationUrl = 'https://revnu.com/docs/authentication';

	properties: INodeProperties[] = [
		{
			displayName: 'API Token',
			name: 'accessToken',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Create a personal token in Revnu Settings → Developers with only the scopes your workflow needs',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.accessToken}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://revnu.com/api/v1',
			url: '/me',
			method: 'GET',
		},
	};
}
