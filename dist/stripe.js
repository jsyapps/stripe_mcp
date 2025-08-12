import Stripe from 'stripe';
export class StripeService {
    stripe;
    constructor() {
        const apiKey = process.env.STRIPE_SECRET_KEY;
        if (!apiKey) {
            throw new Error('Missing STRIPE_SECRET_KEY environment variable');
        }
        console.error('Initializing Stripe with API key ending in:', apiKey.slice(-4));
        this.stripe = new Stripe(apiKey, {
            apiVersion: '2025-02-24.acacia',
        });
    }
    // Payment Links
    async createPaymentLink(params) {
        return await this.stripe.paymentLinks.create(params);
    }
    async listPaymentLinks(params) {
        return await this.stripe.paymentLinks.list(params);
    }
    async getPaymentLink(id) {
        return await this.stripe.paymentLinks.retrieve(id);
    }
    async updatePaymentLink(id, params) {
        return await this.stripe.paymentLinks.update(id, params);
    }
    // Payment Intents
    async createPaymentIntent(params) {
        return await this.stripe.paymentIntents.create(params);
    }
    async confirmPaymentIntent(id, params) {
        return await this.stripe.paymentIntents.confirm(id, params);
    }
    async getPaymentIntent(id) {
        return await this.stripe.paymentIntents.retrieve(id);
    }
    async listPaymentIntents(params) {
        return await this.stripe.paymentIntents.list(params);
    }
    // Products
    async createProduct(params) {
        return await this.stripe.products.create(params);
    }
    async listProducts(params) {
        return await this.stripe.products.list(params);
    }
    async getProduct(id) {
        return await this.stripe.products.retrieve(id);
    }
    async updateProduct(id, params) {
        return await this.stripe.products.update(id, params);
    }
    // Prices
    async createPrice(params) {
        return await this.stripe.prices.create(params);
    }
    async listPrices(params) {
        return await this.stripe.prices.list(params);
    }
    async getPrice(id) {
        return await this.stripe.prices.retrieve(id);
    }
    async updatePrice(id, params) {
        return await this.stripe.prices.update(id, params);
    }
    // Customers
    async createCustomer(params) {
        return await this.stripe.customers.create(params);
    }
    async listCustomers(params) {
        return await this.stripe.customers.list(params);
    }
    async getCustomer(id) {
        return await this.stripe.customers.retrieve(id);
    }
    async updateCustomer(id, params) {
        return await this.stripe.customers.update(id, params);
    }
    // Charges (for payment history)
    async listCharges(params) {
        return await this.stripe.charges.list(params);
    }
    async getCharge(id) {
        return await this.stripe.charges.retrieve(id);
    }
}
//# sourceMappingURL=stripe.js.map