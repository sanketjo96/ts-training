// You have a function that accepts an objects and a key name array, 
// and returns an object with only those keys listed 


const pick = <T, K extends keyof T>(data: T, keyList: K[]): { [P in K]: T[P] } => {
    return Object.fromEntries(keyList.map(key => [key, data[key]])) as { [P in K]: T[P] }
}


const order = { id: 1, flavor: "chocolate", scoops: 2, status: "pending" };

const summary = pick(order, ["flavor", "scoops"]);
console.log(summary)
// type: { flavor: string; scoops: number } 