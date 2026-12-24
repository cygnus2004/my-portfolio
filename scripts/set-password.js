import fs from "fs";
import path from "path";
import bcrypt from "bcryptjs";
import readline from "readline";

const envPath = path.resolve(process.cwd(), ".env");

async function setPassword() {
  const argPassword = process.argv[2];

  if (argPassword) {
    applyPassword(argPassword);
    return;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  rl.question("Enter new admin password (or press enter for default 'Lakshya2026!'): ", (answer) => {
    rl.close();
    const pass = answer.trim() || "Lakshya2026!";
    applyPassword(pass);
  });
}

function applyPassword(pass) {
  const salt = bcrypt.genSaltSync(10);
  const hash = bcrypt.hashSync(pass, salt);

  let envContent = "";
  if (fs.existsSync(envPath)) {
    envContent = fs.readFileSync(envPath, "utf-8");
  }

  // Update or append ADMIN_PASSWORD_HASH
  if (envContent.includes("ADMIN_PASSWORD_HASH=")) {
    envContent = envContent.replace(/ADMIN_PASSWORD_HASH=.*(\r?\n|$)/g, `ADMIN_PASSWORD_HASH="${hash}"$1`);
  } else {
    envContent += `\nADMIN_PASSWORD_HASH="${hash}"\n`;
  }

  // Update or append ADMIN_PASSWORD_PLAIN
  if (envContent.includes("ADMIN_PASSWORD_PLAIN=")) {
    envContent = envContent.replace(/ADMIN_PASSWORD_PLAIN=.*(\r?\n|$)/g, `ADMIN_PASSWORD_PLAIN="${pass}"$1`);
  } else {
    envContent += `ADMIN_PASSWORD_PLAIN="${pass}"\n`;
  }

  fs.writeFileSync(envPath, envContent.trim() + "\n", "utf-8");

  console.log("==================================================");
  console.log("⚡ [CYBER-CAVERN] Admin Password Updated!");
  console.log(`Password: ${pass}`);
  console.log(`Bcrypt Hash: ${hash}`);
  console.log("Updated in .env file successfully.");
  console.log("==================================================");
}

setPassword();
