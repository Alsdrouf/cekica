import assert from "node:assert/strict";
import { test } from "node:test";

import { readVideoId, searchesFor } from "../src/admin/youtube.js";

void test("reconnaît les liens YouTube, et seulement eux", () => {
  const id = "dQw4w9WgXcQ";
  for (const link of [
    `https://www.youtube.com/watch?v=${id}&t=42s`,
    `https://youtu.be/${id}?si=abc`,
    `youtube.com/shorts/${id}`,
    `https://music.youtube.com/watch?v=${id}&list=xyz`,
    `  https://m.youtube.com/watch?app=desktop&v=${id} `,
  ]) {
    assert.equal(readVideoId(link), id, link);
  }
  for (const other of [
    "Rick Astley",
    "https://www.youtube.com/@RickAstleyYT",
    `https://youtube.com.evil.test/watch?v=${id}`,
    `https://evil.test/youtube.com/watch?v=${id}`,
    "https://youtu.be/../../x",
  ]) {
    assert.equal(readVideoId(other), null, other);
  }
});

void test("nettoie le titre d'une vidéo", () => {
  const first = (title: string, author: string): string | undefined =>
    searchesFor({ title, author })[0];
  assert.equal(
    first(
      "Rick Astley - Never Gonna Give You Up (Official Video) (4K Remaster)",
      "Rick Astley",
    ),
    "Rick Astley Never Gonna Give You Up",
  );
  assert.equal(
    first("Bohemian Rhapsody", "Queen - Topic"),
    "Queen Bohemian Rhapsody",
  );
  assert.equal(
    first("Stromae - Papaoutai (Clip Officiel)", "StromaeVEVO"),
    "Stromae Papaoutai",
  );
  // Ce qui est entre parenthèses peut faire partie du titre.
  assert.deepEqual(
    searchesFor({
      title: "Gorillaz - Clint Eastwood (Ed Case Remix)",
      author: "Gorillaz",
    }),
    ["Gorillaz Clint Eastwood (Ed Case Remix)", "Gorillaz Clint Eastwood"],
  );
});
