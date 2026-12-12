import express from 'express';
import { expressMiddleware } from '@as-integrations/express5';
import { createApolloGraphQLserver } from './graphQl/index.js';

const app = express();
const PORT = Number(process.env.PORT) || 8000;

const gqlserver = await createApolloGraphQLserver();

app.get('/', (req, res) => {
    res.json({message: "Server is running up"});
});

app.use('/graphql', express.json(), expressMiddleware(gqlserver));

app.listen(PORT, () => console.log(`Server is started at port : ${PORT}`));
