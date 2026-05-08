import 'dotenv/config';
import dbConnect from '@/lib/db/connect';
import User from '@/lib/models/User';
import Product from '@/lib/models/Product';

async function clearDatabase() {
  await dbConnect();

  console.log('Clearing database...');
  await User.deleteMany({});
  await Product.deleteMany({});

  console.log('Database cleared!');
  process.exit(0);
}

clearDatabase().catch((err) => {
  console.error('Error clearing database:', err);
  process.exit(1);
});
