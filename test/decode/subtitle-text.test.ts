import { describe, expect, it } from "vitest";
import { parseTextCues, srtToVtt } from "../../src/decode/SubtitleText";
import { buildVttFromSegments } from "../../src/source/HlsFallback";
import { Storyboard } from "../../src/utils/Storyboard";

// A subtitle file is written with whatever line ends its editor used. WebVTT
// (W3C WebVTT §4.1, "WebVTT line terminator") allows CRLF, LF or CR, and SRT
// files in the wild are mostly CRLF with a UTF-8 BOM — the shape of the
// sidecar that showed one cue at 0:49 and nothing for the rest of the film.

const SRT_LINES = [
  "1",
  "00:00:49,120 --> 00:00:51,000",
  "Hello",
  "world",
  "",
  "2",
  "00:01:02,500 --> 00:01:04,250",
  "Second",
  "",
  "3",
  "01:25:50,000 --> 01:25:53,360",
  "Last",
  "",
];

const EXPECTED = [
  { start: 49.12, end: 51, text: "Hello\nworld" },
  { start: 62.5, end: 64.25, text: "Second" },
  { start: 5150, end: 5153.36, text: "Last" },
];

const join = (lines: string[], eol: string) => lines.join(eol);
// Every terminator the format allows, taken in turn line by line.
const mixed = (lines: string[]) => {
  const eols = ["\r\n", "\n", "\r"];
  return lines.reduce(
    (out, line, i) => (i === 0 ? line : out + eols[i % 3] + line),
    "",
  );
};

const close = (got: { start: number; end: number; text?: string }[]) =>
  got.map((c) => ({
    start: Math.round(c.start * 1000) / 1000,
    end: Math.round(c.end * 1000) / 1000,
    text: c.text,
  }));

describe("parseTextCues", () => {
  it("reads an LF file", () => {
    expect(close(parseTextCues(join(SRT_LINES, "\n")))).toEqual(EXPECTED);
  });

  it("reads a CRLF file with a UTF-8 BOM, decoded the way a fetched track is", async () => {
    const body = new TextEncoder().encode(join(SRT_LINES, "\r\n"));
    const bytes = new Uint8Array(3 + body.length);
    bytes.set([0xef, 0xbb, 0xbf]);
    bytes.set(body, 3);
    const text = await new Response(bytes).text();
    expect(close(parseTextCues(text))).toEqual(EXPECTED);
  });

  it("reads a CRLF string that still carries the BOM", () => {
    const text = "\uFEFF" + join(SRT_LINES, "\r\n");
    expect(close(parseTextCues(text))).toEqual(EXPECTED);
  });

  it("reads a CR-only file", () => {
    expect(close(parseTextCues(join(SRT_LINES, "\r")))).toEqual(EXPECTED);
  });

  it("reads a file that mixes CRLF, LF and CR", () => {
    expect(close(parseTextCues(mixed(SRT_LINES)))).toEqual(EXPECTED);
  });

  it("reads a CRLF WebVTT file with a header", () => {
    const vtt = [
      "WEBVTT",
      "",
      "00:00:49.120 --> 00:00:51.000 align:start",
      "Hello",
      "world",
      "",
      "00:01:02.500 --> 00:01:04.250",
      "Second",
      "",
      "01:25:50.000 --> 01:25:53.360",
      "Last",
      "",
    ];
    expect(close(parseTextCues("\uFEFF" + join(vtt, "\r\n")))).toEqual(
      EXPECTED,
    );
    expect(close(parseTextCues(join(vtt, "\r")))).toEqual(EXPECTED);
  });

  it("replaces a NULL with U+FFFD, as WebVTT parsing does", () => {
    const text = join(["00:00:01,000 --> 00:00:02,000", "a\u0000b", ""], "\r\n");
    expect(parseTextCues(text)[0].text).toBe("a\uFFFDb");
  });
});

describe("srtToVtt", () => {
  const lf = srtToVtt(join(SRT_LINES, "\n"));

  it("keeps every line break of a CR-only file", () => {
    expect(srtToVtt(join(SRT_LINES, "\r"))).toBe(lf);
  });

  it("gives a CRLF file with a BOM the same WebVTT as an LF one", () => {
    expect(srtToVtt("\uFEFF" + join(SRT_LINES, "\r\n"))).toBe(lf);
  });

  it("gives a mixed file the same WebVTT as an LF one", () => {
    expect(srtToVtt(mixed(SRT_LINES))).toBe(lf);
  });
});

describe("buildVttFromSegments", () => {
  const segment = [
    "WEBVTT",
    "X-TIMESTAMP-MAP=MPEGTS:900000,LOCAL:00:00:00.000",
    "",
    "00:00:01.000 --> 00:00:02.000",
    "One",
    "",
    "00:00:03.000 --> 00:00:04.000",
    "Two",
    "",
  ];
  const lf = buildVttFromSegments([join(segment, "\n")]);

  it("splits the cues of a CR-only segment", () => {
    expect(buildVttFromSegments([join(segment, "\r")])).toBe(lf);
  });

  it("gives CRLF and mixed segments the same document as LF", () => {
    expect(buildVttFromSegments(["\uFEFF" + join(segment, "\r\n")])).toBe(lf);
    expect(buildVttFromSegments([mixed(segment)])).toBe(lf);
  });
});

describe("Storyboard.parseVtt", () => {
  const track = [
    "WEBVTT",
    "",
    "00:00:00.000 --> 00:00:05.000",
    "sheet.jpg#xywh=0,0,160,90",
    "",
    "00:00:05.000 --> 00:00:10.000",
    "sheet.jpg#xywh=160,0,160,90",
    "",
  ];
  const base = "https://example.test/thumbs/track.vtt";
  const tile = (text: string) =>
    Storyboard.parseVtt(text, base)?.tileAt(7) ?? null;

  it("reads CRLF, CR-only and mixed tracks like an LF one", () => {
    const lf = tile(join(track, "\n"));
    expect(lf).toMatchObject({ x: 160, width: 160 });
    expect(tile(join(track, "\r\n"))).toEqual(lf);
    expect(tile(join(track, "\r"))).toEqual(lf);
    expect(tile(mixed(track))).toEqual(lf);
  });
});
