/**
 * 02-advanced-utilities.ts
 * Advanced — Advanced Utility Types
 *
 * Covers: ReturnType, Parameters, Extract, Exclude,
 *         implementing utilities from scratch
 */

// ============================================================
// BASE TYPES — used throughout this file
// ============================================================


// keyof - returns union types of keys inside object
// extends - to enforce and narrow down the type

interface IceCreamOrder {
    orderId: string;
    flavor: string;
    scoops: number;
    topping?: string;
    status: "pending" | "preparing" | "delivered" | "cancelled";
}

interface User {
    userId: string;
    name: string;
    email: string;
}

// ============================================================
// RETURNTYPE<F> — extract return type of a function
// ============================================================

function fetchOrder(id: string): IceCreamOrder {
    return { orderId: id, flavor: "chocolate", scoops: 2, status: "pending" };
}

// Just demo what typeof resolves to
type typeOfFETCHOrderFun = typeof fetchOrder

type ReturnTypeOfFetchOrder = ReturnType<typeof fetchOrder>


// ============================================================
// PARAMETERS<F> — extract parameter  type of a function
// ============================================================

function placeOrder(
    flavor: string,
    scoops: number,
    topping: string
): IceCreamOrder {
    return { orderId: "ORD-001", flavor, scoops, topping, status: "pending" };
}

type ParamsTypeOfFetchOrder = Parameters<typeof placeOrder>

// Usage of Parameters and ReturnType

// Scenario — you're building a logging middleware layer over an API service
// You don't own this — it's from a third party SDK or colleague's code
// You cannot change its signature
const orderService = {
    placeOrder: (
        flavor: string,
        scoops: number,
        topping?: string
    ): { orderId: string; total: number } => {
        return { orderId: "ORD-001", total: scoops * 3 };
    },
};

type PlaceOrderParams = Parameters<typeof orderService.placeOrder>
type PlaceOrderReturns = ReturnType<typeof orderService.placeOrder>

const loggedPlaceOrder = (...args: PlaceOrderParams): PlaceOrderReturns => {
    console.log('log start')
    return orderService.placeOrder(...args)
    console.log('order end')
}

// ============================================================
// EXTRACT<T, U> — keep members assignable to U
// its a pick for union types
// ============================================================

type OrderUnion =
    | { kind: "scoop"; scoops: number }
    | { kind: "shake"; milkType: string }
    | { kind: "sundae"; toppings: string[] };

type ShakeType = Extract<OrderUnion, { kind: "shake" }>

// ============================================================
// Exclude <T, U> — remove members assignable to U
// its a omit for union types
// ============================================================
type ShakeAndScoopType = Exclude<OrderUnion, { kind: "sundae" }>




// ============================================================
// IMPLEMENTING UTILITIES FROM SCRATCH — interview favourite
// ============================================================


// Implement Partial

type myPartial<T> = {
    [K in keyof T]?: T[K]
}

type myRequired<T> = {
    [K in keyof T]-?: T[K]
}

type myPick<T, K extends keyof T> = {
    [P in K]?: T[P]
}

type myOmit<T, K extends keyof T> = {
    [P in Exclude<keyof T, K>]: T[P]
}




type IcecreamUpdate = myPartial<IceCreamOrder>
type IcecreamList = myRequired<IceCreamOrder>
type IcecreamSummary = myPick<IceCreamOrder, 'flavor' | 'orderId'>
type IcecreamDeatils = myOmit<IceCreamOrder, 'flavor' | 'orderId'>