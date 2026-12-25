// Data produk MAEL DIGITAL
// Format kompatibel dengan script.js yang sudah ada.
// Katalog ini berisi layanan hosting legal dan placeholder aplikasi umum.
// Isi description, functions, roles, image, dan note boleh dikosongkan bila belum tersedia.

window.PRODUCTS = [
  {
    id: "panel-pterodactyl",
    name: "PANEL PTERODACTYL LEGAL",
    category: "Hosting",
    image: "assets/products/legal-panel.jpg",
    description: "Panel hosting legal berbasis server Indonesia dengan performa tinggi dan sistem Pterodactyl Official.",
    billing: "Bulanan",
    pricelist: [
      {
        title: "Pricelist (Bulanan)",
        items: [
          ["RAM 1GB", "Rp5.000"],
          ["RAM 2GB", "Rp8.000"],
          ["RAM 3GB", "Rp10.000"],
          ["RAM 4GB", "Rp13.000"],
          ["RAM 5GB", "Rp15.000"],
          ["RAM 6GB", "Rp17.000"],
          ["RAM 7GB", "Rp20.000"],
          ["RAM 8GB", "Rp22.000"],
          ["RAM 9GB", "Rp25.000"],
          ["RAM 10GB", "Rp27.000"],
          ["RAM Unlimited", "Rp30.000"]
        ]
      },
      {
        title: "Reseller Panel",
        items: [
          ["Access Reseller", "Rp40.000"],
          ["Perpanjangan", "Rp10.000/bulan"]
        ]
      }
    ],
    specs: [
      "Intel Xeon Gold 6133 @ 2.50GHz",
      "RAM 64GB",
      "8 vCPU",
      "Storage 450GB+ NVMe SSD",
      "VMware Virtualization",
      "Region Indonesia",
      "DDoS Protection",
      "Intelligent Protection",
      "Pterodactyl Official"
    ]
  }
];
