
export type ClassLevel = '6' | '7' | '8' | '9' | '10';
export type SubjectId = 'mathematics' | 'science' | 'social_science' | 'english' | 'hindi' | 'computer_science' | 'sanskrit';
export type ExamType = 'Unit Test' | 'Periodic Assessment' | 'Half Yearly' | 'Annual Board Exam';

export interface Subject {
  id: SubjectId;
  name: string;
  icon: string;
  color: string;
  chapters: string[];
}

export interface SectionConfig {
  id: string;
  name: string;
  marksPerQuestion: number;
  questionType: string;
  count: number;
}

export interface ExamConfig {
  classLevel: ClassLevel;
  subject: SubjectId;
  examType: ExamType;
  selectedChapters: string[];
  difficulty: 'Easy' | 'Moderate' | 'Hard' | 'Mixed';
  schoolName: string;
  timeAllowed: string;
  maxMarks: number;
  sections: SectionConfig[];
  paperSet: 'A' | 'B' | 'C' | 'D';
}

export interface Question {
  id: string;
  text: string;
  marks: number;
  options?: string[];
  correctAnswer: string;
  markingScheme: string; // Brief explanation or steps for marking
}

export interface PaperSection {
  name: string;
  description: string;
  questions: Question[];
}

export interface QuestionPaper {
  schoolName: string;
  subjectName: string;
  subjectCode: string;
  classLevel: string;
  timeAllowed: string;
  maxMarks: number;
  paperSet: string;
  sections: PaperSection[];
  instructions: string[];
}
