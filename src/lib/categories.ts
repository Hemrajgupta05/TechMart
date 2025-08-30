export const categories = [
  'electronics',
  'jewelery',
  "men's clothing",
  "women's clothing",
] as const;

export type Category = typeof categories[number];

export const categoryImages: Record<Category, string> = {
  'electronics': 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop&crop=center',
  'jewelery': 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=300&fit=crop&crop=center',
  "men's clothing": 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&crop=center',
  "women's clothing": 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=400&h=300&fit=crop&crop=center',
};

export const getCategoryImage = (category: string): string => {
  return categoryImages[category as Category] || categoryImages.electronics;
};
