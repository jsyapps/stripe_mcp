#!/usr/bin/env node
import 'dotenv/config';
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema, } from '@modelcontextprotocol/sdk/types.js';
import { StripeService } from './stripe.js';
const stripeService = new StripeService();
const server = new Server({
    name: 'stripe-mcp-server',
    version: '1.0.0',
}, {
    capabilities: {
        tools: {},
    },
});
server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
        tools: [
            // Payment Links
            {
                name: 'create_payment_link',
                description: 'Create a Stripe payment link for customers to pay',
                inputSchema: {
                    type: 'object',
                    properties: {
                        line_items: {
                            type: 'array',
                            description: 'Items to include in the payment link',
                            items: {
                                type: 'object',
                                properties: {
                                    price: {
                                        type: 'string',
                                        description: 'Existing price ID to use',
                                    },
                                    price_data: {
                                        type: 'object',
                                        description: 'Create a new price inline',
                                        properties: {
                                            currency: { type: 'string' },
                                            unit_amount: { type: 'number', description: 'Price in cents' },
                                            product_data: {
                                                type: 'object',
                                                properties: {
                                                    name: { type: 'string' },
                                                    description: { type: 'string' },
                                                },
                                                required: ['name'],
                                            },
                                        },
                                        required: ['currency', 'unit_amount', 'product_data'],
                                    },
                                    quantity: { type: 'number', description: 'Quantity of this item' },
                                },
                                required: ['quantity'],
                            },
                        },
                        billing_address_collection: {
                            type: 'string',
                            enum: ['auto', 'required'],
                            description: 'Whether to collect billing address',
                        },
                        allow_promotion_codes: {
                            type: 'boolean',
                            description: 'Allow customers to enter promotion codes',
                        },
                        metadata: {
                            type: 'object',
                            description: 'Additional metadata for the payment link',
                        },
                    },
                    required: ['line_items'],
                },
            },
            {
                name: 'list_payment_links',
                description: 'List existing payment links',
                inputSchema: {
                    type: 'object',
                    properties: {
                        limit: { type: 'number', description: 'Limit number of results' },
                    },
                },
            },
            {
                name: 'get_payment_link',
                description: 'Get details of a specific payment link',
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Payment link ID' },
                    },
                    required: ['id'],
                },
            },
            {
                name: 'update_payment_link',
                description: 'Update a payment link (activate/deactivate)',
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Payment link ID' },
                        active: { type: 'boolean', description: 'Whether the link is active' },
                        metadata: { type: 'object', description: 'Updated metadata' },
                    },
                    required: ['id'],
                },
            },
            // Payment Intents
            {
                name: 'create_payment_intent',
                description: 'Create a payment intent for processing payments',
                inputSchema: {
                    type: 'object',
                    properties: {
                        amount: { type: 'number', description: 'Amount in cents' },
                        currency: { type: 'string', description: 'Currency code (e.g., usd)' },
                        description: { type: 'string', description: 'Description of the payment' },
                        customer: { type: 'string', description: 'Customer ID' },
                        receipt_email: { type: 'string', description: 'Email for receipt' },
                        metadata: { type: 'object', description: 'Additional metadata' },
                    },
                    required: ['amount', 'currency'],
                },
            },
            {
                name: 'confirm_payment_intent',
                description: 'Confirm a payment intent',
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Payment intent ID' },
                        payment_method: { type: 'string', description: 'Payment method ID' },
                        return_url: { type: 'string', description: 'URL to return to after payment' },
                    },
                    required: ['id'],
                },
            },
            {
                name: 'get_payment_intent',
                description: 'Get payment intent details',
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Payment intent ID' },
                    },
                    required: ['id'],
                },
            },
            {
                name: 'list_payment_intents',
                description: 'List payment intents',
                inputSchema: {
                    type: 'object',
                    properties: {
                        customer: { type: 'string', description: 'Filter by customer ID' },
                        limit: { type: 'number', description: 'Limit number of results' },
                    },
                },
            },
            // Products
            {
                name: 'create_product',
                description: 'Create a product',
                inputSchema: {
                    type: 'object',
                    properties: {
                        name: { type: 'string', description: 'Product name' },
                        description: { type: 'string', description: 'Product description' },
                        metadata: { type: 'object', description: 'Additional metadata' },
                    },
                    required: ['name'],
                },
            },
            {
                name: 'list_products',
                description: 'List products',
                inputSchema: {
                    type: 'object',
                    properties: {
                        limit: { type: 'number', description: 'Limit number of results' },
                        active: { type: 'boolean', description: 'Filter by active status' },
                    },
                },
            },
            {
                name: 'get_product',
                description: 'Get product details',
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Product ID' },
                    },
                    required: ['id'],
                },
            },
            // Prices
            {
                name: 'create_price',
                description: 'Create a price for a product',
                inputSchema: {
                    type: 'object',
                    properties: {
                        currency: { type: 'string', description: 'Currency code' },
                        product: { type: 'string', description: 'Product ID' },
                        unit_amount: { type: 'number', description: 'Price in cents' },
                        recurring: {
                            type: 'object',
                            description: 'For subscription pricing',
                            properties: {
                                interval: { type: 'string', enum: ['day', 'week', 'month', 'year'] },
                                interval_count: { type: 'number' },
                            },
                            required: ['interval'],
                        },
                        metadata: { type: 'object', description: 'Additional metadata' },
                    },
                    required: ['currency', 'product'],
                },
            },
            {
                name: 'list_prices',
                description: 'List prices',
                inputSchema: {
                    type: 'object',
                    properties: {
                        product: { type: 'string', description: 'Filter by product ID' },
                        limit: { type: 'number', description: 'Limit number of results' },
                        active: { type: 'boolean', description: 'Filter by active status' },
                    },
                },
            },
            // Customers
            {
                name: 'create_customer',
                description: 'Create a customer',
                inputSchema: {
                    type: 'object',
                    properties: {
                        email: { type: 'string', description: 'Customer email' },
                        name: { type: 'string', description: 'Customer name' },
                        phone: { type: 'string', description: 'Customer phone' },
                        description: { type: 'string', description: 'Customer description' },
                        metadata: { type: 'object', description: 'Additional metadata' },
                    },
                },
            },
            {
                name: 'list_customers',
                description: 'List customers',
                inputSchema: {
                    type: 'object',
                    properties: {
                        email: { type: 'string', description: 'Filter by email' },
                        limit: { type: 'number', description: 'Limit number of results' },
                    },
                },
            },
            {
                name: 'get_customer',
                description: 'Get customer details',
                inputSchema: {
                    type: 'object',
                    properties: {
                        id: { type: 'string', description: 'Customer ID' },
                    },
                    required: ['id'],
                },
            },
            // Payment History
            {
                name: 'get_customer_payments',
                description: 'Get payment history for a customer',
                inputSchema: {
                    type: 'object',
                    properties: {
                        customer_id: { type: 'string', description: 'Customer ID' },
                        limit: { type: 'number', description: 'Limit number of results' },
                    },
                    required: ['customer_id'],
                },
            },
        ],
    };
});
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;
    if (!args) {
        throw new Error('Missing arguments');
    }
    const toolArgs = args;
    try {
        switch (name) {
            // Payment Links
            case 'create_payment_link': {
                const result = await stripeService.createPaymentLink(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'list_payment_links': {
                const result = await stripeService.listPaymentLinks(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'get_payment_link': {
                const result = await stripeService.getPaymentLink(toolArgs.id);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'update_payment_link': {
                const { id, ...updateData } = toolArgs;
                const result = await stripeService.updatePaymentLink(id, updateData);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            // Payment Intents
            case 'create_payment_intent': {
                const result = await stripeService.createPaymentIntent(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'confirm_payment_intent': {
                const { id, ...confirmData } = toolArgs;
                const result = await stripeService.confirmPaymentIntent(id, confirmData);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'get_payment_intent': {
                const result = await stripeService.getPaymentIntent(toolArgs.id);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'list_payment_intents': {
                const result = await stripeService.listPaymentIntents(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            // Products
            case 'create_product': {
                const result = await stripeService.createProduct(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'list_products': {
                const result = await stripeService.listProducts(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'get_product': {
                const result = await stripeService.getProduct(toolArgs.id);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            // Prices
            case 'create_price': {
                const result = await stripeService.createPrice(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'list_prices': {
                const result = await stripeService.listPrices(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            // Customers
            case 'create_customer': {
                const result = await stripeService.createCustomer(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'list_customers': {
                const result = await stripeService.listCustomers(toolArgs);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            case 'get_customer': {
                const result = await stripeService.getCustomer(toolArgs.id);
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            // Payment History
            case 'get_customer_payments': {
                const result = await stripeService.listCharges({ customer: toolArgs.customer_id, limit: toolArgs.limit });
                return {
                    content: [
                        {
                            type: 'text',
                            text: JSON.stringify(result, null, 2),
                        },
                    ],
                };
            }
            default:
                throw new Error(`Unknown tool: ${name}`);
        }
    }
    catch (error) {
        return {
            content: [
                {
                    type: 'text',
                    text: `Error: ${error instanceof Error ? error.message : String(error)}`,
                },
            ],
            isError: true,
        };
    }
});
async function main() {
    try {
        const transport = new StdioServerTransport();
        await server.connect(transport);
        console.error('Stripe MCP server started successfully');
    }
    catch (error) {
        console.error('Failed to start Stripe MCP server:', error);
        process.exit(1);
    }
}
main();
//# sourceMappingURL=index.js.map