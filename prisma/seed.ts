// Idempotent seed: categories, all courses (with modules), and plans.
// Runs on every Vercel build (see "vercel-build" in package.json). Safe to re-run.
import { PrismaClient, PlanType } from "@prisma/client";
import { CATEGORIES, COURSES } from "../src/data/courses";

const prisma = new PrismaClient();

// Pricing v2: FINAL prices, inclusive of 18% GST (must match src/lib/pricing.ts TIERS).
const PLANS_V2 = [
  { code: "single", name: "Single course", type: PlanType.SINGLE, credits: null, mrp: 1499, price: 699, months: 6, priceUsd: 8.99, mrpUsd: 19 },
  { code: "career_path", name: "Career Course", type: PlanType.PATH, credits: null, mrp: 5996, price: 2396, months: 12, priceUsd: 29.99, mrpUsd: 75 },
  { code: "pick_10", name: "Pick Any 10", type: PlanType.PICK_N, credits: 10, mrp: 14990, price: 4990, months: 12, priceUsd: 59.99, mrpUsd: 179 },
  { code: "all_access", name: "All-Access", type: PlanType.ALL_ACCESS, credits: null, mrp: 74950, price: 19950, months: 24, priceUsd: 239.99, mrpUsd: 899 },
];

async function main() {
  for (const [i, c] of CATEGORIES.entries()) {
    await prisma.category.upsert({
      where: { id: c.id },
      update: { name: c.name, order: i },
      create: { id: c.id, name: c.name, order: i },
    });
  }

  for (const c of COURSES) {
    const course = await prisma.course.upsert({
      where: { num: c.num },
      update: { slug: c.slug, title: c.title, categoryId: c.category, level: c.level, weeks: c.weeks, outcomes: [c.outcome] },
      create: {
        num: c.num, slug: c.slug, title: c.title, categoryId: c.category, level: c.level, weeks: c.weeks,
        languages: ["hinglish", "english"], outcomes: [c.outcome],
      },
    });
    const existing = await prisma.module.count({ where: { courseId: course.id } });
    if (existing === 0) {
      await prisma.module.createMany({
        data: c.modules.map((title, order) => ({ courseId: course.id, title, order })),
      });
    }
  }

  const v2Codes = PLANS_V2.map((p) => p.code);
  await prisma.plan.updateMany({ where: { code: { notIn: v2Codes } }, data: { isActive: false } });
  for (const p of PLANS_V2) {
    const data = {
      name: p.name, type: p.type, credits: p.credits, mrp: p.mrp, price: p.price, floorPrice: p.price,
      durationMonths: p.months, bonusMonths: 0, priceUsd: p.priceUsd, mrpUsd: p.mrpUsd, gstInclusive: true, isActive: true,
    };
    await prisma.plan.upsert({ where: { code: p.code }, update: data, create: { code: p.code, ...data } });
  }

  const counts = await Promise.all([prisma.category.count(), prisma.course.count(), prisma.plan.count()]);
  console.log(`Seed done: ${counts[0]} categories, ${counts[1]} courses, ${counts[2]} plans`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
