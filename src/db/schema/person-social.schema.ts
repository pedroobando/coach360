import { pgTable, uuid, varchar, index } from 'drizzle-orm/pg-core';
import { persons } from './person.schema';
import { socialNetworkTypeEnum } from './type-enums.schema';

export const personSocialNetworks = pgTable(
  'person_social_networks',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    personId: uuid('person_id')
      .notNull()
      .references(() => persons.id, { onDelete: 'cascade' }),
    socialNetworkName: varchar('social_network_name', { length: 100 }).notNull(),
    type: socialNetworkTypeEnum('type').notNull(),
    socialNetworkUrl: varchar('social_network_url', { length: 500 }).notNull(),
  },
  (table) => [
    index('person_social_networks_person_id_idx').on(table.personId),
    index('person_social_networks_type_idx').on(table.type),
  ],
);

export type PersonSocialNetwork = typeof personSocialNetworks.$inferSelect;
export type NewPersonSocialNetwork = typeof personSocialNetworks.$inferInsert;
