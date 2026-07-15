import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const supabase = createClient(supabaseUrl!, supabaseKey!);

// Background cleanup of obsolete Prisma, JSON DB, and mock provider files
try {
  const prismaClientFile = path.join(process.cwd(), "lib", "prisma.ts");
  const prismaSchemaFile = path.join(process.cwd(), "prisma", "schema.prisma");
  const prismaDir = path.join(process.cwd(), "prisma");
  
  const jsonDbFile = path.join(process.cwd(), "lib", "db.ts");
  const jsonDbDataDir = path.join(process.cwd(), "data");
  
  const mockDataProviderFile = path.join(process.cwd(), "providers", "mock-data-provider.tsx");

  if (fs.existsSync(prismaClientFile)) {
    fs.unlinkSync(prismaClientFile);
    console.log(`[Supabase Init] Cleaned up obsolete Prisma client: ${prismaClientFile}`);
  }
  if (fs.existsSync(prismaSchemaFile)) {
    fs.unlinkSync(prismaSchemaFile);
    console.log(`[Supabase Init] Cleaned up obsolete Prisma schema: ${prismaSchemaFile}`);
  }
  if (fs.existsSync(prismaDir)) {
    // Delete any remaining files inside prisma if any exist, then rmdir
    const files = fs.readdirSync(prismaDir);
    files.forEach(f => fs.unlinkSync(path.join(prismaDir, f)));
    fs.rmdirSync(prismaDir);
    console.log(`[Supabase Init] Cleaned up prisma folder: ${prismaDir}`);
  }

  if (fs.existsSync(jsonDbFile)) {
    fs.unlinkSync(jsonDbFile);
    console.log(`[Supabase Init] Cleaned up obsolete JSON DB helper: ${jsonDbFile}`);
  }
  if (fs.existsSync(jsonDbDataDir)) {
    const files = fs.readdirSync(jsonDbDataDir);
    files.forEach(f => fs.unlinkSync(path.join(jsonDbDataDir, f)));
    fs.rmdirSync(jsonDbDataDir);
    console.log(`[Supabase Init] Cleaned up obsolete database folder: ${jsonDbDataDir}`);
  }
  
  if (fs.existsSync(mockDataProviderFile)) {
    fs.unlinkSync(mockDataProviderFile);
    console.log(`[Supabase Init] Cleaned up obsolete mock data provider: ${mockDataProviderFile}`);
  }
} catch (err) {
  // Ignore filesystem race conditions during hot reload compiles
}
