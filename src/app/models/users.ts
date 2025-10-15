export interface Users {
    id: number;
  name: string;       // ← string (minúscula)
  username: string;
  email: string;
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: {
      lat: string;
      lng: string;
    };
  };
  phone: string;      // ← ¡es un string! (puede tener guiones, espacios, etc.)
  website: string;
  company: {
    name: string;
    catchPhrase: string;
    bs: string;
  };
}
