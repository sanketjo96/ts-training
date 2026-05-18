/**
 * 03-type-guards.ts
 * Advanced — Type Guards
 *
 * Covers: built-in guards, type predicates, assertion functions,
 *         class guards, discriminant guards, composing guards,
 *         real world patterns
 * Interview angles included inline
 */

// ============================================================
// BASE TYPES — used throughout
// ============================================================

interface ScoopOrder {
    kind: "scoop";
    flavor: string;
    scoops: number;
}

interface ShakeOrder {
    kind: "shake";
    flavor: string;
    milkType: "oat" | "almond" | "whole";
}

interface SundaeOrder {
    kind: "sundae";
    flavor: string;
    toppings: string[];
    hasFudge: boolean;
}

type IceCreamOrder = ScoopOrder | ShakeOrder | SundaeOrder;


// ============================================================
// BUILT IN GUARDS — typeof, instanceof, in
// ============================================================

// typeof
function formatPrice(price: string | number): string {
    if (typeof price === "string") {
        return price; // string here
    }
    return `$${price.toFixed(2)}`; // number here
}


// instanceof — class instances
class NetworkError extends Error {
    constructor(
        message: string,
        public statusCode: number
    ) {
        super(message);
    }
}

class ValidationError extends Error {
    constructor(
        message: string,
        public field: string
    ) {
        super(message);
    }
}

function handleError(error: unknown): string {
    if (error instanceof NetworkError) {
        return `Network ${error.statusCode}: ${error.message}`;
    }
    if (error instanceof ValidationError) {
        return `Validation on ${error.field}: ${error.message}`;
    }
    if (error instanceof Error) {
        return `Error: ${error.message}`;
    }
    return "Unknown error";
}


// in — check if property exists on object
function describeOrder(order: IceCreamOrder): string {
    if ("scoops" in order) {
        return `${order.scoops} scoops`; // ScoopOrder
    }
    if ("milkType" in order) {
        return `${order.milkType} milk`; // ShakeOrder
    }
    return order.toppings.join(", "); // SundaeOrder
}


// ============================================================
// TYPE PREDICATES — val is T
// ============================================================

const isScoopOrder = (order: IceCreamOrder): order is ScoopOrder => {
    return order.kind === 'scoop'
}


const main = (sampleorder: IceCreamOrder) => {
    if (isScoopOrder(sampleorder)) {
        console.log(sampleorder.scoops) // type narrowed here inside conditional block to ScoopOrder
    }

    // sampleorder.scoops // error here, as it does not narrowed here to scooporder
}


// ============================================================
// ASSERTION FUNCTIONS — asserts val is T
// ============================================================

function assertScoopOrder(order: IceCreamOrder): asserts order is ScoopOrder {
    if (order.kind !== "scoop") {
        throw new Error(`Expected scoop order, got ${order.kind}`);
    }
}

const main1 = (sampleorder: IceCreamOrder) => {
    assertScoopOrder(sampleorder)

    sampleorder.scoops // type narrowed from this point onwards to ScoopOrders
}


// Type predicate vs assertion function — when to use which?
// -> Predicate: order is ScoopOrder - when we need type narrowing within a conditional block
// -> Assertion: ssert order is ScoopOrder - throws on failure — use when we want 
// to guarantee type after the function call, and handle failure with try/catch or let it bubble up


// Real life usecase, gurd API response

type APIResponse<T> = {
    data: T,
    status: number
}

const isValidAPIOrderResponse = <T>(
    data: unknown,
    validator: (response: unknown) => response is T
): data is APIResponse<T> => {
    if (typeof data !== "object" || data === null) return false
    if (!("data" in data) || !("status" in data)) return false

    return validator((data as APIResponse<T>).data);
}

const isValidOrderResponse = (response: unknown): response is IceCreamOrder => {
    if (typeof response !== "object" || response === null) return false
    if (!("kind" in response)) return false

    const kind = (response as { kind: unknown }).kind;
    return kind === "scoop" || kind === "shake" || kind === "sundae";
}


const rawResponse: unknown = {
    data: { kind: "scoop", flavor: "chocolate", scoops: 2 },
    status: 200,
};


if (isValidAPIOrderResponse(rawResponse, isValidOrderResponse)) {
    console.log(rawResponse.data.kind) // type narrowed to IceCreamOrder here
}