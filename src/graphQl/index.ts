import { ApolloServer } from '@apollo/server';
import { user } from './user/index.js';

export async function createApolloGraphQLserver() {
    // Create graphql server
    const gqlserver = new ApolloServer({
    typeDefs: `
        
        ${user.typeDefs}
        type Query {
            ${user.queries}
        }

        type Mutation {
            ${user.mutations}
        }
    `,
    resolvers: {
        Query: {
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