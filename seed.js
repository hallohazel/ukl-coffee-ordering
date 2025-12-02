const { sequelize, User, Coffee, OrderList, OrderDetail } = require("./models");
const md5 = require("md5");

async function seedDatabase() {
    try {
        console.log("🔄 Memulai Seeding...");

        // 1. KOSONGKAN TABLE (Urutan penting karena relasi!)
        // Kita pakai force: true di sync untuk reset struktur, tapi di sini kita hanya hapus data.
        // Hapus detail dulu, baru order, baru coffee/user (Child -> Parent)
        await OrderDetail.destroy({ where: {}, truncate: false });
        await OrderList.destroy({ where: {}, truncate: false });
        await Coffee.destroy({ where: {}, truncate: false });
        await User.destroy({ where: {}, truncate: false });
        
        console.log("✅ Database Lama Dibersihkan.");

        // 2. BUAT USER (Admin & Customer)
        const users = [
            {
                name: "Super Admin",
                email: "admin@coffee.com",
                password: md5("admin123"), // Password: admin123
                role: "admin"
            },
            {
                name: "John Customer",
                email: "customer@gmail.com",
                password: md5("123"), // Password: 123
                role: "customer"
            }
        ];

        await User.bulkCreate(users);
        console.log("✅ User Dummy Berhasil Dibuat (Admin & Customer).");

        // 3. BUAT MENU KOPI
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
            }
        ];

        await Coffee.bulkCreate(coffees);
        console.log(" Menu Kopi Dummy Berhasil Dibuat.");

        console.log(" SEEDING SELESAI! Silakan jalankan server.");
        process.exit(0); // Keluar dari proses node
    } catch (error) {
        console.error(" Gagal Seeding:", error);
        process.exit(1);
    }
}

seedDatabase();