import { randomBytes, scryptSync } from 'node:crypto';
import { ApolloServer } from '@apollo/server';
import { prismaClient } from '../lib/db.js';
import { user } from './user/index.js';

export async function createApolloGraphQLserver() {
    // Create graphql server
    const gqlserver = new ApolloServer({
    typeDefs: `
        type Query {
            hello: String
            ${user.queries}
        }

        type Mutation {
            ${user.mutations}
        }
    `,
    resolvers: {
        Query: {
            hello: () => 'Hey there, I am a GraphQL server',
            ...user.resolvers.queries,
        },
        Mutation: {
            ...user.resolvers.Mutation,
        },
    },
});

await gqlserver.start();

return gqlserver;
}