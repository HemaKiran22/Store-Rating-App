const bcrypt = require('bcryptjs');
bcrypt.hash('Adminpassword123', 10).then(hash => console.log(hash));