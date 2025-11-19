import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);
  const adminUser = await prisma.user.upsert({
    where: { email: 'admin@bebecomce.com' },
    update: {},
    create: {
      email: 'admin@bebecomce.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });
  console.log('✅ Created admin user:', adminUser.email);

  // Create customer user
  const customerPassword = await bcrypt.hash('customer123', 10);
  const customerUser = await prisma.user.upsert({
    where: { email: 'customer@example.com' },
    update: {},
    create: {
      email: 'customer@example.com',
      password: customerPassword,
      name: 'John Doe',
      role: 'CUSTOMER',
    },
  });
  console.log('✅ Created customer user:', customerUser.email);

  // Create categories
  const babyClothes = await prisma.category.upsert({
    where: { slug: 'baby-clothes' },
    update: {},
    create: {
      name: 'Baby Clothes',
      slug: 'baby-clothes',
      description: 'Comfortable and adorable clothing for babies',
    },
  });

  const toddlerClothes = await prisma.category.upsert({
    where: { slug: 'toddler-clothes' },
    update: {},
    create: {
      name: 'Toddler Clothes',
      slug: 'toddler-clothes',
      description: 'Stylish and durable clothing for toddlers',
    },
  });

  const accessories = await prisma.category.upsert({
    where: { slug: 'accessories' },
    update: {},
    create: {
      name: 'Accessories',
      slug: 'accessories',
      description: 'Hats, socks, bibs, and more',
    },
  });

  console.log('✅ Created categories');

  // Create products
  const products = [
    {
      name: 'Organic Cotton Onesie',
      slug: 'organic-cotton-onesie',
      description: 'Soft and breathable organic cotton onesie perfect for sensitive skin',
      price: 24.99,
      stock: 50,
      categoryId: babyClothes.id,
      images: [
        '/images/products/onesie-1.jpg',
        '/images/products/onesie-2.jpg',
      ],
    },
    {
      name: 'Baby Romper Set',
      slug: 'baby-romper-set',
      description: 'Adorable romper set with matching hat',
      price: 34.99,
      stock: 30,
      categoryId: babyClothes.id,
      images: ['/images/products/romper-1.jpg'],
    },
    {
      name: 'Toddler Denim Jacket',
      slug: 'toddler-denim-jacket',
      description: 'Stylish denim jacket for toddlers, perfect for any season',
      price: 44.99,
      stock: 25,
      categoryId: toddlerClothes.id,
      images: ['/images/products/jacket-1.jpg'],
    },
    {
      name: 'Toddler Summer Dress',
      slug: 'toddler-summer-dress',
      description: 'Light and airy summer dress with floral print',
      price: 29.99,
      stock: 40,
      categoryId: toddlerClothes.id,
      images: [
        '/images/products/dress-1.jpg',
        '/images/products/dress-2.jpg',
      ],
    },
    {
      name: 'Baby Sun Hat',
      slug: 'baby-sun-hat',
      description: 'Protective sun hat with adjustable strap',
      price: 14.99,
      stock: 60,
      categoryId: accessories.id,
      images: ['/images/products/hat-1.jpg'],
    },
    {
      name: 'Organic Cotton Bib Set',
      slug: 'organic-cotton-bib-set',
      description: 'Set of 3 organic cotton bibs with cute prints',
      price: 19.99,
      stock: 45,
      categoryId: accessories.id,
      images: ['/images/products/bib-1.jpg'],
    },
    {
      name: 'Baby Socks Bundle',
      slug: 'baby-socks-bundle',
      description: 'Bundle of 6 pairs of soft cotton socks',
      price: 12.99,
      stock: 100,
      categoryId: accessories.id,
      images: ['/images/products/socks-1.jpg'],
    },
    {
      name: 'Fleece Baby Pajamas',
      slug: 'fleece-baby-pajamas',
      description: 'Warm and cozy fleece pajamas for better sleep',
      price: 32.99,
      stock: 35,
      categoryId: babyClothes.id,
      images: ['/images/products/pajamas-1.jpg'],
    },
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: {},
      create: product,
    });
  }

  console.log('✅ Created', products.length, 'products');

  // Create a cart for the customer
  const cart = await prisma.cart.create({
    data: {
      userId: customerUser.id,
      items: {
        create: [
          {
            productId: (await prisma.product.findFirst({ where: { slug: 'organic-cotton-onesie' } }))!.id,
            quantity: 2,
          },
          {
            productId: (await prisma.product.findFirst({ where: { slug: 'baby-sun-hat' } }))!.id,
            quantity: 1,
          },
        ],
      },
    },
  });

  console.log('✅ Created cart for customer');

  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
