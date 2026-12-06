/**
 * Balance debit per tariff dollar observed in the December 4–5 wallet
 * reconciliation (agy margin-1205: with 1.065 the wallet still debited 1.109x
 * the ledger, i.e. ~1.18x the raw host tariff; 1.20 brings both holdout
 * intervals to +0.5–0.7%). Approved by Max 2026-12-06.
 */
export const OPENUNCENSORED_SETTLEMENT_MULTIPLIER = 1.2;
