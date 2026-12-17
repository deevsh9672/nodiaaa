import { BagItem, Product } from "../types";

export const WHATSAPP_NUMBER = "917340477023";
export const WHATSAPP_DISPLAY = "+91 89206 08191";
export const STORE_EMAIL = "vapeshop2464@gmail.com";
export const FREE_DELIVERY_THRESHOLD = 3000;
export const EXPRESS_DELIVERY_FEE = 150;

export function buildGenericWaUrl(
  message: string,
  waNumber = WHATSAPP_NUMBER
): string {
  return `https://wa.me/${waNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProductWaUrl(
  product: Product,
  flavor?: string,
  qty = 1,
  waNumber = WHATSAPP_NUMBER
): string {
  const chosenFlavor = flavor || product.flavor || "Standard";
  const total = product.price * qty;
  const origin =
    typeof window !== "undefined"
      ? window.location.origin
      : "https://vapeshopnoidaa.in";
  const lines = [
    "Hello,",
    "I want to order",
    "",
    `Product Name: ${product.name}`,
    `Price: ₹${product.price}`,
    qty > 1 ? `Quantity: ${qty} (Total: ₹${total})` : null,
    `Flavor: ${chosenFlavor}`,
    "",
    `Website: ${origin}/products/${product.slug}`,
    "",
    "Please confirm availability.",
  ].filter(Boolean);
  return buildGenericWaUrl(lines.join("\n"), waNumber);
}

export function buildBagWaUrl(
  items: BagItem[],
  customer: { name?: string; area?: string; address?: string },
  options?: {
    waNumber?: string;
    freeThreshold?: number;
    deliveryFee?: number;
  }
): string {
  const waNumber = options?.waNumber || WHATSAPP_NUMBER;
  const freeThreshold = options?.freeThreshold ?? FREE_DELIVERY_THRESHOLD;
  const baseFee = options?.deliveryFee ?? EXPRESS_DELIVERY_FEE;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );
  const deliveryFee =
    subtotal >= freeThreshold || subtotal === 0 ? 0 : baseFee;
  const grandTotal = subtotal + deliveryFee;

  const itemLines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} (${item.flavor}) × ${item.quantity} = ₹${
        item.product.price * item.quantity
      }`
  );

  const lines = [
    "Hello Vape Shop Noida, I would like to place an express order:",
    "",
    ...itemLines,
    "",
    `Subtotal (10% OFF applied): ₹${subtotal}`,
    `Delivery: ${deliveryFee === 0 ? "FREE Express Delivery" : `₹${deliveryFee}`}`,
    `Total Payable: ₹${grandTotal}`,
    customer.area ? `Area: ${customer.area}` : null,
    customer.name ? `Name: ${customer.name}` : null,
    customer.address ? `Address / Landmark: ${customer.address}` : null,
    "",
    "Please share live sealed-box photo & UPI details.",
  ].filter((l) => l !== null);

  return buildGenericWaUrl(lines.join("\n"), waNumber);
}

export function getSavings(product: Product): number {
  if (!product.originalPrice || product.originalPrice <= product.price) {
    return Math.round(product.price * 0.1111);
  }
  return product.originalPrice - product.price;
}

export function getProductImageSrc(image: string): string {
  if (!image) return "/assets/og-vape-shop.webp";
  if (image.startsWith("/") || image.startsWith("http")) return image;
  return `/assets/products/${image}`;
}

export function matchesCollection(product: Product, slug: string): boolean {
  if (!slug || slug === "shop") return true;
  const s = slug.toLowerCase();
  const cat = (product.category || "").toLowerCase();
  const brand = (product.brand || "").toLowerCase();
  const name = (product.name || "").toLowerCase();
  const desc = (product.description || "").toLowerCase();

  if (s === "disposable-vape") {
    return (
      cat === "disposable-vape" ||
      cat === "elf-bar" ||
      cat === "iget" ||
      cat === "nasty" ||
      (product.puffCount !== null && product.puffCount > 0)
    );
  }
  if (s === "elf-bar") return cat === "elf-bar" || brand === "elf bar";
  if (s === "iget") return cat === "iget" || brand === "iget";
  if (s === "nasty") return cat === "nasty" || brand === "nasty";
  if (s === "lost-mary") {
    return (
      name.includes("lost mary") ||
      brand.includes("lost mary") ||
      cat === "lost-mary" ||
      name.includes("raya d3")
    );
  }
  if (s === "rechargeable-vape") {
    return (
      (product.puffCount !== null && product.puffCount >= 5000) ||
      desc.includes("rechargeable") ||
      desc.includes("type-c")
    );
  }
  return cat === s;
}
