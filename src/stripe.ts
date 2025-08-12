import Stripe from 'stripe';

export class StripeService {
  private stripe: Stripe;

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
  async createPaymentLink(params: Stripe.PaymentLinkCreateParams) {
    return await this.stripe.paymentLinks.create(params);
  }

  async listPaymentLinks(params?: {
    limit?: number;
    starting_after?: string;
    ending_before?: string;
  }) {
    return await this.stripe.paymentLinks.list(params);
  }

  async getPaymentLink(id: string) {
    return await this.stripe.paymentLinks.retrieve(id);
  }

  async updatePaymentLink(id: string, params: {
    active?: boolean;
    metadata?: Record<string, string>;
  }) {
    return await this.stripe.paymentLinks.update(id, params);
  }

  // Payment Intents
  async createPaymentIntent(params: Stripe.PaymentIntentCreateParams) {
    return await this.stripe.paymentIntents.create(params);
  }

  async confirmPaymentIntent(id: string, params?: Stripe.PaymentIntentConfirmParams) {
    return await this.stripe.paymentIntents.confirm(id, params);
  }

  async getPaymentIntent(id: string) {
    return await this.stripe.paymentIntents.retrieve(id);
  }

  async listPaymentIntents(params?: {
    customer?: string;
    limit?: number;
    starting_after?: string;
    ending_before?: string;
  }) {
    return await this.stripe.paymentIntents.list(params);
  }

  // Products
  async createProduct(params: Stripe.ProductCreateParams) {
    return await this.stripe.products.create(params);
  }

  async listProducts(params?: {
    limit?: number;
    starting_after?: string;
    ending_before?: string;
    active?: boolean;
  }) {
    return await this.stripe.products.list(params);
  }

  async getProduct(id: string) {
    return await this.stripe.products.retrieve(id);
  }

  async updateProduct(id: string, params: {
    name?: string;
    description?: string;
    active?: boolean;
    metadata?: Record<string, string>;
  }) {
    return await this.stripe.products.update(id, params);
  }

  // Prices
  async createPrice(params: Stripe.PriceCreateParams) {
    return await this.stripe.prices.create(params);
  }

  async listPrices(params?: {
    product?: string;
    limit?: number;
    starting_after?: string;
    ending_before?: string;
    active?: boolean;
  }) {
    return await this.stripe.prices.list(params);
  }

  async getPrice(id: string) {
    return await this.stripe.prices.retrieve(id);
  }

  async updatePrice(id: string, params: {
    active?: boolean;
    metadata?: Record<string, string>;
  }) {
    return await this.stripe.prices.update(id, params);
  }

  // Customers
  async createCustomer(params: Stripe.CustomerCreateParams) {
    return await this.stripe.customers.create(params);
  }

  async listCustomers(params?: {
    email?: string;
    limit?: number;
    starting_after?: string;
    ending_before?: string;
  }) {
    return await this.stripe.customers.list(params);
  }

  async getCustomer(id: string) {
    return await this.stripe.customers.retrieve(id);
  }

  async updateCustomer(id: string, params: {
    email?: string;
    name?: string;
    phone?: string;
    description?: string;
    metadata?: Record<string, string>;
  }) {
    return await this.stripe.customers.update(id, params);
  }

  // Charges (for payment history)
  async listCharges(params?: {
    customer?: string;
    payment_intent?: string;
    limit?: number;
    starting_after?: string;
    ending_before?: string;
  }) {
    return await this.stripe.charges.list(params);
  }

  async getCharge(id: string) {
    return await this.stripe.charges.retrieve(id);
  }
}