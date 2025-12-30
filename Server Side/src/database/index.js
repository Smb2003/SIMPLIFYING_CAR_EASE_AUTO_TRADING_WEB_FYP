const mongoose =  require('mongoose');
const {DB_NAME} = require('../constant.js');


const connectToDB = async () => {
   try {
      console.log(process.env.MONGODB_URL);
      const mongoDBInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`); 
      console.log(`MONGODB_HOST: ${mongoDBInstance.connection.host}`);
   } catch (error) {
      console.log(`MONGODB CONNECTION FAILED !!`,{error});
      process.exit(1);
   }
}

module.exports = {connectToDB}