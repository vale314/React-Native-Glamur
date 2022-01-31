class User {
  constructor(email, password, firstName, middleName, lastName, id) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.firstName = firstName;
    this.middleName = middleName;
    this.lastName = lastName;
  }
}

export default User;
