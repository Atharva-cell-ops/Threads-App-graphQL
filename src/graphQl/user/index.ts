import { Mutation as mutations } from './mutation.js';
import { queries } from './queries.js';
import { resolvers } from './resolvers.js';
import { typeDefs } from './typedef.js';

export const user = { typeDefs, queries, mutations, resolvers };