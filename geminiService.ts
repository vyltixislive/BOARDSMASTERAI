
import { GoogleGenAI, Type } from "@google/genai";
import { ExamConfig, QuestionPaper } from "./types";

/**
 * Question Paper Generation Service
 * Utilizing Gemini 3 Flash for high-speed, academic-grade content generation.
 */

export const generateExamPaper = async (config: ExamConfig): Promise<QuestionPaper> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Generate a professional CBSE Class ${config.classLevel} ${config.subject} Question Paper.
    
    CORE DATA:
    - Institution: ${config.schoolName}
    - Examination: ${config.examType}
    - Chapters: ${config.selectedChapters.join(", ")}
    - Max Marks: ${config.maxMarks}
    - Set: ${config.paperSet}
    
    BLUEPRINT:
    ${config.sections.map(s => `- ${s.name}: ${s.count} Qs, ${s.marksPerQuestion} Marks each (${s.questionType})`).join("\n")}
    
    STRICT REQUIREMENTS:
    1. Accuracy: Questions must be factually correct and within the NCERT syllabus scope.
    2. Comprehensive: For every single question, you MUST provide the correct answer and a brief marking scheme (how marks are awarded).
    3. MCQs: Provide exactly 4 options for Objective questions.
    4. Language: Academic, precise, and formal.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: [{ parts: [{ text: prompt }] }],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          schoolName: { type: Type.STRING },
          subjectName: { type: Type.STRING },
          subjectCode: { type: Type.STRING },
          classLevel: { type: Type.STRING },
          timeAllowed: { type: Type.STRING },
          maxMarks: { type: Type.NUMBER },
          paperSet: { type: Type.STRING },
          instructions: { type: Type.ARRAY, items: { type: Type.STRING } },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                description: { type: Type.STRING },
                questions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      id: { type: Type.STRING },
                      text: { type: Type.STRING },
                      marks: { type: Type.NUMBER },
                      options: { type: Type.ARRAY, items: { type: Type.STRING } },
                      correctAnswer: { type: Type.STRING },
                      markingScheme: { type: Type.STRING }
                    },
                    required: ["id", "text", "marks", "correctAnswer", "markingScheme"]
                  }
                }
              },
              required: ["name", "questions"]
            }
          }
        },
        required: ["schoolName", "subjectName", "subjectCode", "classLevel", "timeAllowed", "maxMarks", "sections", "instructions", "paperSet"]
      }
    }
  });

  const outputText = response.text;
  if (!outputText) throw new Error("AI provider returned empty content.");
  
  return JSON.parse(outputText);
};
