import { profile } from '../data/profile';

/**
 * Provides the verified hosted resume PDF metadata directly
 * from public/resume/Palraj-Thevar-Resume.pdf.
 */
export function useResumeStatus() {
  return {
    checking: false,
    available: true,
    url: profile.resumePath,
    fileName: profile.resumeFileName,
  };
}
