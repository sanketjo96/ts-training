/**
 * 04-mapped-types.ts
 * Advanced — Mapped Types
 *
 * Covers: basic mapped types, modifiers, keyof, in operator,
 *         remapping keys, combining with conditionals,
 *         implementing utility types from scratch
 * Interview angles included inline
 */
 
// ============================================================
// WHAT IS A MAPPED TYPE
// ============================================================
 
// A mapped type iterates over keys of an existing type
// and creates a new type by transforming each key/value
 
// Syntax: { [K in KeyUnion]: ValueType }
//          K  = each key as it iterates
//          in = iterates over the union
//          KeyUnion = the keys to iterate over
 
// Simplest example — manual


type FlavourMap = {
  [K in "chocolate" | "vanilla" | "strawberry"]: boolean;
};

// ============================================================
// REAL WORLD PATTERN — form state
// ============================================================
// A common use case is to create a type for form state

type FormState<T> = {
    [K in keyof T]: {
        value: T[K];
        error: string | null;
        touched: boolean;
    }
};

type OrderForm = FormState<{
    flavour: string;
    price: string;
    quantity: number;
}>;
