const { OrderList, OrderDetail, User } = require("../models");

exports.placeOrder = async (req, res) => {
    try {
        // 1. Ambil ID user dari token (Middleware auth)
        const userId = req.user.id; 
        
        // 2. Data dari Body (Hanya tipe order & detail kopi)
        // customer_name & order_date kita buat otomatis
        const { order_type, order_detail } = req.body;

        // 3. Ambil data User untuk mendapatkan nama asli
        const user = await User.findByPk(userId);
        if (!user) return res.status(404).json({ message: "User not found" });

        // 4. Membuat Order List
        const createdOrder = await OrderList.create({
            user_id: userId,            // Link ke tabel User
            customer_name: user.name,   // Nama otomatis dari database User
            order_type: order_type,
            order_date: new Date().toISOString().slice(0, 10) // Tanggal otomatis hari ini (YYYY-MM-DD)
        });

        // 5. Menambahkan Order Detail
        const details = order_detail.map(item => ({
            order_id: createdOrder.id,
            coffee_id: item.coffee_id,
            quantity: item.quantity,
            price: item.price
        }));

        await OrderDetail.bulkCreate(details);

        res.json({ 
            message: "Order placed successfully", 
            orderID: createdOrder.id,
            customer: user.name 
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getOrderHistory = async (req, res) => {
    try {
        // Opsi dasar: Tampilkan detail order
        let options = {
            include: [
                { model: OrderDetail, as: "order_details" }, // Pastikan relasi di index.js sesuai
                { model: User, as: "user", attributes: ['name', 'email'] } // Bonus: Tampilkan info user
            ]
        };

        // FILTER: Jika yang akses adalah Customer, tampilkan datanya sendiri saja
        if (req.user.role === 'customer') {
            options.where = { user_id: req.user.id };
        }
        // Jika Admin/Kasir, 'where' kosong (artinya tampilkan semua)

        const data = await OrderList.findAll(options);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};