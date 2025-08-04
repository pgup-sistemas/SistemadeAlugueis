const { MongoClient } = require('mongodb');

module.exports = (on, config) => {
  on('task', {
    async findResetToken(email) {
      const client = await MongoClient.connect(process.env.MONGO_URL);
      const db = client.db(process.env.DB_NAME);
      const user = await db.collection('users').findOne({ email });
      if (!user) return null;
      const tokenDoc = await db.collection('password_reset_tokens').findOne({ user_id: user.id, used: false });
      client.close();
      return tokenDoc ? tokenDoc.token : null;
    }
  });
};
