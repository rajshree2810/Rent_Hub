// Sample data used by the hosted demo build (environment.demoMode = true).
// The real app talks to a Spring Boot microservice backend through an API
// gateway on localhost:9999. That backend is not hosted, so this file gives the
// UI realistic data to show.

const svg = (emoji: string, bg: string): string =>
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300">` +
      `<rect width="400" height="300" fill="${bg}"/>` +
      `<text x="200" y="185" font-size="130" text-anchor="middle">${emoji}</text></svg>`
  );

export const DEMO_USER = {
  userId: 'demo',
  password: '',
  firstName: 'Demo',
  lastName: 'User',
  email: 'demo.user@example.com',
  address: 'Bengaluru, Karnataka',
  description: 'Demo account for the RentHub sample site.',
  imageUrl: '',
  gender: 'Female',
  phone: '9876543210',
  dateofbirth: '2000-01-01',
  bankDetail: { userId: 'demo', bankName: 'Demo Bank', accountNumber: 123456789, ifsc: 'DEMO0001234', holderName: 'Demo User' }
};

const seller = (id: string, first: string, last: string) => ({ ...DEMO_USER, userId: id, firstName: first, lastName: last, email: `${id}@example.com` });

const p = (
  productId: string, productName: string, productPrice: string, productBrand: string,
  productCategory: string, productDescription: string, emoji: string, bg: string, sellerId: string, first: string, last: string
) => ({
  productId, productName, productPrice, productBrand, productCategory, productDescription,
  sellerEmail: `${sellerId}@example.com`,
  startDate: '2026-01-01', endDate: '2026-12-31',
  productImageUrl: svg(emoji, bg),
  sellerDetails: seller(sellerId, first, last)
});

export const DEMO_PRODUCTS: any[] = [
  p('P101', 'Cordless Power Drill', '350', 'Bosch', 'Tools', 'Cordless drill with two batteries and a set of bits. Rented per day.', '🔧', '#fde7c8', 'asha', 'Asha', 'Rao'),
  p('P102', 'Mountain Bike', '500', 'Hercules', 'Sports', 'Geared mountain bike, 21 speed, helmet included.', '🚲', '#d9f2e3', 'ravi', 'Ravi', 'Kumar'),
  p('P103', 'DSLR Camera Kit', '1200', 'Canon', 'Electronics', 'DSLR with 18-55mm lens, tripod and an extra battery.', '📷', '#dce6fb', 'meera', 'Meera', 'Nair'),
  p('P104', 'Camping Tent (4 person)', '450', 'Wildcraft', 'Outdoor', 'Waterproof four-person tent with ground sheet.', '⛺', '#e2f4d4', 'ravi', 'Ravi', 'Kumar'),
  p('P105', 'Projector', '900', 'Epson', 'Electronics', 'Full HD projector with HDMI cable and carry bag.', '📽️', '#efe0fa', 'meera', 'Meera', 'Nair'),
  p('P106', 'Folding Study Table', '150', 'Nilkamal', 'Furniture', 'Light foldable table, easy to carry and set up.', '🪑', '#fbe3e3', 'asha', 'Asha', 'Rao'),
  p('P107', 'Electric Guitar', '700', 'Yamaha', 'Music', 'Electric guitar with amplifier and cable.', '🎸', '#fff2c2', 'dev', 'Dev', 'Patel'),
  p('P108', 'Wedding Lehenga', '1500', 'Manyavar', 'Clothing', 'Embroidered lehenga, size M, dry cleaned after each rental.', '👗', '#fcdcec', 'asha', 'Asha', 'Rao'),
  p('P109', 'Treadmill', '600', 'Cult.fit', 'Sports', 'Motorised treadmill with speed and incline control.', '🏃', '#d6f0f5', 'dev', 'Dev', 'Patel'),
  p('P110', 'Pressure Washer', '400', 'Karcher', 'Tools', 'High pressure washer for cars, bikes and patios.', '🧽', '#e1ecf7', 'ravi', 'Ravi', 'Kumar'),
  p('P111', 'Gaming Laptop', '1800', 'ASUS', 'Electronics', 'RTX laptop, 16 GB RAM, charger and mouse included.', '💻', '#e5e5ef', 'meera', 'Meera', 'Nair'),
  p('P112', 'Badminton Racket Set', '120', 'Yonex', 'Sports', 'Two rackets, shuttlecocks and a net.', '🏸', '#e9f7da', 'dev', 'Dev', 'Patel')
];

export const DEMO_NAMES = ['asha', 'ravi', 'meera', 'dev', 'demo'];

const order = (n: number, prod: any, customer: any, day: string) => ({
  transaction_id: `TXN${1000 + n}`,
  rentedProduct: prod,
  customer,
  orderDate: day,
  deliveryDate: day,
  paymentId: `pay_demo${n}`
});

export const demoBought = (): any[] => [
  order(1, DEMO_PRODUCTS[2], { ...DEMO_USER }, '2026-12-10'),
  order(2, DEMO_PRODUCTS[3], { ...DEMO_USER }, '2026-12-18')
];

export const demoSold = (): any[] => [
  order(3, { ...DEMO_PRODUCTS[5], sellerDetails: { ...DEMO_USER } }, seller('meera', 'Meera', 'Nair'), '2026-12-12')
];
