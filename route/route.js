const express = require('express')
const {setStore, viewStore, getAstock, deleteAll, deleteOne, update} = require('../controller/storeController')

const router = express.Router();

router.post('/create-stock', setStore );

router.get('/viewStore', viewStore);

router.get('/get-a-stock/:id', getAstock);

router.delete('/clearDb', deleteAll);

router.delete('/delete/:id', deleteOne);

router.patch('/update/:id', update)

module.exports=router