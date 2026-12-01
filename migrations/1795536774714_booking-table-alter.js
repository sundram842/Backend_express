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
      pgm.alterColumn('bookings', 'id', {
        type: 'uuid',
        notNull: true,
        default: pgm.func('gen_random_uuid()')
    });

    pgm.addConstraint('bookings', 'bookings_pkey', {
        primaryKey: 'id'
    });

};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {};
