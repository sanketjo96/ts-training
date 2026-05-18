/**
 * 01-basic-types.ts
 * Foundation — Basic Types
 *
 * Covers: string, number, boolean, any, unknown, void, never
 */

const flavor: string = "chocolate";
const scoops: number = 3;          // covers both int and float
const hasCone: boolean = true;

// ============================================================
// ANY — the escape hatch
// Use with caution! It disables type checking for that variable.
// preffred for cases where you genuinely dont kow the type. Application
// converting JS code to TS incrementally.
// ============================================================

let mystery: any = "Could be anything";
mystery = 42; // no error, but be careful!

// console.log(mystery.toUppercase()); // runtime error if mystery is not a string

// ============================================================
// UNKNOWN — safer alternative to any
// You must perform type checks before using an unknown variable.
// ============================================================
let input: unknown = "chocolate";

if (typeof input === "string") {
    console.log(input.toUpperCase()); // safe to use as string
}

if (typeof input === "number") {
    console.log(input.toFixed(2)); // safe to use as number
}

// ============================================================
// VOID — function returns nothing
// ============================================================
 
// void means the function performs a side effect
// it returns undefined — execution continues normally
function logOrder(orderId: string): void {
  console.log("Order placed:", orderId);
  // no return value
}

logOrder("12345");

// ============================================================
// NEVER — function that never returns
// Used for functions that throw errors or exustive checks
// ============================================================ 


// Situation 1 — function that always throws
// never means the function does not return at all
function invalidOrder(message: string): never {
  throw new Error(message);
  // nothing after this line can ever run
}


// Situation 2 — function with exustive checks that never reaches the end
type Flavor = "chocolate" | "vanilla" | "strawberry";

function serveFlavor(flavor: Flavor) { 
    switch (flavor) {
        case "chocolate":
            console.log("Serving chocolate!");
            break;
        case "vanilla":
            console.log("Serving vanilla!");
            break;
        case "strawberry":
            console.log("Serving strawberry!");
            break;
        default:
            // This should never happen if all cases are covered
            // If we add a new flavor and forget to handle it, this will catch it
            const _exhaustiveCheck: never = flavor;
            throw new Error(`Unhandled flavor: ${_exhaustiveCheck}`);
    }
}

