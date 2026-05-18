/**
 * 06-utility-types.ts
 * Foundation — Utility Types
 *
 * Covers: Partial, Required, Readonly, Pick, Omit, Record,
 *         combining utility types, real world patterns
 * Interview angles included inline
 */


// ============================================================
// BASE INTERFACE — source of truth
// ============================================================

interface IceCreamOrder {
    readonly orderId: string;
    readonly placedAt: Date;
    flavor: string;
    scoops: number;
    size: "small" | "medium" | "large";
    topping: string;
    discount: number;
    status: "pending" | "preparing" | "delivered" | "cancelled";
}


// ============================================================
// PARTIAL<T> — make all props optional
// ============================================================

type IceCreamOrderUpdatePayload = Partial<IceCreamOrder>;

const updatePayload: IceCreamOrderUpdatePayload = {
    orderId: '234234ffffwew',
    flavor: "mint chocolate chip",
    scoops: 3
};


// ============================================================
// REQUIRED<T> — make all props required
// ============================================================
type IceCreamOrderDraftPayload = Required<IceCreamOrder>;

const draftPayload: IceCreamOrderDraftPayload = {
    orderId: '234234ffffwew',
    placedAt: new Date(),
    flavor: "mint chocolate chip",
    scoops: 3,
    size: "medium",
    topping: "chocolate syrup",
    discount: 0,
    status: "pending"
};



// ============================================================
// READONLY<T> — make all props readonly
// ============================================================
type FrozenOrder = Readonly<IceCreamOrder>;
const frozenOrder: FrozenOrder = {
    orderId: '234234ffffwew',
    placedAt: new Date(),
    flavor: "mint chocolate chip",
    scoops: 3,
    size: "medium",
    topping: "chocolate syrup",
    discount: 0,
    status: "pending"
};


// ============================================================
// PICK<T, K> — keep only listed keys
// ============================================================
type IceCreamOrderSummary = Pick<IceCreamOrder, "orderId" | "flavor" | "status">;


// ============================================================
// OMIT<T, K> — exclude listed keys
// ============================================================
type IceCreamOrderDetails = Omit<IceCreamOrder, "orderId" | "placedAt">;

// ============================================================
// RECORD<K, V> — key value map type
// ============================================================
type FlavorCalories = Record<string, number>;
 
const calories: FlavorCalories = {
  chocolate: 320,
  vanilla: 290,
  strawberry: 270,
};



// ============================================================
// COMBINING UTILITY TYPES — real world pattern
// ============================================================

// Create — no server generated fields, all required
type IceCreamOrderCreatePayload = Required<Omit<IceCreamOrder, "orderId" | "placedAt">>;

// Update — no server generated fields, all optional (PATCH semantics)
type IceCreamOrderUpdatePayload1 = Partial<Omit<IceCreamOrder, "orderId" | "placedAt">>

// Response — full order returned from server
type IceCreamOrderResponse = Readonly<IceCreamOrder>;

// Summary — lightweight version for list views
type OrderListItem = Pick<IceCreamOrder, "orderId" | "flavor" | "scoops" | "status">;