export type ApplicationStatus =
  | "PENDING"
  | "SHORTLISTED"
  | "REJECTED";

export interface IApplication {
  _id: string;

  applicant: {
    _id: string;
    name: string;
    email: string;
  };

  job: {
    _id: string;
    title: string;
  };

  status: ApplicationStatus;

  createdAt?: string;
  updatedAt?: string;
}