const express = require('express');
const router = express.Router();
const db = require('../db/mysql');

// Trang chủ: Hiển thị danh sách
router.get('/', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM products');
    res.render('products', { products: rows });
});

// Thêm sản phẩm
router.post('/add', async (req, res) => {
    const { name, price, quantity } = req.body;
    await db.query(
        'INSERT INTO products(name, price, quantity) VALUES (?, ?, ?)',
        [name, price, quantity]
    );
    res.redirect('/');
});
// Xóa sản phẩm
router.get('/delete/:id', async (req, res) => {
    const id = req.params.id;
    await db.query('DELETE FROM products WHERE id = ?', [id]);
    res.redirect('/');
});
// 1. Hiện form sửa
router.get('/edit/:id', async (req, res) => {
    const [rows] = await db.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    if (rows.length === 0) return res.redirect('/');

    // Truyền biến tên là 'product' (số ít) sang file edit.ejs
    res.render('edit', { product: rows[0] });
});

// 2. Lưu cập nhật
router.post('/update/:id', async (req, res) => {
    const { name, price, quantity } = req.body;
    await db.query(
        'UPDATE products SET name=?, price=?, quantity=? WHERE id=?',
        [name, price, quantity, req.params.id]
    );
    res.redirect('/');
});
module.exports = router;