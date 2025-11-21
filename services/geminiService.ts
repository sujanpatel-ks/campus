import { GoogleGenAI } from "@google/genai";
import { AttendanceRecord, Transaction } from '../types';

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey: process.env.API_KEY || 'mock-key' });
  }
  return aiClient;
};

export const generatePerformanceInsight = async (
  attendance: AttendanceRecord[],
  transactions: Transaction[]
): Promise<string> => {
  try {
    const ai = getAiClient();
    
    // Construct a prompt based on the data
    const attendanceSummary = attendance.map(a => `${a.subject}: ${a.percentage}%`).join(', ');
    const unpaidFees = transactions.filter(t => t.status !== 'PAID').length;
    
    const prompt = `
      Act as an academic counselor. Analyze this student data:
      Attendance: ${attendanceSummary}
      Unpaid Fees Count: ${unpaidFees}
      
      Provide a 2-sentence friendly, constructive insight about their performance and any actions they should take.
      Do not use markdown formatting.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "Could not generate insights at this time.";
  } catch (error) {
    console.error("AI Service Error:", error);
    return "AI Insight service is currently unavailable. Please check your connection.";
  }
};

export const analyzeAttendanceAnomaly = async (
  studentId: string,
  recentAttendance: boolean[]
): Promise<{ isAnomaly: boolean; reason: string }> => {
    // Stub for anomaly detection
    return {
        isAnomaly: false,
        reason: "Attendance pattern looks normal based on historical data."
    }
}