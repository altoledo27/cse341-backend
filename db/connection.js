const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const dotenv = require('dotenv');
dotenv.config();

const uri = process.env.URI;

const {MongoClient} = require('mongodb');

;
const connectDB = async() => {
    const client = new MongoClient(uri);

    try{
        await client.connect();
        console.log('db connected!');

    }catch (e){
        console.error(e);
    }finally{
        await client.close();
    }
}

module.exports = connectDB;