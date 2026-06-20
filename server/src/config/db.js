import mongoose from 'mongoose';

let memoryServer = null;

/**
 * Connect to MongoDB.
 *
 * Strategy:
 *  - If MONGODB_URI is set, connect to that real database.
 *  - Otherwise spin up an in-memory MongoDB (mongodb-memory-server) so the
 *    app runs end-to-end with zero external setup. Data lives for the
 *    lifetime of the process — perfect for demos and local development.
 */
export async function connectDB() {
  mongoose.set('strictQuery', true);

  let uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    console.log('ℹ  No MONGODB_URI set — starting an in-memory MongoDB...');
    const { MongoMemoryServer } = await import('mongodb-memory-server');
    memoryServer = await MongoMemoryServer.create();
    uri = memoryServer.getUri('happy');
    console.log('✔ In-memory MongoDB ready');
  }

  await mongoose.connect(uri);
  const { host, name } = mongoose.connection;
  console.log(`✔ MongoDB connected → ${host}/${name}`);

  return mongoose.connection;
}

export async function disconnectDB() {
  await mongoose.disconnect();
  if (memoryServer) {
    await memoryServer.stop();
    memoryServer = null;
  }
}

export function isUsingMemoryServer() {
  return Boolean(memoryServer);
}
