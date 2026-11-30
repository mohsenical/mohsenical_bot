import { Redis } from '@upstash/redis'

const redis = new Redis({
    url: 'https://poetic-anchovy-230283.upstash.io',
    token: 'gQAAAAAAA4OLAAIgcDI0OWRhYzA3ZWJiZDk0NTM0YTBiOTMzNjQxOGQzNWI2MA',
})

await redis.set("foo", "bar");
await redis.get("foo");