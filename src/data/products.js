export const PRODUCTS = [
  {
    id: 1,
    name: 'RUSH Oversized Tee',
    price: 3500,
    category: 'Essentials',
    tag: 'discounted',
    description: 'Constructed from 240GSM combed luxury organic cotton. Relaxed silhouette with a tight ribbed crewneck collar.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'White', class: 'bg-white border-neutral-300' },
      { name: 'Grey', class: 'bg-[#6b7280] border-transparent' }
    ],
    image: '/tee.png'
  },
  {
    id: 2,
    name: 'Classic Loopback Hoodie',
    price: 8500,
    category: 'Outerwear',
    tag: 'limited',
    description: 'Engineered from 480GSM ultra-heavyweight cotton loopback. Features a double-lined structured hood and drop shoulder.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Graphite', class: 'bg-[#374151] border-transparent' },
      { name: 'Sand', class: 'bg-[#d1c2a5] border-transparent' }
    ],
    image: '/hoodie.png'
  },
  {
    id: 3,
    name: 'Techwear Bomber Jacket',
    price: 11500,
    category: 'Outerwear',
    tag: 'top-sale',
    description: 'Crafted with premium matte water-repellent nylon shell. Fully lined with satin, featuring double utility zipper.',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Olive', class: 'bg-[#3f4b3b] border-transparent' }
    ],
    image: '/bomber.png'
  },
  {
    id: 4,
    name: 'Streetwear Cargo Joggers',
    price: 7900,
    category: 'Bottoms',
    tag: 'top-sale',
    description: 'Constructed from premium heavyweight stretch-cotton twill. Features deep dual-cargo utility pockets and drawstrings.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Khaki', class: 'bg-[#7c725d] border-transparent' }
    ],
    image: '/pants.png'
  },
  {
    id: 5,
    name: 'Vanguard Crewneck Sweatshirt',
    price: 6800,
    category: 'Outerwear',
    tag: 'limited',
    description: 'Luxury heavyweight crewneck with drop shoulder. Ribbed collar and double stitched hems.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Graphite', class: 'bg-[#374151] border-transparent' },
      { name: 'Grey', class: 'bg-[#6b7280] border-transparent' }
    ],
    image: '/hoodie.png'
  },
  {
    id: 6,
    name: 'Essential Boxy Tee',
    price: 2800,
    category: 'Essentials',
    tag: 'discounted',
    description: 'Comfy everyday drop-shoulder crop t-shirt. Ideal for layering with jackets.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'White', class: 'bg-white border-neutral-300' },
      { name: 'Sand', class: 'bg-[#d1c2a5] border-transparent' }
    ],
    image: '/tee.png'
  },
  {
    id: 7,
    name: 'Boutique Cargo Shorts',
    price: 4200,
    category: 'Bottoms',
    tag: 'discounted',
    description: 'Street utility shorts with functional side pockets and comfortable elastic waist.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Khaki', class: 'bg-[#7c725d] border-transparent' },
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Olive', class: 'bg-[#3f4b3b] border-transparent' }
    ],
    image: '/pants.png'
  },
  {
    id: 8,
    name: 'Heavyweight Vintage Tee',
    price: 3900,
    category: 'Essentials',
    tag: 'limited',
    description: 'Vintage washed cotton tee with custom distressed details along collar and cuffs.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Graphite', class: 'bg-[#374151] border-transparent' },
      { name: 'Grey', class: 'bg-[#6b7280] border-transparent' }
    ],
    image: '/tee.png'
  },
  {
    id: 9,
    name: 'Utility Windbreaker',
    price: 9200,
    category: 'Outerwear',
    tag: 'top-sale',
    description: 'Lightweight zip windbreaker. Water-resistant and breathable for transitional weather.',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Olive', class: 'bg-[#3f4b3b] border-transparent' }
    ],
    image: '/bomber.png'
  },
  {
    id: 10,
    name: 'Elite Track Pants',
    price: 6500,
    category: 'Bottoms',
    tag: 'limited',
    description: 'Tapered fit training track pants. Features zipper pockets and custom side panel stripes.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Grey', class: 'bg-[#6b7280] border-transparent' }
    ],
    image: '/pants.png'
  },
  {
    id: 11,
    name: 'Minimalist Hooded Jacket',
    price: 10500,
    category: 'Outerwear',
    tag: 'top-sale',
    description: 'Matte nylon zipped jacket with a concealed hood. Clean hardware styling.',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Sand', class: 'bg-[#d1c2a5] border-transparent' },
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' }
    ],
    image: '/hoodie.png'
  },
  {
    id: 12,
    name: 'Summer Linen Shorts',
    price: 3400,
    category: 'Bottoms',
    tag: 'discounted',
    description: 'Premium linen blend shorts. Perfect lightweight option for hot summer days.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Sand', class: 'bg-[#d1c2a5] border-transparent' },
      { name: 'White', class: 'bg-white border-neutral-300' }
    ],
    image: '/pants.png'
  },
  {
    id: 13,
    name: 'Vanguard Graphic Tee',
    price: 3200,
    category: 'Essentials',
    tag: 'top-sale',
    description: 'Screen-printed graphic cotton tee. High-definition puff print branding details.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' }
    ],
    image: '/tee.png'
  },
  {
    id: 14,
    name: 'Retro Athletic Hoodie',
    price: 8900,
    category: 'Outerwear',
    tag: 'discounted',
    description: 'Relaxed athletic fits with retro color-block styling. Fleece inner-lined.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Grey', class: 'bg-[#6b7280] border-transparent' }
    ],
    image: '/hoodie.png'
  },
  {
    id: 15,
    name: 'Urban Cargo Pants',
    price: 7500,
    category: 'Bottoms',
    tag: 'limited',
    description: 'Premium twill utility cargo trousers. Durable pockets and custom straps.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Olive', class: 'bg-[#3f4b3b] border-transparent' },
      { name: 'Khaki', class: 'bg-[#7c725d] border-transparent' },
      { name: 'Black', class: 'bg-[#0d0d0d] border-white/20' }
    ],
    image: '/pants.png'
  }
];
