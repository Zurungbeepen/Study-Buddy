//
import Redis from "ioredis";

const client = new Redis(process.env.UPSTASH_REDIS_URL);
//   tls: {
//     rejectUnauthorized: false,
//   },
// });
await client.set("foo", "bar");
// REDIS_URL=""

// note; TLS (Transport Layer Security) encrypts communication between your Node.js application and Redis server.
// For example, when your app sends a refresh token to Upstash, TLS helps protect that data while it travels over the internet.
