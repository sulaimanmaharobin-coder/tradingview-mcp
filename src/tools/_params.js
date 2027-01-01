import { z } from 'zod';

/**
 * A yes/no tool argument. z.coerce.boolean() is Boolean(value), so the text "false"
 * meant true (alert_delete delete_all:"false" deleted every alert). Accept real
 * booleans and the texts "true"/"false" only; anything else is refused.
 */
export const flag = () => z.preprocess((v) => (v === 'true' ? true : v === 'false' ? false : v), z.boolean());
