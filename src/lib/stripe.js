import "server-only";

import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const PLAN_PRICE_ID = {
  "seeker-pro": "price_1UjFXa52NEyGAiMH5U63fu29",
  "seeker-premium": "price_1UjG5552NEyGAiMHQBGfSvXs",
  "recruiter-growth": "price_1UjG5e52NEyGAiMHWPCbTLBr",
  "recruiter-enterprise": "price_1UjG6Z52NEyGAiMHXAmhuYS6",
};
