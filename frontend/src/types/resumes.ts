export type Resume = {
  id: string;
  display_name: string;
  original_filename: string;
  file_type: string;
  upload_date: string;
};

export type ResumeListResponse = {
  resumes: Resume[];
};
