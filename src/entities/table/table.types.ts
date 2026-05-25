export type AddressType = {
  street: string;
  suite: string;
  city: string;
  zipcode: string;
};

export type CompanyType = {
  name: string;
  catchPhrase: string;
  bs: string;
};

export type UserType = {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  address: AddressType;
  company: CompanyType;
};
