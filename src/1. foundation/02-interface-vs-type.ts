/**
 * 02-interface-vs-type.ts
 * Foundation — Interface vs Type
 *
 * Covers: interface, type, extending, merging, unions, intersections
 * Interview angles included inline
 */
 
// 1. Interfaces

interface Icecream {
    flavor: string;
    scoops: number;
    hasCone: boolean;
}

// Extending interfaces
interface Sundae extends Icecream {
    toppings: string[];
}

// Merging interfaces (declaration merging)
interface Icecream {
    price: number;
}

const icecream: Icecream = {
    flavor: "Vanilla",
    scoops: 2,
    hasCone: true,
    price: 3.5
};

console.log(icecream);


// 2. Types

type IcecreamType = {
    flavor: string;
    scoops: number;
    hasCone: boolean;
};

// Extending types using intersections
type SundaeType = IcecreamType & {
    toppings: string[];
};

// merging types is not possible4

// unions
type Dessert = IcecreamType | SundaeType;
const dessert1: Dessert = {
    flavor: "Chocolate",
    scoops: 3,
    hasCone: false,
    toppings: ["Sprinkles", "Cherry"]
};

console.log(dessert1);


// computed types 
type IcecreamKeys = keyof IcecreamType; // "flavor" | "scoops" | "hasCone"
type FlavorOnly = Pick<IcecreamType, "flavor">; // { flavor: string }
type IcecreamWithoutCone = Omit<IcecreamType, "hasCone">; // { flavor: string; scoops: number }
type IcecreamPartial = Partial<IcecreamType>; // All properties optional
type ReadonlyIcecream = Readonly<IcecreamType>; // All properties readonly

// interfaces vs types: key differences
// 1. Interfaces can be merged, types cannot
// 2. Types can represent unions and intersections, interfaces cannot
// 3. Interfaces are generally better for defining object shapes, 
// types are more flexible for complex types with unions and intersections



