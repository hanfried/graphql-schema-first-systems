import crypto from 'node:crypto';
import jwt from "jsonwebtoken";
import { createResolvers } from "@/src/axolotl.js";
import { Mongorb } from "@/src/orm.js";
import { GraphQLError } from "graphql";

const secretKey = "some-secret-key-dont-do-it-in-this-way-in-production";

const passwordSha512 = (password: string, salt: string) => {
    const hash = crypto.createHmac("sha512", salt);
    hash.update(password);
    const passwordHash = hash.digest("hex");
    return {
        salt,
        passwordHash
    }
};

const comparePasswords = ({ password, hash, salt }: {
    password: string;
    hash: string;
    salt: string;
}) => {
    return hash === passwordSha512(password, salt)
};