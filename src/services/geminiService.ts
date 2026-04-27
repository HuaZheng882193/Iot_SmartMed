/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.GEMINI_API_KEY;
const ai = API_KEY ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export async function askMedicalExpert(question: string, context: string) {
  if (!ai) {
    throw new Error("Gemini API key is not configured.");
  }

  const prompt = `
    你是一位资深的医疗物联网（IoT）专家，正在协助一位8年级的学生学习智慧医疗课程。
    当前课程的主题是“智慧医疗：物联网时代的生命守护者”。
    
    已知系统背景：
    - 感知层：液位传感器（True/False信号）、智能床库及医疗手环（监测心率、呼吸、体温、坠床）、物联网药柜。
    - 网络层：MQTT服务器（基于床位主题发布/订阅）。
    - 应用层：护士台智能警报（逻辑反馈）、自动化数据录入（对接数据库）。
    
    请根据以下上文内容回答学生的问题：
    ${context}
    
    学生的问题是：
    ${question}
    
    你的回答要求：
    1. 语言亲切生动，适合初中生（13-14岁）理解。
    2. 如果涉及物联网架构（感知、网络、应用层），请明确指出来。
    3. 连接实际应用场景，强调物联网是如何“守护生命”的。
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });
    return response.text || "抱歉，专家现在有点忙，请稍后再试。";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "抱歉，专家现在有点忙，请稍后再试。";
  }
}
