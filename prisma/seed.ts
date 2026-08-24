import { PrismaClient } from "@prisma/client";
import { catalog } from "../src/content/catalog";

const prisma = new PrismaClient();

async function main() {
  for (const p of catalog) {
    const product = await prisma.product.upsert({
      where: { slug: p.slug },
      update: {
        name: p.name,
        subtitle: p.subtitle,
        category: p.category,
        priceCents: p.priceCents,
        description: p.description,
        fabric: p.fabric,
        fit: p.fit,
        wash: p.wash,
        shippingInfo: p.shippingInfo,
        returnsInfo: p.returnsInfo,
        sizes: JSON.stringify(p.sizes),
        details: p.details ? JSON.stringify(p.details) : null,
        featured: p.featured ?? false,
        sortOrder: p.sortOrder,
        inventory: p.inventory,
      },
      create: {
        slug: p.slug,
        name: p.name,
        subtitle: p.subtitle,
        category: p.category,
        priceCents: p.priceCents,
        description: p.description,
        fabric: p.fabric,
        fit: p.fit,
        wash: p.wash,
        shippingInfo: p.shippingInfo,
        returnsInfo: p.returnsInfo,
        sizes: JSON.stringify(p.sizes),
        details: p.details ? JSON.stringify(p.details) : null,
        featured: p.featured ?? false,
        sortOrder: p.sortOrder,
        inventory: p.inventory,
      },
    });

    await prisma.colorway.deleteMany({ where: { productId: product.id } });
    await prisma.colorway.createMany({
      data: p.colorways.map((c, i) => ({
        productId: product.id,
        name: c.name,
        slug: c.slug,
        swatchHex: c.swatchHex,
        sortOrder: i,
      })),
    });
  }
  console.log(`Seeded ${catalog.length} products from THE OUTGROWN COLLECTION.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
