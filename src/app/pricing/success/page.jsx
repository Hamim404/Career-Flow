import { redirect } from "next/navigation";
import Stripe from "stripe";
import CheckoutSuccessView from "@/components/layout/CheckoutSuccessView";
import { getSession } from "@/lib/core/session";
import { createSubscription, updateUserPlan } from "@/lib/actions";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export default async function CheckOutSuccessPage({ searchParams }) {
  const { session_id } = await searchParams;

  if (!session_id) {
    redirect("/pricing");
  }

  let session;
  try {
    session = await stripe.checkout.sessions.retrieve(session_id, {
      expand: ["line_items"],
    });
  } catch {
    redirect("/pricing");
  }

  if (!session || session.status !== "complete") {
    redirect("/pricing");
  }

  const currentUser = await getSession().catch(() => null);

  const userId =
    session.metadata?.userId ||
    session.client_reference_id ||
    currentUser?.id ||
    "";
  const customerEmail =
    session.metadata?.email ||
    session.customer_details?.email ||
    currentUser?.email ||
    "";
  const planId =
    session.metadata?.planId ||
    session.metadata?.plan ||
    session.line_items?.data?.[0]?.description ||
    "seeker-pro";

  // Step 1: Record subscription in MongoDB (`subscription` collection)
  await createSubscription({
    userId,
    email: customerEmail,
    planId,
    stripeSessionId: session.id,
    stripeCustomerId:
      typeof session.customer === "string" ? session.customer : "",
    stripeSubscriptionId:
      typeof session.subscription === "string" ? session.subscription : "",
    amountTotal: session.amount_total ?? 0,
    currency: session.currency || "usd",
    paymentStatus: session.payment_status || "paid",
    status: "active",
  });

  // Step 2: Update the user's `plan` in MongoDB (`user` collection)
  await updateUserPlan(userId, planId, customerEmail);

  return (
    <CheckoutSuccessView
      customerEmail={customerEmail}
      customerName={session.customer_details?.name || ""}
      amountTotal={session.amount_total}
      currency={session.currency || "usd"}
      planLabel={planId}
    />
  );
}