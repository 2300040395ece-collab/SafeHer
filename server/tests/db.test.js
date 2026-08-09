const test = require("node:test");
const assert = require("node:assert/strict");

const db = require("../config/db");

test("connectDB reports a missing MongoDB URI without exiting the process", async () => {
  const originalMongoUri = process.env.MONGO_URI;
  delete process.env.MONGO_URI;

  try {
    const connected = await db.connectDB();
    const status = db.getDbStatus();

    assert.equal(connected, false);
    assert.equal(status.connected, false);
    assert.match(status.error || "", /MONGO_URI/i);
  } finally {
    if (originalMongoUri !== undefined) {
      process.env.MONGO_URI = originalMongoUri;
    }
  }
});
