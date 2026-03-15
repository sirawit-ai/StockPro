const InventoryModel = require('../models/Inventory');

const getAllLogs = async (req, res, next) => {
    try {
        const logs = await InventoryModel.findAll();
        res.json(logs);
    } catch (error) {
        next(error);
    }
};


const getDailySummary = async (req, res, next) => {
    try {
        const summary = await InventoryModel.getDailySummary();
        

        const result = {
            date: new Date().toLocaleDateString('th-TH'),
            in: summary.find(s => s.Action_type === 'IN')?.Total_Amount || 0,
            out: summary.find(s => s.Action_type === 'OUT')?.Total_Amount || 0,
            raw: summary
        };
        
        res.json(result);
    } catch (error) {
        next(error);
    }
};

const adjustStock = async (req, res, next) => {
    const { productId, type, amount } = req.body;
    try {
        await InventoryModel.adjustStock(productId, type, amount);
        res.json({ message: `Stock ${type} success!` });
    } catch (error) {
        next(error);
    }
};

module.exports = { getAllLogs, getDailySummary, adjustStock };
