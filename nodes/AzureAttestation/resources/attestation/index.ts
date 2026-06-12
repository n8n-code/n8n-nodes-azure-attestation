import type { INodeProperties } from 'n8n-workflow';

export const attestationDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Attestation"
					]
				}
			},
			"options": [
				{
					"name": "Metadata Configuration Get",
					"value": "Metadata Configuration Get",
					"action": "Retrieves the OpenID Configuration data for the Azure Attestation Service",
					"description": "Retrieves metadata about the attestation signing keys in use by the  attestation service",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/.well-known/openid-configuration"
						}
					}
				},
				{
					"name": "Certs Get",
					"value": "Certs Get",
					"action": "Retrieves the OpenID Configuration data for the Azure Attestation Service",
					"description": "Retrieves attestation signing keys in use by the attestation service",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/certs"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /.well-known/openid-configuration",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attestation"
					],
					"operation": [
						"Metadata Configuration Get"
					]
				}
			}
		},
		{
			"displayName": "GET /certs",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Attestation"
					],
					"operation": [
						"Certs Get"
					]
				}
			}
		},
];
