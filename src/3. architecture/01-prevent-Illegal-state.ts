// Its possible to construct bad state here say status as failed but not have error code
// but have receipt this is not possible.
interface PaymentStateBadOne {
  status: "idle" | "processing" | "success" | "failed";
  transactionId?: string;
  receipt?: string;
  errorCode?: number;
}

const bad3: PaymentStateBadOne = {
  status: "failed",
  receipt: "REC-001",     // failed with a receipt? ❌
  errorCode: 500
};



type PaymentStateGoodOne =
  | { status: "idle" }
  | { status: "processing"; transactionId: string }
  | { status: "success";    transactionId: string; receipt: string }
  | { status: "failed";     transactionId: string; errorCode: number };

// Not possible to have failed with a receipt or success without a receipt or transaction id
// const badattempt: PaymentStateGoodOne = {
//   status: "failed",
//   receipt: "REC-001",     // failed with a receipt? ❌
//   errorCode: 500
// }


// Instead of one wide type with optional fields that can be combined wrongly, 
// model each possible state as a separate narrow variant with only 
// the fields that belong to that state.