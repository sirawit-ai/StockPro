const ProductsModel =  require('../models/Products')

const getAll =  async (req,res,next) => {
    try{
        const products = await ProductsModel.findAll() 
        res.json(products)
    }catch (error) {
        next(error)
    }
}

const getByID = async (req,res,next) => {
    try{
        const products_id  = await ProductsModel.findByID(req.params.id)
        if (!products_id) return res.status(404).json({message: 'ไม่พบไอดี'}) 
            res.json(products_id)
    }catch (error) {
        next(error)
    }
}

const create = async (req,res,next) => {
    try{
        console.log(req.body);
        const { Products_id, Product_name, Quantity, Min_stock } = req.body;
        if(!Products_id || !Product_name || !Quantity ) { 
            return res.status(400).json({message: 'กรอกข้อมูลไม่ครบ' })
        }
        
        const result = await ProductsModel.create(req.body)
        res.json({message: 'insert ok',data: result })
    }catch(error){
        next(error)
    }
}

const remove = async (req,res,next) => {
    try{
        const result = await ProductsModel.remove(req.params.id)
        res.json({message: 'delete ok',data: result })
    }catch(error){
        next(error)
    }
}

module.exports = {getAll,getByID,create,remove}
