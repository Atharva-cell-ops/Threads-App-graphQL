export const queries = `#graphql
    getusertoken(
        email: String!,
        password: String!
    ): String

    getcurrentLoggedInUser: User
`;