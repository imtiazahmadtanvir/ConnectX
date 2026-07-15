import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl!, supabaseKey!);

// Background cleanup of obsolete Prisma files to prevent import crashes
try {
  const prismaClientFile = path.join(process.cwd(), "lib", "prisma.ts");
  const prismaSchemaFile = path.join(process.cwd(), "prisma", "schema.prisma");
  const prismaDir = path.join(process.cwd(), "prisma");

  if (fs.existsSync(prismaClientFile)) {
    fs.unlinkSync(prismaClientFile);
    console.log(`[Supabase Init] Cleaned up obsolete Prisma client: ${prismaClientFile}`);
  }
  if (fs.existsSync(prismaSchemaFile)) {
    fs.unlinkSync(prismaSchemaFile);
    console.log(`[Supabase Init] Cleaned up obsolete Prisma schema: ${prismaSchemaFile}`);
  }
  if (fs.existsSync(prismaDir) && fs.readdirSync(prismaDir).length === 0) {
    fs.rmdirSync(prismaDir);
    console.log(`[Supabase Init] Cleaned up empty prisma folder: ${prismaDir}`);
  }
} catch (err) {
  // Ignore filesystem race conditions during hot reload compiles
}
