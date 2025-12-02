const { sequelize, User, Coffee, OrderList, OrderDetail } = require("./models");
const md5 = require("md5");

async function seedDatabase() {
    try {
        console.log(" Memulai Seeding...");

        // 1. BERSIHKAN DATABASE (Hapus data lama biar tidak duplikat)
        // Urutan delete: Child (Detail) -> Parent (Order) -> Master (User/Coffee)
        await OrderDetail.destroy({ where: {}, truncate: false });
        await OrderList.destroy({ where: {}, truncate: false });
        await Coffee.destroy({ where: {}, truncate: false });
        await User.destroy({ where: {}, truncate: false });
        
        console.log(" Database Lama Dibersihkan.");

        // 2. BUAT DATA USER DUMMY (LENGKAP: Admin, Kasir, Customer)
        const users = [
            {
                name: "Super Admin",
                email: "admin@coffee.com",
                password: md5("admin123"), // Password: admin123
                role: "admin"
            },
            {
                name: "Siti Kasir",
                email: "kasir@coffee.com",
                password: md5("kasir123"), // Password: kasir123
                role: "kasir"
            },
            {
                name: "John Customer",
                email: "customer@gmail.com",
                password: md5("123"), // Password: 123
                role: "customer"
            },
            {
                name: "Budi Santoso",
                email: "budi@gmail.com",
                password: md5("123"), // Password: 123
                role: "customer"
            }
        ];

        await User.bulkCreate(users);
        console.log(" User Dummy Berhasil Dibuat (Admin, Kasir, & 2 Customer).");

        // 3. BUAT DATA MENU KOPI DUMMY
        // Pastikan file gambar ini ada di folder 'uploads' ya!
        const coffees = [
            {
                name: "Espresso",
                size: "Small",
                price: 15000,
                image: "espresso.jpg"
            },
            {
                name: "Caffe Latte",
                size: "Medium",
                price: 25000,
                image: "latte.jpg"
            },
            {
                name: "Cappuccino",
                size: "Large",
                price: 30000,
                image: "cappuccino.jpg"
            },
            {
                name: "Espresso",
                size: "Medium",
                price: 18000,
                image: "espresso.jpg" // Siapkan gambar ini juga kalau mau
            }
        ];

        await Coffee.bulkCreate(coffees);
        console.log(" Menu Kopi Dummy Berhasil Dibuat.");

        console.log(" SEEDING SELESAI! Semua data siap dipakai.");
        process.exit(0);
    } catch (error) {
        console.error(" Gagal Seeding:", error);
        process.exit(1);
    }
}

seedDatabase();