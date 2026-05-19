// - Keep Read modals seperate from write
interface Order {
    id: string;
    flavor: string;
    createdAt: Date;
    scoopSize: "small" | "medium" | "large";
    price: number;
    currency: string;
    status: "pending" | "completed" | "cancelled";
}

// Write model — what you accept to mutate
type CreateOrder = Omit<Order, "id" | "createdAt" | "status">;
type UpdateOrder = Partial<Omit<Order, "id" | "createdAt">>;

// Read model — what you return
type OrderSummary = Pick<Order, "id" | "flavor" | "status">;
type OrderDetail = Readonly<Order>;


// - Prevent illegal state by modeling each state as a separate type - refer next demo file


// - Migration strategy - start with a wide type and then narrow it down to separate variants.
//  This allows you to gradually refactor your code without breaking existing functionality.

// 1. Foundation       →  allowJs: true, nothing breaks, zero disruption
// 2. Boundaries first →  API layer, DB models, shared utils — highest ROI
// 3. Strict gradually →  per module, flag by flag, never globally all at once
// 4. any as ratchet   →  allowed temporarily, tracked, retired module by module
// 5. Measure          →  type coverage metric, any count in CI
// 6. Never block      →  feature work continues — migration is parallel
// 7. Definition of done — strict: true with zero any on a module = complete