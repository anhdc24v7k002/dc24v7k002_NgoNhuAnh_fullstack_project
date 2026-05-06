const MongoDB = require("../utils/mongodb.util");

class UserService {
  constructor() {
    this.User = MongoDB.client.db().collection("users");
  }

  async findByEmail(email) {
    return await this.User.findOne({ email });
  }

  async create(user) {
    return await this.User.insertOne(user);
  }
}

module.exports = UserService;
