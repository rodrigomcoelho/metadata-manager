import { databaseUrl } from "../src/database/database-url";

describe("databaseUrl", () => {
  it("finds a database kept next to the schema, as Prisma 4 did", () => {
    expect(databaseUrl("file:./schema.prisma")).toBe(
      "file:prisma/schema.prisma",
    );
  });

  it("keeps a path that resolves from the project root", () => {
    expect(databaseUrl("file:./package.json")).toBe("file:./package.json");
  });
});
