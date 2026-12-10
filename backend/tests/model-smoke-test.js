
import assert from "node:assert/strict";

import User from "../src/models/User.js";
import Tenant from "../src/models/Tenant.js";

async function runTests() {
  // 1. Valid user
  const validUser = new User({
    name: "Test Owner",
    email: "owner@example.com",
    password: "Password123",
    role: "super_admin",
  });

  await validUser.validate();

  // 2. Invalid email
  const invalidUser = new User({
    name: "Test Owner",
    email: "invalid-email",
    password: "Password123",
    role: "super_admin",
  });

  await assert.rejects(
    invalidUser.validate()
  );

  // 3. Invalid role
  const invalidRole = new User({
    name: "Test Owner",
    email: "role@example.com",
    password: "Password123",
    role: "unknown_role",
  });

  await assert.rejects(
    invalidRole.validate()
  );

  // 4. Valid tenant
  const validTenant = new Tenant({
    businessName: "ABC Retail",
    subdomain: "abc-retail",
    ownerUserId: "507f1f77bcf86cd799439011",
  });

  await validTenant.validate();

  // 5. Invalid subdomain
  const invalidTenant = new Tenant({
    businessName: "ABC Retail",
    subdomain: "ABC Retail!",
    ownerUserId: "507f1f77bcf86cd799439011",
  });

  await assert.rejects(
    invalidTenant.validate()
  );

  // 6. Check unique indexes
  const userIndexes = User.schema.indexes();
  const tenantIndexes = Tenant.schema.indexes();

  assert.ok(
    userIndexes.some(
      ([fields, options]) =>
        fields.email === 1 && options.unique
    )
  );

  assert.ok(
    tenantIndexes.some(
      ([fields, options]) =>
        fields.subdomain === 1 && options.unique
    )
  );

  console.log("All model validation tests passed!");
}

runTests().catch((error) => {
  console.error("Model tests failed:", error);
  process.exitCode = 1;
});
