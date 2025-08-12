const db = require('../database/storeDb.json');
const uuid = require('uuid').v4
const fs = require('fs');
const updateStore = require('../updateStore');


const setStore = (req, res) => {
  try {
    const {storeName, goods, unitPrice, quantity, totalPrice, isAvailable} = req.body;
    let available;

    if (parseInt(quantity.split(' ')[0]) > 0) {
      available = true
    } else{
      available = false
    };
  
  const store = {
    id: uuid(),
    storeName,
    goods,
    unitPrice,
    quantity,
    totalPrice: parseInt(quantity.split(' ')[0]) * parseInt(unitPrice.split('.')[0]),
    isAvailable: available
  }
  
  
  db.push(store)
  updateStore(db)
  
  res.status(201).json({
    message: 'Store created successfully',
    data: store
  });
  } catch (error) {
    console.log(error);
    res.status(500).json('Server error')
  }
};
  

//Get all
const viewStore = (req, res) => {
  try {
    if (db.length > 0) {
      res.status(200).json({
        message: 'Available stocks in the store',
        data: db
      })
    } else {
      res.status(200).json({
        message: 'This database is empty'
      })
    }
  } catch (error) {
    console.log(error);
    res.status(500).json('Server error')
  }
};


//get a single stock
const getAstock = (req, res) => {
  try {
    
  const id = req.params.id;
  const stock = db.find((stock) => stock.id == id)

  if (stock) {
    res.status(200).json({
      message: 'Stock found',
      data: stock
    })
  } else {
   res.status(404).json({
    message: 'Stock not found'
   }) 
  }
  
  } catch (error) {
    console.log(error);
    res.status(500).json('Server error')
  }
};


//update stock
const update = (req, res) => {
  try {    
  const id = req.params.id;
  const { storeName, goods, unitPrice, quantity} = req.body;
  const index = db.findIndex((stock) => stock.id === id)

  if (index === -1) {
    res.status(404).json({
      message: 'Does not exist'
    })
  } else {
    const store = db[index]

    const updatedStock = {
      storeName: storeName ?? store.storeName,
      goods: goods ?? store.goods,
      unitPrice: unitPrice ?? store.unitPrice,
      quantity: quantity ?? store.quantity
    }

    const result = { ...db[index], ...updatedStock}
    db[index] = result

    updateStore(db)

    res.status(200).json({
      message: 'Stock updated successfully',
      data: result
    })
  }

  } catch (error) {
    console.log(error);
    res.status(500).json('Server error')   
  }
}



//delete all
const deleteAll = (req, res) => {
  try {
    if (db.length === 0) {
      return res.status(400).json('No availble stock')
    }
    updateStore([])
    res.status(200).json('Database cleared successfully')
  } catch (error) {
    console.log(error);
    res.status(500).json('Server error')
  }
};


//delete a single stock
const deleteOne = (req, res) => {
  try {
    const id = req.params.id;
  const index = db.findIndex((stock) => stock.id == id)
  const stock = db.find((stock) => stock.id == id)

  if (!stock) {
    res.status(404).json({
      message: 'Stock not found'
    })
  } else {
    db.splice(index, 1)
    updateStore(db)

    res.status(200).json({
      message: 'stock successfully deleted',
      data: stock
    })
  }
  } catch (error) {
    console.log(error);
    res.status(500).json('Server error')
  }
};

module.exports = {
  setStore,
  viewStore,
  getAstock,
  deleteAll,
  deleteOne,
  update
}