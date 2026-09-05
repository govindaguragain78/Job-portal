export interface ICompany {
  _id: string;
  name: string;
  description: string;
  location: string;
  website?: string;
  employer: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ICompanyData {
  name: string;
  description: string;
  location: string;
  website?: string;
}