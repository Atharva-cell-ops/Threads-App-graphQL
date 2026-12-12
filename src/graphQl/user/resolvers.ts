const queries = {};

const Mutation = {
    createuser: async(_: any, {}:{}) => {
        return 'randomid';
    },
};

export const resolvers = {queries, Mutation};
