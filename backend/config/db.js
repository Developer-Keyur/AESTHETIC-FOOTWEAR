import dns from 'dns';
import mongoose from 'mongoose';

// On Windows/local environments where Node's c-ares defaults to loopback DNS (127.0.0.1 / ::1),
// mongodb+srv SRV lookups fail with ECONNREFUSED. Fall back to public DNS resolvers safely.
const currentDnsServers = dns.getServers();
const onlyLoopbackDns =
  currentDnsServers.length === 0 ||
  currentDnsServers.every((s) => s === '127.0.0.1' || s === '::1');

if (!process.env.VERCEL && onlyLoopbackDns) {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
}

const cached = globalThis.__mongooseCache || (globalThis.__mongooseCache = { conn: null, promise: null });

const connectDB = async () => {
  if (cached.conn && mongoose.connection.readyState === 1) {
    return cached.conn;
  }

  if (!cached.promise) {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/DK_KICKS';
    cached.promise = mongoose.connect(uri, {
      bufferCommands: false,
    }).then((m) => {
      console.log(`[MongoDB Connected]: ${m.connection.host}`);
      return m;
    }).catch((err) => {
      cached.promise = null;
      throw err;
    });
  }

  try {
    cached.conn = await cached.promise;
    return cached.conn;
  } catch (error) {
    console.error(`MongoDB Connection Error: ${error.message}`);
    if (!process.env.VERCEL && process.env.NODE_ENV !== 'production') {
      process.exit(1);
    }
    throw error;
  }
};

export default connectDB;
