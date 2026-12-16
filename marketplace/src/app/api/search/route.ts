
import { NextRequest, NextResponse } from "next/server";

const products = [
  {
    id: 1,
    title: "گوشی موبایل سامسونگ Galaxy A55",
    price: 18500000,
    image: null,
    shop: "فروشگاه دیجیتال",
  },
  {
    id: 2,
    title: "گوشی سامسونگ Galaxy S24 Ultra",
    price: 68900000,
    image: null,
    shop: "موبایل سنتر",
  },
  {
    id: 3,
    title: "هدفون بلوتوثی سامسونگ Buds FE",
    price: 3200000,
    image: null,
    shop: "صوتی تصویری پلاس",
  },
  {
    id: 4,
    title: "لپ‌تاپ ایسوس Vivobook",
    price: 42500000,
    image: null,
    shop: "فروشگاه لپ‌تاپ",
  },
  {
    id: 5,
    title: "ساعت هوشمند سامسونگ Galaxy Watch",
    price: 8900000,
    image: null,
    shop: "تک شاپ",
  },
  {
    id: 6,
    title: "اسپیکر بلوتوثی قابل حمل",
    price: 2100000,
    image: null,
    shop: "صوتی پلاس",
  },
  {
    id: 7,
    title: "آیفون 16 پرو",
    price: 98500000,
    image: null,
    shop: "اپل استور",
  },
  {
    id: 8,
    title: "کنسول بازی پلی استیشن 5",
    price: 36500000,
    image: null,
    shop: "گیم سنتر",
  },
];

function normalizeText(value: string) {
  return value
    .toLowerCase()
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\s+/g, " ")
    .trim();
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q") ?? "";
  const normalizedQuery = normalizeText(query);

  if (normalizedQuery.length < 4) {
    return NextResponse.json({
      results: [],
      total: 0,
    });
  }

  const results = products.filter((product) =>
    normalizeText(product.title).includes(normalizedQuery)
  );

  return NextResponse.json({
    results,
    total: results.length,
  });
}
