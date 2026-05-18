/**
 * 01-generics.ts
 * Advanced — Generics
 *
 * Covers: generic functions, generic interfaces, generic classes,
 *         constraints, default types, multiple type params,
 *         generic utility patterns
 * Interview angles included inline
 */


// ============================================================
// THE PROBLEM GENERICS SOLVE
// ============================================================

// Without generics — you write the same function for every type

const getIceCreamFlavor = (flavor: string) => {
  return `The flavor is ${flavor}`;
}

const getIcecreamScoop = (scoop: number) => {
  return `The number of scoops is ${scoop}`;
}

// generic function for all properties of ice cream
const getIceCreamProp = <T>(prop: T) => {
  return `The property is ${prop}`;
}


// ============================================================
// GENERIC FUNCTIONS
// ============================================================
function identity<T>(arg: T): T {
  return arg;
}

console.log(identity('Hello, world!')); // Output: Hello, world!, T: string
console.log(identity(42)); // Output: 42, T: number


// ============================================================
// GENERIC INTERFACES
// ============================================================

interface APIResponse<T> {
  data: T;
  status: number;
  error?: string;
}

interface Icecream {
    flavor: string;
    scoops: number;
    toppings: string[];
}

// Example usage:
type IcecreamAPIResponse = APIResponse<Icecream>;


// ============================================================
// GENERIC CONSTRAINTS — extends keyword
// ============================================================

const printList = <T extends { length: number }>(list: T): string => {
  return `The list has ${list.length} items.`;
}

printList('Hello'); // Output: The list has 5 items.
printList([1, 2, 3]); // Output: The list has 3 items.
printList({
    length: 10,
})



// ============================================================
// GENERIC DEFAULTS — default type parameters
// ============================================================

interface OrderCollection<T = Icecream> {
  items: T[];
  count: number;
  fetch: () => Promise<T[]>;
}

type IcecreamOrderCollection = OrderCollection; // T defaults to IceCreamOrder


// ============================================================
// Application, example, creating generic repositories, services, etc.
// ============================================================

interface HashId {
    id: string
}

class Repository<T extends HashId> {
  private items: T[] = [];

  constructor(instance: T) {
    this.items.push(instance)
  }

  findById(id: string): T | undefined {
    return this.items.find(item => item.id === id)
  }

  findAll(): T[] {
    return [...this.items]
  }

  removeById(id: string): void {
    this.items = this.items.filter(item => item.id !== id)
  }

}
