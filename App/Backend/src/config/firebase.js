const admin = require("firebase-admin");

// adjust path if your key is at Backend/firebaseServiceKey.json
const serviceAccount = require("../../firebaseServiceKey.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

module.exports = admin;
