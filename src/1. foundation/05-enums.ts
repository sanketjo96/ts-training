enum flavours {
    chocolate="chocolate",
    vanilla="vanilla",
    strawberry="strawberry"
}

enum OrderStatus {
    pending = "pending",
    completed = "completed",
    cancelled = "cancelled"
}

const myFlavor: flavours = flavours.chocolate;
// const myFlavor2: flavours = "mango"; // ❌ not assignable to flavours

type IceCreamOrder = {
    flavor: flavours; // Using enum type for flavor
    scoops: number;
    size: "small" | "medium" | "large"; // Using union type for size
    status: OrderStatus;
};


const myorder: IceCreamOrder = {
    flavor: flavours.vanilla,
    scoops: 2,
    size: "medium",
    status: OrderStatus.pending
};

if (myorder.size === "medium") {  // Using union type for size
    console.log("Medium size is perfect!");
}

if (myFlavor === flavours.chocolate) { // Using enum type for flavor
    console.log("I love chocolate ice cream!");
}


// This is where enum genuinely earns its place
console.log('Possible flavours:', Object.values(flavours));
console.log('Possible order statuses:', Object.values(OrderStatus));

// Render into a UI dropdown, filter list, or select menu
 Object.values(OrderStatus).forEach((s) => console.log(s))




 // const enums

 const enum ScoopSize {
    small = "small",
    medium = "medium",
    large = "large"
}

// const enum is inlined at compile time — no JS object emitted
// Regular enum  →  JS object created, loaded into memory, referenced at runtime
// const enum    →  values baked in at compile time, zero object overhead
let myScoopSize: ScoopSize = ScoopSize.medium;