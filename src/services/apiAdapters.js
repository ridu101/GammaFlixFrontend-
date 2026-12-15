export function unwrapApiItems(payload) {
  if (Array.isArray(payload?.data)) return payload.data;
  if (Array.isArray(payload?.data?.items)) return payload.data.items;
  if (Array.isArray(payload?.items)) return payload.items;
  return [];
}

export function normalizeCatalogItem(item) {
  if (!item) return null;
  const type = item.type || "video";
  const title = item.name || item.title || "";
  return {
    ...item,
    id: item.slug || String(item.id),
    slug: item.slug,
    title,
    name: title,
    poster: item.image || item.poster || "",
    backdrop: item.image || item.backdrop || "",
    image: item.image || item.poster || "",
    description: item.desc || item.description || "",
    type:
      type === "movies"
        ? "movie"
        : type === "tv"
          ? "channel"
          : type === "kids"
            ? "cartoon"
            : type === "drama"
              ? "drama"
              : type === "sports"
                ? "sport"
                : type === "music"
                  ? "music"
                  : type,
    genres: item.category_name ? [item.category_name] : item.genres || [],
    category: item.category_name || item.category || "",
    isFeatured: false,
    isTrending: false,
  };
}

export function getCatalogCategories(items = []) {
  const categories = items.flatMap((item) => [
    ...(Array.isArray(item?.genres) ? item.genres : []),
    item?.category,
  ]);

  return [...new Set(
    categories
      .filter((category) => typeof category === "string")
      .map((category) => category.trim())
      .filter((category) => category && category.toLowerCase() !== "all")
  )];
}

