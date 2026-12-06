import { readCourseContent } from "@/lib/content-import";
const n = Number(process.argv[2]);
const ls = readCourseContent(n)!;
let q = 0, min = 0;
for (const l of ls) { q += l.questions.length; min += l.durationSec / 60; console.log(l.file, l.type, l.questions.length, (l.bodyHi||"").includes("## O") && (l.bodyEn||"").includes("## O") ? "O" : "noO"); }
console.log("lessons", ls.length, "questions", q, "minutes", min);
