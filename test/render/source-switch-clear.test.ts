import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const source = readFileSync("src/render/MoviElement.ts", "utf8").replace(
  /\r\n/g,
  "\n",
);

describe("MoviElement <source>-ladder to plain-src episode switching", () => {
  it("clears stale _childSourceUrls, _videoQualities, and _sourceSignature on external src attribute writes", () => {
    const start = source.indexOf('case "src": {');
    const end = source.indexOf('case "headers": {', start);
    expect(start).toBeGreaterThan(0);
    expect(end).toBeGreaterThan(start);
    const branch = source.slice(start, end);

    expect(branch).toContain("if (!isRebuild && newValue)");
    expect(branch).toContain("this._childSourceUrls = []");
    expect(branch).toContain("this._childSourceIndex = -1");
    expect(branch).toContain("this._videoQualities = []");
    expect(branch).toContain('this._sourceSignature = ""');
  });

  it("clears stale ladder state in the src property setter outside rebuilds", () => {
    const start = source.indexOf("set src(value: string | File | null)");
    const end = source.indexOf("setFile(file: File | null)", start);
    expect(start).toBeGreaterThan(0);
    expect(end).toBeGreaterThan(start);
    const branch = source.slice(start, end);

    expect(branch).toContain(
      "if (!this._qualitySwitchInProgress && !this._fullRecreateInFlight)",
    );
    expect(branch).toContain("this._childSourceUrls = []");
    expect(branch).toContain("this._childSourceIndex = -1");
    expect(branch).toContain("this._videoQualities = []");
    expect(branch).toContain('this._sourceSignature = ""');
  });

  it("resets _sourceSignature when all <source> children are removed", () => {
    const start = source.indexOf("private _watchSourceChildren(): void");
    const end = source.indexOf("private _reloadTrackSrc(", start);
    expect(start).toBeGreaterThan(0);
    expect(end).toBeGreaterThan(start);
    const branch = source.slice(start, end);

    expect(branch).toContain("if (!next)");
    expect(branch).toContain('this._sourceSignature = ""');
  });
});
