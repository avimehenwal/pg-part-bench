import { Client } from "pg";
import { getAllTablesNamesInPublicSchema, getTsDateByDeviceId } from "./queries/sample.queries";

export const client = new Client({
  host: "localhost",
  user: "avi",
  database: "avi",
  // password: "",
});

async function main() {
  await client.connect();

  const tables = await getAllTablesNamesInPublicSchema.run(undefined, client);
  // console.dir(tables, { depth: null });
  console.log(`Table name: ${tables[0].table_name}`);


  const rows = await getTsDateByDeviceId.run({ deviceId: 1 }, client);
  console.dir(rows[2], { depth: null });
  console.log(rows.length)
  console.log(rows[0].time.toTimeString())

  await client.end();
}

main();
