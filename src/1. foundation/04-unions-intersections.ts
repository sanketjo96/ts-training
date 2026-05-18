// ============================================================
// LITERAL TYPES — exactly this value
// ============================================================

// Not just string — exactly these specific strings
type Flavor = "chocolate" | "vanilla" | "strawberry";
type ScoopCount = 1 | 2 | 3;
type Size = "small" | "medium" | "large";

let myFlavor: Flavor = "chocolate";
// let myFlavor2: Flavor = "mango"; // ❌ not assignable to Flavor



// ============================================================
// UNION TYPES — A or B
// ============================================================

type IcreamOrderUpdatePayload = {
    flavor?: Flavor;
    scoops?: ScoopCount;
    size?: Size;
};

type IcecreamOrderDeletePayload = {
    id: string;
};

type IcecreamOrderCreatePayload = {
    flavor: Flavor;
    scoops: ScoopCount;
    size: Size;
};

type IcecreamOrderPayload = IcreamOrderUpdatePayload
    | IcecreamOrderDeletePayload | IcecreamOrderCreatePayload;



// ============================================================
// INTERSECTION TYPES — A and B
// ============================================================

type Identifiable = {
    id: string;
};

type Timestamped = {
    createdAt: Date;
    updatedAt: Date;
};

type IceCreamBase = {
    flavor: Flavor;
    scoops: ScoopCount;
};

type IceCreamOrder = IceCreamBase & Identifiable & Timestamped;

const order: IceCreamOrder = {
    id: "12345",
    createdAt: new Date(),
    updatedAt: new Date(),
    flavor: "vanilla",
    scoops: 2
};


type A = { id: string };
type B = { id: number };
type C = A & B;
// C.id is string & number = never
// No value can satisfy both string and number
// const bad: C = { id: "hello" }; // ❌ id would need to be never