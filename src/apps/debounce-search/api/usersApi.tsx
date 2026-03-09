import { debounceSearchBaseApi } from "./baseApi";

export interface UsersResponse {
  users?: UsersEntity[] | null;
  total: number;
  skip: number;
  limit: number;
}
export interface UsersEntity {
  id: number;
  firstName: string;
  lastName: string;
  maidenName: string;
  age: number;
  gender: string;
  email: string;
  phone: string;
  username: string;
  password: string;
  birthDate: string;
  image: string;
  bloodGroup: string;
  height: number;
  weight: number;
  eyeColor: string;
  hair: Hair;
  ip: string;
  address: Address;
  macAddress: string;
  university: string;
  bank: Bank;
  company: Company;
  ein: string;
  ssn: string;
  userAgent: string;
  crypto: Crypto;
  role: string;
}
export interface Hair {
  color: string;
  type: string;
}
export interface Address {
  address: string;
  city: string;
  state: string;
  stateCode: string;
  postalCode: string;
  coordinates: Coordinates;
  country: string;
}
export interface Coordinates {
  lat: number;
  lng: number;
}
export interface Bank {
  cardExpire: string;
  cardNumber: string;
  cardType: string;
  currency: string;
  iban: string;
}
export interface Company {
  department: string;
  name: string;
  title: string;
  address: Address;
}
export interface Crypto {
  coin: string;
  wallet: string;
  network: string;
}

export interface FetchUsersQueryArgs {
  search: string;
}

export const usersApi = debounceSearchBaseApi.injectEndpoints({
  endpoints(build) {
    return {
      fetchUsers: build.query<UsersResponse, FetchUsersQueryArgs>({
        query: (args) => {
          return {
            url: `/users/search?q=${args.search}&limit=10`,
          };
        },
      }),
    };
  },
});

export const { useFetchUsersQuery } = usersApi;
