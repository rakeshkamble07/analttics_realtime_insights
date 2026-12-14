export type Product = {
  id: number;
  name: string;
  sku: string;
  category: string;
  price: string;
  stock: number;
  sold: number;
  revenue: string;
  status: "Active" | "Low Stock" | "Out of Stock";
};

export type ProductStat = {
  title: string;
  value: string;
  change: string;
  positive: boolean;
};

export const data = {
  stats: [
    {
      title: "Total Products",
      value: "256",
      change: "8.2%",
      positive: true,
    },
    {
      title: "Active Products",
      value: "198",
      change: "6.4%",
      positive: true,
    },
    {
      title: "Products Sold",
      value: "18,521",
      change: "9.8%",
      positive: true,
    },
    {
      title: "Total Revenue",
      value: "₹12,45,678",
      change: "12.5%",
      positive: true,
    },
    {
      title: "Avg. Selling Price",
      value: "₹1,476",
      change: "5.6%",
      positive: true,
    },
    {
      title: "Out of Stock",
      value: "12",
      change: "2.1%",
      positive: false,
    },
  ] satisfies ProductStat[],

  products: [
    {
      id: 1,
      name: "Wireless Headphones",
      sku: "WH-1001",
      category: "Electronics",
      price: "₹2,499",
      stock: 45,
      sold: 1245,
      revenue: "₹31,21,755",
      status: "Active",
    },
    {
      id: 2,
      name: "Smart Watch",
      sku: "SW-2002",
      category: "Electronics",
      price: "₹4,999",
      stock: 32,
      sold: 982,
      revenue: "₹49,05,018",
      status: "Active",
    },
    {
      id: 3,
      name: "Smartphone",
      sku: "SP-3003",
      category: "Electronics",
      price: "₹15,999",
      stock: 28,
      sold: 654,
      revenue: "₹1,04,62,546",
      status: "Active",
    },
    {
      id: 4,
      name: "Bluetooth Speaker",
      sku: "BS-4004",
      category: "Electronics",
      price: "₹1,999",
      stock: 0,
      sold: 532,
      revenue: "₹10,63,468",
      status: "Out of Stock",
    },
    {
      id: 5,
      name: "Ergonomic Chair",
      sku: "CH-5005",
      category: "Home & Kitchen",
      price: "₹6,999",
      stock: 15,
      sold: 421,
      revenue: "₹29,45,579",
      status: "Low Stock",
    },
    {
      id: 6,
      name: "Cotton T-Shirt",
      sku: "CT-6006",
      category: "Clothing",
      price: "₹699",
      stock: 120,
      sold: 1852,
      revenue: "₹12,93,148",
      status: "Active",
    },
    {
      id: 7,
      name: "Mixer Grinder",
      sku: "MG-7007",
      category: "Home & Kitchen",
      price: "₹2,799",
      stock: 22,
      sold: 312,
      revenue: "₹8,73,288",
      status: "Active",
    },
    {
      id: 8,
      name: "Laptop",
      sku: "LP-8008",
      category: "Electronics",
      price: "₹65,999",
      stock: 18,
      sold: 210,
      revenue: "₹1,38,59,790",
      status: "Low Stock",
    },
    {
      id: 9,
      name: "Office Desk",
      sku: "OD-9009",
      category: "Home & Kitchen",
      price: "₹8,499",
      stock: 34,
      sold: 184,
      revenue: "₹15,61,816",
      status: "Active",
    },
    {
      id: 10,
      name: "Running Shoes",
      sku: "RS-1010",
      category: "Clothing",
      price: "₹2,999",
      stock: 67,
      sold: 765,
      revenue: "₹22,94,235",
      status: "Active",
    },
  ] satisfies Product[],

  revenue: {
    week: [
      { label: "May 18", value: 75000 },
      { label: "May 19", value: 100000 },
      { label: "May 20", value: 125000 },
      { label: "May 21", value: 180000 },
      { label: "May 22", value: 120000 },
      { label: "May 23", value: 150000 },
      { label: "May 24", value: 180000 },
    ],

    month: [
      { label: "Week 1", value: 420000 },
      { label: "Week 2", value: 510000 },
      { label: "Week 3", value: 460000 },
      { label: "Week 4", value: 620000 },
    ],

    year: [
      { label: "Jan", value: 1800000 },
      { label: "Feb", value: 2100000 },
      { label: "Mar", value: 1950000 },
      { label: "Apr", value: 2400000 },
      { label: "May", value: 2800000 },
      { label: "Jun", value: 3100000 },
    ],
  },

  categories: [
    {
      name: "Electronics",
      value: 40.2,
      count: 7452,
    },
    {
      name: "Accessories",
      value: 26.8,
      count: 4965,
    },
    {
      name: "Home & Kitchen",
      value: 15.6,
      count: 2890,
    },
    {
      name: "Clothing",
      value: 10.4,
      count: 1927,
    },
    {
      name: "Others",
      value: 7,
      count: 1287,
    },
  ],

  productsAdded: {
    week: [
      { label: "May 18", value: 14 },
      { label: "May 19", value: 20 },
      { label: "May 20", value: 27 },
      { label: "May 21", value: 27 },
      { label: "May 22", value: 44 },
      { label: "May 23", value: 30 },
      { label: "May 24", value: 33 },
    ],

    month: [
      { label: "Week 1", value: 72 },
      { label: "Week 2", value: 91 },
      { label: "Week 3", value: 84 },
      { label: "Week 4", value: 110 },
    ],

    year: [
      { label: "Jan", value: 240 },
      { label: "Feb", value: 280 },
      { label: "Mar", value: 315 },
      { label: "Apr", value: 360 },
      { label: "May", value: 410 },
      { label: "Jun", value: 455 },
    ],
  },
};