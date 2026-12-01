/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
pgm.addColumn('ticket_type', {
        quantity_held: {
            type: 'integer',
            notNull: true,
            default: 0
        }
    });

    pgm.addConstraint('ticket_type', 'check_quantity_held', {
        check: `
            quantity_held >= 0
            AND
            quantity_held <= quantity_total - quantity_sold
        `
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {};
