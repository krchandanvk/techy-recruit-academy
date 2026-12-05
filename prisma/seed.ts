// Idempotent seed: categories, all courses (with modules), and plans.
// Runs on every Vercel build (see "vercel-build" in package.json). Safe to re-run.
import { PrismaClient, PlanType } from "@prisma/client";
import { CATEGORIES, COURSES } from "../src/data/courses";
import { PLANS, DURATIONS, type Duration } from "../src/lib/pricing";

const prisma = new PrismaClient();

const TYPE_MAP: Record<string, PlanType> = {
  single: PlanType.SINGLE,
  pick3: PlanType.PICK_N,
  pick5: PlanType.PICK_N,
  path: PlanType.PATH,
  all: PlanType.ALL_ACCESS,
};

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

  for (const p of PLANS) {
    for (const d of Object.keys(DURATIONS) as Duration[]) {
      const code = `${p.type}-${d}`;
      const data = {
        name: `${p.name} (${DURATIONS[d].label})`,
        type: TYPE_MAP[p.type],
        credits: p.credits ?? null,
        mrp: p.type === "single" ? (d === "6m" ? 1499 : 2499) : p.mrp,
        price: p.price[d],
        floorPrice: p.price[d],
        durationMonths: DURATIONS[d].paidMonths,
        bonusMonths: DURATIONS[d].bonusMonths,
      };
      await prisma.plan.upsert({ where: { code }, update: data, create: { code, ...data } });
    }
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
