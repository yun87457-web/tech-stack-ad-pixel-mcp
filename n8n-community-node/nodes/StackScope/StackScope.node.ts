import type {
	IDataObject,
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';
import { NodeConnectionTypes, NodeOperationError } from 'n8n-workflow';

const RAPIDAPI_HOST = 'website-tech-stack-ad-pixels-and-saas-detector.p.rapidapi.com';
const BASE_URL = `https://${RAPIDAPI_HOST}`;

function parseList(value: unknown): string[] {
	if (typeof value !== 'string') return [];
	return value
		.split(',')
		.map((item) => item.trim())
		.filter((item) => item.length > 0);
}

function formatErrorMessage(error: unknown): string {
	const err = error as { httpCode?: number | string; message?: string };
	const code = Number(err?.httpCode);
	if (code === 401 || code === 403) {
		return 'Authentication failed. Check your RapidAPI key and active subscription to Tech Stack & Ad Pixels (StackScope).';
	}
	if (code === 429) {
		return 'Rate limit or monthly quota reached on RapidAPI. Wait briefly or upgrade your plan.';
	}
	return err?.message || 'Tech Stack & Ad Pixels (StackScope) request failed';
}

export class StackScope implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Tech Stack & Ad Pixels (StackScope)',
		name: 'stackScope',
		icon: { light: 'file:stackscope.svg', dark: 'file:stackscope.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"]}}',
		description:
			'Detect website tech stacks, unpacked GTM ad pixels, ads.txt sellers, and DNS-verified SaaS tools',
		defaults: {
			name: 'Tech Stack & Ad Pixels (StackScope)',
		},
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [
			{
				name: 'stackScopeApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				options: [
					{
						name: 'Scan Domains',
						value: 'scan',
						action: 'Scan domains for tech stack and ad pixels',
						description: 'Batch detect tech stacks, GTM pixels, ads.txt, and DNS SaaS tools',
					},
				],
				default: 'scan',
			},
			{
				displayName: 'Domains',
				name: 'domains',
				type: 'string',
				default: 'posthog.com, stripe.com',
				required: true,
				description: 'Comma-separated domains to scan (up to 10)',
				displayOptions: {
					show: {
						operation: ['scan'],
					},
				},
			},
			{
				displayName: 'Additional Fields',
				name: 'scanOptions',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: {
					show: {
						operation: ['scan'],
					},
				},
				options: [
					{
						displayName: 'Check ads.txt',
						name: 'checkAdsTxt',
						type: 'boolean',
						default: false,
						description: 'Whether to fetch and parse /ads.txt authorized seller entries',
					},
					{
						displayName: 'Check DNS Records',
						name: 'checkDns',
						type: 'boolean',
						default: true,
						description: 'Whether to detect SaaS vendors via MX, SPF, and TXT DNS records',
					},
					{
						displayName: 'Dedupe by Final Domain',
						name: 'dedupeByFinalDomain',
						type: 'boolean',
						default: false,
						description: 'Whether to deduplicate domains that redirect to the same canonical host',
					},
					{
						displayName: 'Max Results',
						name: 'maxResults',
						type: 'number',
						default: 0,
						description: 'Optional cap on returned domains (0 returns all scanned)',
					},
					{
						displayName: 'Must Have All',
						name: 'mustHaveAll',
						type: 'string',
						default: '',
						description: 'Optional comma-separated technologies that must all match',
					},
					{
						displayName: 'Must Have Any',
						name: 'mustHaveAny',
						type: 'string',
						default: '',
						description: 'Optional comma-separated technologies where at least one must match',
					},
					{
						displayName: 'Must Not Have',
						name: 'mustNotHave',
						type: 'string',
						default: '',
						description: 'Optional comma-separated technologies to exclude',
					},
					{
						displayName: 'Only With Ad Pixels',
						name: 'onlyWithAdPixels',
						type: 'boolean',
						default: false,
						description: 'Whether to return only domains running detected ad pixels',
					},
					{
						displayName: 'Skip HTTP Fetch',
						name: 'skipHttp',
						type: 'boolean',
						default: false,
						description: 'Whether to run DNS-only detection without fetching HTML',
					},
					{
						displayName: 'Unpack GTM Containers',
						name: 'unpackGtm',
						type: 'boolean',
						default: true,
						description: 'Whether to inspect Google Tag Manager containers for hidden pixels',
					},
				],
			},
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				const operation = this.getNodeParameter('operation', i) as string;
				if (operation !== 'scan') {
					throw new NodeOperationError(this.getNode(), `Unsupported operation: ${operation}`, {
						itemIndex: i,
					});
				}

				const opts = this.getNodeParameter('scanOptions', i, {}) as IDataObject;
				const body: IDataObject = {
					domains: parseList(this.getNodeParameter('domains', i) as string),
					unpackGtm: opts.unpackGtm ?? true,
					checkDns: opts.checkDns ?? true,
					skipHttp: opts.skipHttp ?? false,
					checkAdsTxt: opts.checkAdsTxt ?? false,
					onlyWithAdPixels: opts.onlyWithAdPixels ?? false,
					dedupeByFinalDomain: opts.dedupeByFinalDomain ?? false,
				};

				const mustHaveAny = parseList(opts.mustHaveAny);
				const mustHaveAll = parseList(opts.mustHaveAll);
				const mustNotHave = parseList(opts.mustNotHave);
				const maxResults = Number(opts.maxResults ?? 0);

				if (mustHaveAny.length > 0) body.mustHaveAny = mustHaveAny;
				if (mustHaveAll.length > 0) body.mustHaveAll = mustHaveAll;
				if (mustNotHave.length > 0) body.mustNotHave = mustNotHave;
				if (maxResults > 0) body.maxResults = maxResults;

				const response = (await this.helpers.httpRequestWithAuthentication.call(
					this,
					'stackScopeApi',
					{
						method: 'POST',
						url: `${BASE_URL}/scan`,
						body,
						headers: {
							'x-rapidapi-host': RAPIDAPI_HOST,
							'Content-Type': 'application/json',
						},
						json: true,
					},
				)) as IDataObject | IDataObject[];

				const executionData = this.helpers.constructExecutionMetaData(
					this.helpers.returnJsonArray(response),
					{ itemData: { item: i } },
				);
				returnData.push(...executionData);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({
						json: { error: formatErrorMessage(error) },
						pairedItem: { item: i },
					});
					continue;
				}
				throw new NodeOperationError(this.getNode(), formatErrorMessage(error), {
					itemIndex: i,
				});
			}
		}

		return [returnData];
	}
}
