/**
 * 03-optional-readonly.ts
 * Foundation — Optional & Readonly Props
 *
 * Covers: optional props, readonly props, readonly arrays,
 *         optional chaining, nullish coalescing, Readonly utility type
 * Interview angles included inline
 */

interface IcecreamOrder {
    flavor: string;
    scoops: number;
    cone?: boolean; // Optional prop
    readonly toppings: string[]; // Readonly prop
    readonly instructions: readonly string[] // Readonly array prop
}

// Example usage
const order1: IcecreamOrder = {
    flavor: "Vanilla",
    scoops: 2,
    toppings: ["Sprinkles", "Cherry"],
    instructions: ["No nuts", "Extra napkins"]

};

console.log(order1.flavor); // Output: Vanilla
console.log(order1.cone); // Output: undefined (optional prop not provided)
order1.toppings.push("Chocolate Sauce"); // modified readonly array
console.log(order1.toppings); // Output: ["Sprinkles", "Cherry"] (toppings array is unchanged)
// order1.instructions.push("Extra napkins"); // Error: Cannot add to readonly array



// Optional chaining example
console.log(order1.cone?.toString()); // Output: undefined (safe access to optional prop)

// nullish coalescing example
const scoops = order1.scoops ?? "No scoops"; // Output: 2 (since order1.scoops is defined and truthy)
console.log(scoops); // Output: 


// Example usage
const order2: IcecreamOrder = {
    flavor: "Vanilla",
    scoops: 0,
    toppings: ["Sprinkles", "Cherry"],
    instructions: ["No nuts", "Extra napkins"]

};

// Optional chaining with nullish coalescing example
const scoops1 = order2.scoops ??  "No scoops"; // Output: 0 (since order2.scoops is 0, which is falsy)
console.log(scoops1);
  
