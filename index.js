#!/usr/bin/env node

console.log("🚀 Anjay CLI jalan cuy!");

// Ambil argumen dari terminal
const args = process.argv.slice(2);

if (args.length > 0) {
  console.log("➡️  Argumen yang kamu masukin:", args.join(" "));
} else {
  console.log("ℹ️  Ga ada argumen.\n   Coba: anjay halo dunia");
}
