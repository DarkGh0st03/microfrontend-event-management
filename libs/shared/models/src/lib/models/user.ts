export class User {
    id:number;
    name: string;
    surname: string;
    telNumber: string;
    email: string;
    password: string;
  
    constructor(
        id:number,
        name: string,
        surname: string,
        telNumber: string,
        email: string,
        password: string
    ) {
      this.id = id;
      this.name = name;
      this.surname = surname;
      this.telNumber = telNumber;
      this.email = email;
      this.password = password;
    }
  }
  