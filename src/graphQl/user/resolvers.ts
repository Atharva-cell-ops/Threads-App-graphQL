import type { createuserpayload } from "../../services/user.service.js";
import userservice from "../../services/user.service.js";

const queries = {
    getusertoken: async (_: any, payload: { email: string; password: string }) => {
        const token = await userservice.getUsertoken({
            email: payload.email,
            password: payload.password,
        });
        return token;
    },

    getcurrentLoggedInUser: async(_:any, parameter: any, context: any) => {
        if(context && context.user){
            const id = context.user.id;
            const user = await userservice.getuserbyId(id);
            return user;
        }
        return "I don't know who are you?.."
    },
};

const Mutation = {
    createuser: async(_: any, payload: createuserpayload) => {
        const res = await userservice.createuser(payload);
        return res.id;
    },
};

export const resolvers = {queries, Mutation};
