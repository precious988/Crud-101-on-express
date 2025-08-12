const fs = require('fs');

const updateStore = (data) => {
  fs.writeFile('./database/storeDb.json', JSON.stringify(data, null, 2), 'utf-8', (error, data) => {
    if (error) {
      console.log('Error writing to file');
    } else {
      console.log('File successfully written');
    }
  })
};

module.exports = updateStore