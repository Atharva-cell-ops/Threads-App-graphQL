import express from 'express';
import { randomBytes, scryptSync } from 'node:crypto';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { prismaClient } from './lib/db.js';

const app = express();
const PORT = Number(process.env.PORT) || 8000;

// Create GraphQl server
const gqlserver = new ApolloServer({
    typeDefs: `
        type User {
            id: ID!
            firstName: String!
            lastName: String
            profileImageURL: String
            email: String!
        }

        type Query {
            hello: String
            say(name: String): String
        }

        type Mutation {
            createUser(
                firstName: String!
                lastName: String
                profileImageURL: String
                email: String!
                password: String!
            ): User
        }
    `,
    resolvers: {
        Query: {
            hello: () => 'Hey there, I am a GraphQL server',
            say: (_, { name }: { name?: string }) => `Hey ${name}, John`,
        },
        Mutation: {
            createUser: async (
                _,
                {
                    firstName,
                    lastName,
                    profileImageURL,
                    email,
                    password,
                }: {
                    firstName: string;
                    lastName?: string;
                    profileImageURL?: string;
                    email: string;
                    password: string;
                }
            ) => {
                const salt = randomBytes(16).toString('hex');
                const hashedPassword = scryptSync(password, salt, 64).toString('hex');

                return prismaClient.user.create({
                    data: {
                        firstName,
                        lastName: lastName ?? null,
                        profileImageURL: profileImageURL ?? null,
                        email,
                        password: hashedPassword,
                        salt,
                    },
                });
            },
        },
    },
});

await gqlserver.start();

app.get('/', (req, res) => {
    res.json({message: "Server is running up"});
});

app.use('/graphql', express.json(), expressMiddleware(gqlserver));

app.listen(PORT, () => console.log(`Server is started at port : ${PORT}`));
