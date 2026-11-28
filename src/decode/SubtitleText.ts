/**
 * Subtitle files the player reads as text: WebVTT and SRT held whole (a
 * `<track>`), and SRT handed to the browser's own WebVTT parser on the native
 * path. In-band text tracks do not come through here — FFmpeg decodes those
 * packet by packet (SubtitleDecoder).
 */

import type { SubtitleCue } from "../types";

/**
 * WebVTT or SRT text into cues. SRT has the same timestamp format with a comma
 * instead of a dot, so one parser reads both.
 */
export function parseTextCues(text: string): SubtitleCue[] {
  const cues: SubtitleCue[] = [];
  const blocks = text.split(/\n\n+/);
  for (const block of blocks) {
    const lines = block.trim().split("\n");
    for (let i = 0; i < lines.length; i++) {
      const match = lines[i].match(
        /(\d{2}):(\d{2}):(\d{2})[.,](\d{3})\s*-->\s*(\d{2}):(\d{2}):(\d{2})[.,](\d{3})/,
      );
      if (match) {
        const start =
          +match[1] * 3600 + +match[2] * 60 + +match[3] + +match[4] / 1000;
        const end =
          +match[5] * 3600 + +match[6] * 60 + +match[7] + +match[8] / 1000;
        const cueText = lines
          .slice(i + 1)
          .join("\n")
          .trim();
        if (cueText) cues.push({ start, end, text: cueText });
        break;
      }
    }
  }
  return cues;
}

/**
 * SRT → WebVTT. A `<track>` element only speaks WebVTT, and the two formats
 * differ by a header and a decimal separator, so the conversion is textual.
 * (The canvas path parses SRT itself, parseTextCues; here the browser does the
 * parsing and only needs to be handed the dialect it knows.)
 */
export function srtToVtt(text: string): string {
  return (
    "WEBVTT\n\n" +
    text
      .replace(/\r/g, "")
      .replace(/(\d{2}:\d{2}:\d{2}),(\d{3})/g, "$1.$2")
  );
}
