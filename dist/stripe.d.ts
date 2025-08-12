import Stripe from 'stripe';
export declare class StripeService {
    private stripe;
    constructor();
    createPaymentLink(params: Stripe.PaymentLinkCreateParams): Promise<Stripe.Response<Stripe.PaymentLink>>;
    listPaymentLinks(params?: {
        limit?: number;
        starting_after?: string;
        ending_before?: string;
    }): Promise<Stripe.Response<Stripe.ApiList<Stripe.PaymentLink>>>;
    getPaymentLink(id: string): Promise<Stripe.Response<Stripe.PaymentLink>>;
    updatePaymentLink(id: string, params: {
        active?: boolean;
        metadata?: Record<string, string>;
    }): Promise<Stripe.Response<Stripe.PaymentLink>>;
    createPaymentIntent(params: Stripe.PaymentIntentCreateParams): Promise<Stripe.Response<Stripe.PaymentIntent>>;
    confirmPaymentIntent(id: string, params?: Stripe.PaymentIntentConfirmParams): Promise<Stripe.Response<Stripe.PaymentIntent>>;
    getPaymentIntent(id: string): Promise<Stripe.Response<Stripe.PaymentIntent>>;
    listPaymentIntents(params?: {
        customer?: string;
        limit?: number;
        starting_after?: string;
        ending_before?: string;
    }): Promise<Stripe.Response<Stripe.ApiList<Stripe.PaymentIntent>>>;
    createProduct(params: Stripe.ProductCreateParams): Promise<Stripe.Response<Stripe.Product>>;
    listProducts(params?: {
        limit?: number;
        starting_after?: string;
        ending_before?: string;
        active?: boolean;
    }): Promise<Stripe.Response<Stripe.ApiList<Stripe.Product>>>;
    getProduct(id: string): Promise<Stripe.Response<Stripe.Product>>;
    updateProduct(id: string, params: {
        name?: string;
        description?: string;
        active?: boolean;
        metadata?: Record<string, string>;
    }): Promise<Stripe.Response<Stripe.Product>>;
    createPrice(params: Stripe.PriceCreateParams): Promise<Stripe.Response<Stripe.Price>>;
    listPrices(params?: {
        product?: string;
        limit?: number;
        starting_after?: string;
        ending_before?: string;
        active?: boolean;
    }): Promise<Stripe.Response<Stripe.ApiList<Stripe.Price>>>;
    getPrice(id: string): Promise<Stripe.Response<Stripe.Price>>;
    updatePrice(id: string, params: {
        active?: boolean;
        metadata?: Record<string, string>;
    }): Promise<Stripe.Response<Stripe.Price>>;
    createCustomer(params: Stripe.CustomerCreateParams): Promise<Stripe.Response<Stripe.Customer>>;
    listCustomers(params?: {
        email?: string;
        limit?: number;
        starting_after?: string;
        ending_before?: string;
    }): Promise<Stripe.Response<Stripe.ApiList<Stripe.Customer>>>;
    getCustomer(id: string): Promise<Stripe.Response<Stripe.Customer | Stripe.DeletedCustomer>>;
    updateCustomer(id: string, params: {
        email?: string;
        name?: string;
        phone?: string;
        description?: string;
        metadata?: Record<string, string>;
    }): Promise<Stripe.Response<Stripe.Customer>>;
    listCharges(params?: {
        customer?: string;
        payment_intent?: string;
        limit?: number;
        starting_after?: string;
        ending_before?: string;
    }): Promise<Stripe.Response<Stripe.ApiList<Stripe.Charge>>>;
    getCharge(id: string): Promise<Stripe.Response<Stripe.Charge>>;
}
//# sourceMappingURL=stripe.d.ts.map