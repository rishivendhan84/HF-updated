import 'dotenv/config';
import mongoose from 'mongoose';
import { pathToFileURL } from 'url';

import { connectDB, disconnectDB } from '../config/db.js';
import Category from '../models/Category.js';
import Vendor from '../models/Vendor.js';
import Review from '../models/Review.js';
import RealWedding from '../models/RealWedding.js';

import {
  CHENNAI_AREAS,
  CATEGORIES,
  CATEGORY_CONTENT,
  REVIEW_AUTHORS,
  REVIEW_TITLES,
  REVIEW_BODIES,
  REAL_WEDDINGS,
} from './data.js';

// --- tiny deterministic-ish random helpers --------------------------------
const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[rand(0, arr.length - 1)];
const pickN = (arr, n) => {
  const copy = [...arr];
  const out = [];
  while (out.length < n && copy.length) out.push(copy.splice(rand(0, copy.length - 1), 1)[0]);
  return out;
};
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
const img = (seed, w = 800, h = 600) => `https://picsum.photos/seed/${seed}/${w}/${h}`;
const round = (n, step) => Math.round(n / step) * step;

const VENDORS_PER_CATEGORY = 8;

function buildVendors(categoryDocs) {
  const vendors = [];
  const usedSlugs = new Set();

  for (const cat of categoryDocs) {
    const content = CATEGORY_CONTENT[cat.slug];
    for (let i = 0; i < VENDORS_PER_CATEGORY; i += 1) {
      const name = `${pick(content.namePrefixes)} ${pick(content.nameCores)}`;
      let slug = slugify(`${name}-${cat.slug}`);
      let n = 2;
      while (usedSlugs.has(slug)) slug = `${slugify(`${name}-${cat.slug}`)}-${n++}`;
      usedSlugs.add(slug);

      const [lo, hi] = content.priceRange;
      const priceStep = hi > 5000 ? 5000 : 50;
      const startingPrice = round(rand(lo, hi), priceStep);
      const span = hi - lo;
      const ratio = (startingPrice - lo) / span;
      const priceTier = ratio < 0.25 ? '$' : ratio < 0.5 ? '$$' : ratio < 0.78 ? '$$$' : '$$$$';

      const area = pick(CHENNAI_AREAS);
      const rating = Math.round((rand(40, 50) / 10) * 10) / 10; // 4.0–5.0
      const reviewCount = rand(8, 240);
      const services = pickN(content.services, rand(4, content.services.length));

      const gallery = Array.from({ length: 6 }, (_, g) => img(`${slug}-${g}`, 1000, 750));

      const packages = [
        {
          name: 'Essential',
          price: startingPrice,
          unit: content.priceUnit,
          includes: pickN(services, Math.min(3, services.length)),
        },
        {
          name: 'Signature',
          price: round(startingPrice * 1.6, priceStep),
          unit: content.priceUnit,
          includes: pickN(services, Math.min(5, services.length)),
        },
        {
          name: 'Premium',
          price: round(startingPrice * 2.4, priceStep),
          unit: content.priceUnit,
          includes: services,
        },
      ];

      const vendor = {
        name,
        slug,
        category: cat._id,
        categorySlug: cat.slug,
        city: 'Chennai',
        area,
        address: `${rand(1, 120)}, ${area}, Chennai, Tamil Nadu`,
        tagline: cat.tagline,
        about: `${name} is a ${cat.name.toLowerCase()} based in ${area}, Chennai, trusted by couples across the city. With a keen eye for detail and a warm, professional team, they bring years of experience to every celebration — big or small. ${pick(content.highlights)}.`,
        highlights: content.highlights,
        services,
        startingPrice,
        priceUnit: content.priceUnit,
        priceTier,
        packages,
        coverImage: img(`${slug}-cover`, 1200, 800),
        gallery,
        rating,
        reviewCount,
        capacityMin: content.hasCapacity ? rand(2, 5) * 100 : null,
        capacityMax: content.hasCapacity ? rand(8, 20) * 100 : null,
        phone: `+91 ${rand(70, 99)}${rand(100, 999)} ${rand(10000, 99999)}`,
        email: `hello@${slug.replace(/-/g, '')}.example.com`,
        website: `https://www.${slug.replace(/-/g, '')}.example.com`,
        featured: i < 2, // first two per category are featured
        verified: true,
        tags: [cat.name, area, ...pickN(services, 2)],
      };
      vendors.push(vendor);
    }
  }
  return vendors;
}

function buildReviews(vendorDocs) {
  const reviews = [];
  for (const vendor of vendorDocs) {
    const count = rand(2, 4);
    for (let i = 0; i < count; i += 1) {
      reviews.push({
        vendor: vendor._id,
        authorName: pick(REVIEW_AUTHORS),
        rating: rand(4, 5),
        title: pick(REVIEW_TITLES),
        body: pick(REVIEW_BODIES),
      });
    }
  }
  return reviews;
}

function buildRealWeddings() {
  return REAL_WEDDINGS.map((w, idx) => ({
    ...w,
    coverImage: img(`wedding-${w.slug}-cover`, 1400, 900),
    gallery: Array.from({ length: 6 }, (_, g) => img(`wedding-${w.slug}-${g}`, 1000, 750)),
    city: 'Chennai',
  }));
}

/** Wipe and repopulate every collection. */
export async function runSeed() {
  console.log('🌱 Seeding Happy database...');

  await Promise.all([
    Category.deleteMany({}),
    Vendor.deleteMany({}),
    Review.deleteMany({}),
    RealWedding.deleteMany({}),
  ]);

  const categoryDocs = await Category.insertMany(
    CATEGORIES.map((c, idx) => ({ ...c, order: idx }))
  );
  console.log(`   • ${categoryDocs.length} categories`);

  const vendorDocs = await Vendor.insertMany(buildVendors(categoryDocs));
  console.log(`   • ${vendorDocs.length} vendors`);

  const reviewDocs = await Review.insertMany(buildReviews(vendorDocs));
  console.log(`   • ${reviewDocs.length} reviews`);

  // Sync each vendor's rating/reviewCount with the generated reviews
  const byVendor = new Map();
  for (const r of reviewDocs) {
    const k = r.vendor.toString();
    const entry = byVendor.get(k) || { sum: 0, n: 0 };
    entry.sum += r.rating;
    entry.n += 1;
    byVendor.set(k, entry);
  }
  await Promise.all(
    vendorDocs.map((v) => {
      const e = byVendor.get(v._id.toString());
      if (!e) return null;
      v.rating = Math.round((e.sum / e.n) * 10) / 10;
      v.reviewCount = e.n;
      return v.save();
    })
  );

  const weddingDocs = await RealWedding.insertMany(buildRealWeddings());
  console.log(`   • ${weddingDocs.length} real weddings`);

  console.log('✔ Seed complete.');
  return { categories: categoryDocs.length, vendors: vendorDocs.length };
}

/** Seed only if the DB looks empty (used on server boot for the in-memory DB). */
export async function ensureSeeded() {
  const count = await Vendor.estimatedDocumentCount();
  if (count > 0) {
    console.log(`ℹ  Database already has ${count} vendors — skipping seed.`);
    return;
  }
  await runSeed();
}

// Allow running directly:  npm run seed
// (pathToFileURL handles Windows paths correctly, unlike a naive `file://` concat)
const isMain = process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;
if (isMain) {
  (async () => {
    try {
      await connectDB();
      await runSeed();
    } catch (err) {
      console.error('Seed failed:', err);
      process.exitCode = 1;
    } finally {
      await disconnectDB();
      await mongoose.connection.close().catch(() => {});
      process.exit();
    }
  })();
}
