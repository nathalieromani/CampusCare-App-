require('dotenv').config();
const supabase = require('./supabase');

async function testConnection() {
    console.log('Testing Supabase connection...');
    console.log('URL:', process.env.SUPABASE_URL);
    
    const { data, error } = await supabase
        .from('users')
        .select('count', { count: 'exact', head: true });
    
    if (error) {
        console.log('Connection error:', error.message);
        console.log('If error says "relation users does not exist", that is okay.');
        console.log('It means connection works but tables are missing.');
    } else {
        console.log('Successfully connected to Supabase!');
    }
}

testConnection();