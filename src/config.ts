/**
 * Launch honesty flags.
 *
 * Ratings/review counts and stock/sold-out states in the catalogue are
 * dummy data (confirmed by Haroon, 2026-12-31) and must not present as
 * real at launch. They default OFF here; flip a flag to true in this one
 * place when the client supplies real reviews / a real stock list.
 * Underlying catalogue data is intentionally left untouched.
 */
export const SHOW_RATINGS = false;
export const SHOW_STOCK_STATES = false;
