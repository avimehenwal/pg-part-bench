import { Client } from "pg";
import { getAllTablesNamesInPublicSchema } from "./queries/sample.queries";

export const client = new Client({
  host: "localhost",
  user: "avi",
  database: "avi",
  // password: "",
});

async function main() {
  await client.connect();

  const tables = await getAllTablesNamesInPublicSchema.run(undefined, client);

  console.dir(tables, { depth: null });
  console.log(`Table name: ${tables[0].table_name}`);

  await client.end();
}

main();
