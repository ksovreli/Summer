export class UsersResponse {
  limit?: number
  skip?: number
  total?: number
  users?: Users[]
}

export class Users {
  id!: number
  firstName?: string
  lastName?: string
  maidenName?: string
  age?: number
  gender?: string
  email?: string
  phone?: string
  username?: string
  password?: string
  birthDate?: string
  image?: string
  bloodGroup?: string
  height?: number
  weight?: number
  eyeColor?: string
  hair?: Hair
  domain?: string
  ip?: string
  address?: Address
  university?: string
  bank?: Bank
  company?: Company
  ein?: string
  ssn?: string
  userAgent?: string
  role?: string
  crypto?: Crypto
}

export class Hair {
  color?: string
  type?: string
}

export class Address {
  address?: string
  city?: string
  state?: string
  stateCode?: string
  postalCode?: string
  coordinates?: Coordinates
  country?: string
}

export class Coordinates {
  lat?: number
  lng?: number
}

export class Bank {
  cardExpire?: string
  cardNumber?: string
  cardType?: string
  currency?: string
  iban?: string
}

export class Company {
  department?: string
  name?: string
  title?: string
  address?: Address
}

export class Crypto {
  coin?: string
  wallet?: string
  network?: string
}
