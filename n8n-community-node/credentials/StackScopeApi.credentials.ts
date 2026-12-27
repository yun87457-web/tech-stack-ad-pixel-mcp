import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
	Icon,
} from 'n8n-workflow';

const RAPIDAPI_HOST = 'website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com';

export class StackScopeApi implements ICredentialType {
	name = 'stackScopeApi';

	displayName = 'Tech Stack & Ad Pixels (StackScope) API';

	icon: Icon = { light: 'file:stackscope.svg', dark: 'file:stackscope.dark.svg' };

	documentationUrl =
		'https://rapidapi.com/HYunLe/api/website-tech-stack-ad-pixels-and-saas-detector';

	properties: INodeProperties[] = [
		{
			displayName: 'RapidAPI Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Your RapidAPI key subscribed to Tech Stack & Ad Pixels (StackScope). The free plan includes monthly trial calls.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'x-rapidapi-key': '={{$credentials.apiKey}}',
				'x-rapidapi-host': RAPIDAPI_HOST,
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: `https://${RAPIDAPI_HOST}`,
			url: '/scan',
			method: 'GET',
			qs: {
				domain: 'stripe.com',
				skipHttp: true,
			},
		},
	};
}
