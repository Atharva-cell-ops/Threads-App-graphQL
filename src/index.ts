import express from 'express'
import {ApolloServer} from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';

const app = express();
const PORT = Number(process.env.PORT) || 8000;

// Create GraphQl server
const gqlserver = new ApolloServer({
    typeDefs: `
        type Query {
            hello: String
            say(name: String) : String
        }
    `,
    resolvers: {
        Query: {
            hello: () => 'Hey there, I am a GraphQL server',
            say: (_, { name }: { name?: string }) => `Hey ${name}, John`,
        },
    },
});

await gqlserver.start();

app.get('/', (req, res) => {
    res.json({message: "Server is running up"});
});

app.use('/graphql', express.json(), expressMiddleware(gqlserver));

app.listen(PORT, () => console.log(`Server is started at port : ${PORT}`));
