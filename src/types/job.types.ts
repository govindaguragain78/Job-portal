export interface IJob {
  _id: string;
  title: string;
  description: string;
  location: string;
  salary?: number;
  jobType: string;

  company: {
    _id: string;
    name: string;
  };

  employer: string;

  createdAt?: string;
  updatedAt?: string;
}

export interface ICreateJobData {
  title: string;
  description: string;
  location: string;
  salary?: number;
  jobType: string;
}