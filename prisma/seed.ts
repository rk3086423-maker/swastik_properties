import { PrismaClient } from "@prisma/client";
import { hash } from "bcrypt";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create admin user
  const adminPassword = await hash("admin123", 10);
  const admin = await prisma.user.upsert({
    where: { email: "admin@propertyhub.com" },
    update: {},
    create: {
      name: "Admin User",
      email: "admin@propertyhub.com",
      password: adminPassword,
      phone: "+91 98765 43210",
      role: "ADMIN",
    },
  });
  console.log("Created admin:", admin.email);

  // Create seller users
  const sellerPassword = await hash("seller123", 10);
  const seller1 = await prisma.user.upsert({
    where: { email: "rahul@example.com" },
    update: {},
    create: {
      name: "Rahul Sharma",
      email: "rahul@example.com",
      password: sellerPassword,
      phone: "+91 99887 76655",
      role: "SELLER",
    },
  });

  const seller2 = await prisma.user.upsert({
    where: { email: "priya@example.com" },
    update: {},
    create: {
      name: "Priya Patel",
      email: "priya@example.com",
      password: sellerPassword,
      phone: "+91 88776 65544",
      role: "SELLER",
    },
  });
  console.log("Created sellers:", seller1.email, seller2.email);

  // Create buyer users
  const buyerPassword = await hash("buyer123", 10);
  const buyer1 = await prisma.user.upsert({
    where: { email: "amit@example.com" },
    update: {},
    create: {
      name: "Amit Kumar",
      email: "amit@example.com",
      password: buyerPassword,
      phone: "+91 77665 54433",
      role: "BUYER",
    },
  });

  const buyer2 = await prisma.user.upsert({
    where: { email: "sneha@example.com" },
    update: {},
    create: {
      name: "Sneha Gupta",
      email: "sneha@example.com",
      password: buyerPassword,
      phone: "+91 66554 43322",
      role: "BUYER",
    },
  });
  console.log("Created buyers:", buyer1.email, buyer2.email);

  // Sample property images
  const sampleImages = {
    flat: [
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800",
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800",
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800",
    ],
    house: [
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800",
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
    ],
    land: [
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800",
      "https://images.unsplash.com/photo-1628624747186-a941c476b7ef?w=800",
    ],
  };

  // Create properties
  const properties = [
    {
      title: "Luxurious 3 BHK Flat in Powai",
      price: 18500000,
      propertyType: "FLAT" as const,
      bhk: 3,
      location: "Powai, Mumbai",
      address: "Wing A, Flat 1201, Hiranandani Gardens, Powai",
      areaSqft: 1650,
      facing: "East",
      propertyAge: "1-3 years",
      description: "A stunning 3 BHK flat in the heart of Powai with beautiful garden views. This modern home features premium finishes, modular kitchen, and is part of a gated community with excellent amenities including swimming pool, gym, and children's play area.",
      status: "APPROVED" as const,
      sellerId: seller1.id,
      images: sampleImages.flat.slice(0, 2),
    },
    {
      title: "Spacious 2 BHK Flat in Andheri West",
      price: 12000000,
      propertyType: "FLAT" as const,
      bhk: 2,
      location: "Andheri West, Mumbai",
      address: "Bldg C, Flat 602, Lokhandwala Complex, Andheri West",
      areaSqft: 980,
      facing: "North-East",
      propertyAge: "3-5 years",
      description: "Well-maintained 2 BHK flat in the bustling Andheri West area. Close to metro station, markets, and schools. The apartment has been recently renovated with a modular kitchen and modern bathrooms.",
      status: "APPROVED" as const,
      sellerId: seller1.id,
      images: sampleImages.flat.slice(2, 4),
    },
    {
      title: "Premium 4 BHK House in Bandra",
      price: 52000000,
      propertyType: "HOUSE" as const,
      bhk: 4,
      location: "Bandra West, Mumbai",
      address: "Villa 12, Pali Hill, Bandra West",
      areaSqft: 3500,
      facing: "South-West",
      propertyAge: "New",
      description: "An exclusive independent house in the prestigious Pali Hill area of Bandra. This luxury property offers panoramic sea views, a private terrace garden, and world-class interiors. The building features 24/7 security, power backup, and reserved parking.",
      status: "APPROVED" as const,
      sellerId: seller2.id,
      images: sampleImages.house,
    },
    {
      title: "Modern 3 BHK Flat in Whitefield",
      price: 14500000,
      propertyType: "FLAT" as const,
      bhk: 3,
      location: "Whitefield, Bangalore",
      address: "Tower B, Flat 1503, Prestige Shantiniketan, Whitefield",
      areaSqft: 1850,
      facing: "East",
      propertyAge: "1-3 years",
      description: "A beautiful 3 BHK flat in one of Bangalore's most sought-after IT hubs. The apartment is part of an integrated township with world-class amenities including clubhouse, swimming pool, tennis courts, and more.",
      status: "APPROVED" as const,
      sellerId: seller1.id,
      images: [sampleImages.flat[0], sampleImages.flat[1]],
    },
    {
      title: "Independent House in Koramangala",
      price: 28000000,
      propertyType: "HOUSE" as const,
      bhk: 3,
      location: "Koramangala, Bangalore",
      address: "4th Block, House No. 42, Koramangala",
      areaSqft: 2400,
      facing: "North-East",
      propertyAge: "5-10 years",
      description: "A beautiful independent house in a prime location of Koramangala. Features include a private garden, covered parking, and servant quarters. The house has been recently renovated with Italian marble flooring.",
      status: "APPROVED" as const,
      sellerId: seller2.id,
      images: [sampleImages.house[0], sampleImages.house[1]],
    },
    {
      title: "2000 sqft Plot in Noida Extension",
      price: 8000000,
      propertyType: "LAND" as const,
      bhk: 0,
      location: "Noida Extension, Noida",
      address: "Sector 16C, Noida Extension",
      areaSqft: 2000,
      facing: "East",
      propertyAge: null,
      description: "A prime residential plot in the rapidly developing Noida Extension area. The plot is East-facing with a 12m wide road in front. All basic amenities like water, electricity, and drainage are available. Perfect for building your dream home.",
      status: "APPROVED" as const,
      sellerId: seller1.id,
      images: [sampleImages.land[0]],
    },
    {
      title: "3000 sqft Agricultural Land near Lonavala",
      price: 4500000,
      propertyType: "LAND" as const,
      bhk: 0,
      location: "Lonavala, Pune",
      address: "Near Tiger Point, Lonavala",
      areaSqft: 3000,
      facing: null,
      propertyAge: null,
      description: "Beautiful agricultural land with scenic mountain views near Lonavala. Perfect for a weekend farmhouse or investment. The land has a natural water source and is accessible by road.",
      status: "APPROVED" as const,
      sellerId: seller2.id,
      images: [sampleImages.land[1]],
    },
    {
      title: "1 BHK Flat in Thane",
      price: 5500000,
      propertyType: "FLAT" as const,
      bhk: 1,
      location: "Thane West, Mumbai",
      address: "Bldg A, Flat 402, Ghodbunder Road, Thane West",
      areaSqft: 550,
      facing: "North",
      propertyAge: "5-10 years",
      description: "A well-maintained 1 BHK flat in a peaceful society on Ghodbunder Road. The society has a garden, children's play area, and ample parking space. Great for first-time buyers or investors.",
      status: "PENDING" as const,
      sellerId: seller2.id,
      images: [sampleImages.flat[2]],
    },
  ];

  for (const propertyData of properties) {
    const { images, ...rest } = propertyData;
    const property = await prisma.property.create({
      data: {
        ...rest,
        images: {
          create: images.map((url) => ({ imageUrl: url })),
        },
        furnishing: propertyData.propertyType !== "LAND" ? {
          create: {
            wardrobeCount: (propertyData.bhk || 0) * 2,
            waterPurifier: true,
            fans: (propertyData.bhk || 0) + 2,
            exhaustFans: 2,
            lights: (propertyData.bhk || 0) * 3,
            modularKitchen: propertyData.price > 10000000,
            chimney: propertyData.price > 10000000,
            ac: propertyData.bhk || 0,
            beds: propertyData.bhk || 0,
            diningTable: propertyData.price > 5000000,
            geyser: true,
            microwave: propertyData.price > 15000000,
            fridge: true,
            sofa: propertyData.price > 5000000,
            stove: true,
            tv: propertyData.price > 10000000,
            washingMachine: propertyData.price > 10000000,
          },
        } : undefined,
        facilities: propertyData.propertyType !== "LAND" ? {
          create: {
            coveredParking: propertyData.price > 10000000 ? 2 : 1,
            openParking: 1,
            cornerProperty: Math.random() > 0.5,
            gatedSociety: true,
            vastuCompliant: Math.random() > 0.5,
            powerBackup: true,
            pipedGas: true,
          },
        } : undefined,
      },
    });
    console.log("Created property:", property.title);
  }

  // Create some enquiries
  const enquiryProperties = await prisma.property.findMany({
    where: { status: "APPROVED" },
    take: 3,
  });

  for (const property of enquiryProperties) {
    await prisma.enquiry.create({
      data: {
        buyerId: buyer1.id,
        propertyId: property.id,
        message: `I am interested in this property. Please contact me to schedule a visit.`,
        status: "NEW",
      },
    });
  }

  console.log("Created sample enquiries");
  console.log("Seeding completed!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
