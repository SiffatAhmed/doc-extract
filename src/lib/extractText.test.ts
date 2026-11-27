import { describe, expect, it } from "vitest";
import { extractText } from "./extractText";

const file = (content: string, name: string) => new File([content], name);

describe("extractText (plain-text formats)", () => {
  it.each(["notes.txt", "README.md", "data.json", "UPPER.TXT"])("reads %s as text", async (name) => {
    expect(await extractText(file("  hello\n\nworld  \n", name))).toBe("hello\n\nworld");
  });

  it("rejects unsupported extensions", async () => {
    await expect(extractText(file("x", "photo.png"))).rejects.toThrow(/Unsupported file type "\.png"/);
  });

  it("reports empty text files without the OCR hint", async () => {
    await expect(extractText(file("   \n", "empty.txt"))).rejects.toThrow("The file is empty");
  });
});
