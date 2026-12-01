// ==========================================
// MongoDB Database Connection Config (mongodb.js)
// ==========================================

import dns from "dns";
import mongoose from "mongoose";

const FALLBACK_DNS_SERVERS = ["8.8.8.8", "1.1.1.1"];
const LOOPBACK_DNS_HOSTS = new Set(["127.0.0.1", "::1", "::ffff:127.0.0.1"]);

/**
 * Node's c-ares DNS resolver on Windows can fall back to 127.0.0.1 when system
 * adapters are unavailable, causing mongodb+srv:// SRV queries to fail with
 * ECONNREFUSED. Detect loopback-only DNS servers and switch to public DNS.
 */
const hasOnlyLoopbackDns = () => {
  const servers = dns.getServers();
  return (
    servers.length === 0 ||
    servers.every(
      (server) =>
        LOOPBACK_DNS_HOSTS.has(server) ||
        server.startsWith("127.") ||
        server.startsWith("[::1]")
    )
  );
};

/**
 * Establishes connection to MongoDB Atlas database using Mongoose ODM.
 * Reads connection URI from MONGODB_URI environment variable.
 */
const connectDB = async () => {
  let usedFallbackDns = false;

  if (hasOnlyLoopbackDns()) {
    dns.setServers(FALLBACK_DNS_SERVERS);
    usedFallbackDns = true;
  }

  try {
    // Attempt connecting to MongoDB using Mongoose connection URI
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    // Retry with public DNS if SRV lookup was refused by a local/ISP DNS server
    if (!usedFallbackDns && error?.message?.includes("querySrv")) {
      try {
        dns.setServers(FALLBACK_DNS_SERVERS);
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("MongoDB Connected Successfully");
        return;
      } catch (retryError) {
        console.log("MongoDB connection FAILED:", retryError.message);
        return;
      }
    }

    // Log failure message if connection fails
    console.log("MongoDB connection FAILED:", error.message);
  }
};

export default connectDB;
