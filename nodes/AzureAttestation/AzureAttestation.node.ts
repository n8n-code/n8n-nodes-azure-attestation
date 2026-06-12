import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { attestationDescription } from './resources/attestation';

export class AzureAttestation implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Attestation',
                name: 'N8nDevAzureAttestation',
                icon: { light: 'file:./azure-attestation.png', dark: 'file:./azure-attestation.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Interface for per-tenant enclave service.',
                defaults: { name: 'Azure Attestation' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureAttestationApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Attestation",
					"value": "Attestation",
					"description": ""
				}
			],
			"default": ""
		},
		...attestationDescription
                ],
        };
}
