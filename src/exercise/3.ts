// You have a function that accepts an array of objects and a key name, 
// and returns an array of values for that key. Type it correctly so that: 
//
// The key must exist on the object
// The return type is automatically inferred from the value type at that key

const pluck = <T, K extends keyof T>(data: T[], key: K): T[K][] => {
    return data.map(item => item[key]);
}

type EmployeeType = {
    id: number
    name: string
}

type keys = keyof EmployeeType;

// Expected behaviour
console.log(pluck([{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }], "name"));
// should return: string[]

pluck([{ id: 1, name: "Alice" }, { id: 2, name: "Bob" }], "id");
// should return: number[]

// pluck([{ id: 1, name: "Alice" }], "age");
// should be a compile error — age does not exist



