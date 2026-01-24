"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.client = void 0;
const pg_1 = require("pg");
const sample_queries_1 = require("./queries/sample.queries");
exports.client = new pg_1.Client({
    host: "localhost",
    user: "avi",
    database: "avi",
    // password: "",
});
async function main() {
    await exports.client.connect();
    const tables = await sample_queries_1.getAllTablesNamesInPublicSchema.run(undefined, exports.client);
    console.dir(tables, { depth: null });
    console.log(`Table name: ${tables[0].table_name}`);
    await exports.client.end();
}
main();
//# sourceMappingURL=index.js.map