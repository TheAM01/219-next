import { MongoClient, type Db } from "mongodb";

const uri: string = process.env.MONGODB_URI ?? "";

if (!uri) {
    throw new Error("Please add MONGODB_URI environment variable in .env.local");
}

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient>;

declare global {
    var _mongoClientPromise: Promise<MongoClient> | undefined;
}

if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
}
// eslint-disable-next-line @typescript-eslint/no-unused-vars, prefer-const
clientPromise = global._mongoClientPromise;


export async function connectDb(): Promise<Db> {
    const client = await clientPromise;
    return client.db("store");
}

export default clientPromise;