/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from "react";
import {
  Activity,
  Database,
  Network,
  Smartphone,
  AlertTriangle,
  MessageSquare,
  Box,
  Cpu,
  User,
  GraduationCap,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Stethoscope,
  Wifi
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { IOT_COMPONENTS, IoTLayer, IoTComponent } from "./constants";
import { askMedicalExpert } from "./services/geminiService";

// --- Components ---

const Header = () => (
  <header className="bg-white border-b border-gray-100 py-6 px-8 shadow-sm rounded-2xl mb-8">
    <div className="flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="p-3 bg-blue-600 rounded-xl text-white shadow-lg shadow-blue-200">
          <Activity size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">智慧医疗：物联网时代的生命守护者</h1>
          <p className="text-sm text-gray-500 font-medium flex items-center">
            <GraduationCap size={16} className="mr-1" /> 8年级信息技术主题课程
          </p>
        </div>
      </div>
      <div className="hidden md:flex space-x-2">
        <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-xs font-semibold">感知层</span>
        <span className="px-3 py-1 bg-green-50 text-green-600 rounded-full text-xs font-semibold">网络层</span>
        <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-semibold">应用层</span>
      </div>
    </div>
  </header>
);

interface IoTCardProps {
  component: IoTComponent;
  onClick: () => void;
  isActive: boolean;
}

const IoTCard: React.FC<IoTCardProps> = ({ component, onClick, isActive }) => {
  const getLayerColor = (layer: IoTLayer) => {
    switch (layer) {
      case IoTLayer.PERCEPTION: return "bg-blue-50 text-blue-600 border-blue-100";
      case IoTLayer.NETWORK: return "bg-green-50 text-green-600 border-green-100";
      case IoTLayer.APPLICATION: return "bg-purple-50 text-purple-600 border-purple-100";
    }
  };

  const getLayerIcon = (layer: IoTLayer) => {
    switch (layer) {
      case IoTLayer.PERCEPTION: return <Cpu size={16} />;
      case IoTLayer.NETWORK: return <Wifi size={16} />;
      case IoTLayer.APPLICATION: return <Database size={16} />;
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`cursor-pointer p-5 rounded-2xl border-2 transition-all duration-300 ${isActive ? "border-blue-500 bg-blue-50/50 shadow-md" : "border-gray-100 bg-white hover:border-blue-200"
        }`}
    >
      <div className={`inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider mb-3 ${getLayerColor(component.layer)}`}>
        {getLayerIcon(component.layer)}
        <span>{component.layer}</span>
      </div>
      <h3 className="text-lg font-bold text-gray-900 mb-1">{component.name}</h3>
      <p className="text-sm text-gray-500 line-clamp-2">{component.description}</p>
    </motion.div>
  );
};

const SimulationGame = () => {
  const [level, setLevel] = useState(0);
  const [status, setStatus] = useState<'idle' | 'playing' | 'success' | 'fail'>('idle');
  const [feedback, setFeedback] = useState("");

  const challenges = [
    {
      title: "输液监控场景",
      scenario: "传感器检测到药液包已空，信号转为 False。",
      question: "作为智慧系统，接下来的正确逻辑反馈路径是？",
      options: [
        "A. 直接切断电源",
        "B. 发送信号至MQTT服务器，驱动护士台报警并显示床位号",
        "C. 增加药液流速",
      ],
      correct: 1,
      explanation: "感知层采集信号 -> 网络层(MQTT)传输 -> 应用层(护士台)报警。"
    },
    {
      title: "紧急体征报警",
      scenario: "智能手环监测到某床位老人心率异常过快。",
      question: "智慧医疗系统是如何实现‘快速响应’的？",
      options: [
        "A. 依靠护士手动查看每个人的手环",
        "B. 自动将体征录入数据库并实时推送预警到护士平板",
        "C. 等待家属呼叫",
      ],
      correct: 1,
      explanation: "感知层实时监测 -> 应用层自动预测报警。"
    }
  ];

  const handleOption = (idx: number) => {
    if (idx === challenges[level].correct) {
      setFeedback("正确！" + challenges[level].explanation);
      setStatus('success');
    } else {
      setFeedback("不太对哦，再想想物联网的三层架构？");
      setStatus('fail');
    }
  };

  const nextChallenge = () => {
    if (level < challenges.length - 1) {
      setLevel(level + 1);
      setStatus('playing');
    } else {
      setStatus('idle');
      setLevel(0);
    }
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-8 text-white h-full overflow-hidden relative">
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Activity size={120} />
      </div>

      <div className="relative z-10">
        <h2 className="text-xl font-bold mb-6 flex items-center">
          <Play size={20} className="mr-2 text-blue-400" />
          物联网实战演练
        </h2>

        {status === 'idle' ? (
          <div className="text-center py-10">
            <p className="text-gray-400 mb-6">准备好测试你对智慧医疗系统的理解了吗？</p>
            <button
              onClick={() => setStatus('playing')}
              className="bg-blue-600 hover:bg-blue-500 px-8 py-3 rounded-xl font-bold transition-colors shadow-lg shadow-blue-900/40"
            >
              开始互动挑战
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-gray-800/50 p-4 rounded-xl border border-gray-700">
              <span className="text-xs font-bold text-blue-400 uppercase">挑战 {level + 1}</span>
              <h3 className="text-lg font-bold mt-1 text-white">{challenges[level].title}</h3>
              <p className="text-sm text-gray-300 mt-2">{challenges[level].scenario}</p>
            </div>

            <div className="space-y-3">
              {challenges[level].options.map((opt, i) => (
                <button
                  key={i}
                  disabled={status !== 'playing'}
                  onClick={() => handleOption(i)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${status === 'playing'
                      ? "border-gray-700 hover:border-blue-500 bg-gray-800"
                      : i === challenges[level].correct
                        ? "border-green-500 bg-green-500/10 text-green-400"
                        : "border-red-500 bg-red-500/10 text-red-400 opacity-50"
                    }`}
                >
                  {opt}
                </button>
              ))}
            </div>

            {status !== 'playing' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-4 rounded-xl bg-blue-500/10 border border-blue-500/30">
                <p className="text-sm text-blue-300 font-medium">{feedback}</p>
                <button
                  onClick={nextChallenge}
                  className="mt-4 flex items-center text-sm font-bold text-white bg-blue-600 px-4 py-2 rounded-lg"
                >
                  {level < challenges.length - 1 ? "下一关" : "重新开始"}
                </button>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

const AIConsultant = () => {
  const [messages, setMessages] = useState<{ role: 'user' | 'assistant', content: string }[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await askMedicalExpert(userMsg, "智慧医疗应用交互界面");
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'assistant', content: "网络出了一点小问题，请稍后再试。" }]);
    } finally {
      setIsLoading(false);
    }
  };

  // return (
  // <div className="bg-white rounded-2xl border border-gray-100 shadow-sm flex flex-col h-[600px]">
  //   <div className="p-4 border-b border-gray-50 flex items-center justify-between">
  //     <div className="flex items-center space-x-2">
  //       <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
  //         <Stethoscope size={18} />
  //       </div>
  //       <span className="font-bold text-gray-800">智慧医疗AI导学</span>
  //     </div>
  //     <div className="flex space-x-1">
  //       <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
  //       <span className="text-[10px] font-bold text-gray-400">专家在线</span>
  //     </div>
  //   </div>

  //   <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
  //     {messages.length === 0 && (
  //       <div className="text-center py-10">
  //         <div className="inline-block p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
  //           <p className="text-sm text-gray-500 mb-2">欢迎来到物联网课堂！</p>
  //           <p className="text-xs text-gray-400">你可以问我：什么是MQTT？液位传感器怎么工作的？</p>
  //         </div>
  //       </div>
  //     )}
  //     {messages.map((m, i) => (
  //       <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
  //         <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
  //           m.role === 'user' 
  //             ? 'bg-blue-600 text-white rounded-tr-none shadow-sm' 
  //             : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none shadow-sm'
  //         }`}>
  //           {m.content}
  //         </div>
  //       </div>
  //     ))}
  //     {isLoading && (
  //       <div className="flex justify-start">
  //         <div className="bg-white p-3 rounded-2xl text-gray-400 border border-gray-100 flex items-center space-x-2">
  //           <div className="flex space-x-1">
  //             <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce" />
  //             <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-75" />
  //             <div className="w-1.5 h-1.5 bg-gray-300 rounded-full animate-bounce delay-150" />
  //           </div>
  //           <span className="text-xs">思考中...</span>
  //         </div>
  //       </div>
  //     )}
  //   </div>

  //   <div className="p-4 bg-white border-t border-gray-50">
  //     <div className="relative flex items-center">
  //       <input
  //         type="text"
  //         value={input}
  //         onChange={(e) => setInput(e.target.value)}
  //         onKeyDown={(e) => e.key === 'Enter' && handleSend()}
  //         placeholder="向AI专家提问相关物联网知识..."
  //         className="w-full pl-4 pr-12 py-3 bg-gray-50 border-none rounded-xl text-sm focus:ring-2 focus:ring-blue-500 transition-all"
  //       />
  //       <button 
  //         onClick={handleSend}
  //         disabled={!input.trim() || isLoading}
  //         className="absolute right-2 p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-30"
  //       >
  //         <MessageSquare size={20} />
  //       </button>
  //     </div>
  //   </div>
  // </div>
  // );
};

// --- Main App ---

export default function App() {
  const [selectedComponent, setSelectedComponent] = useState<IoTComponent | null>(IOT_COMPONENTS[0]);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-gray-900 font-sans p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Column: Explorer */}
          <div className="lg:col-span-8 space-y-8">
            <section>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold flex items-center">
                  <Box className="mr-2 text-blue-600" />
                  系统节点详解
                </h2>
                <span className="text-xs font-semibold text-gray-400">点击卡片探索细节</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {IOT_COMPONENTS.map(comp => (
                  <IoTCard
                    key={comp.id}
                    component={comp}
                    onClick={() => setSelectedComponent(comp)}
                    isActive={selectedComponent?.id === comp.id}
                  />
                ))}
              </div>
            </section>

            {/* Interaction Layer Detail */}
            <AnimatePresence mode="wait">
              {selectedComponent && (
                <motion.div
                  key={selectedComponent.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm overflow-hidden relative"
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-8">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-4">
                        <h2 className="text-3xl font-black text-gray-900">{selectedComponent.name}</h2>
                        <span className="px-3 py-1 bg-gray-100 text-gray-600 text-xs font-bold rounded-full">
                          {selectedComponent.layer}
                        </span>
                      </div>
                      <p className="text-lg text-gray-600 mb-6 font-medium leading-relaxed">
                        {selectedComponent.description}
                      </p>

                      <div className="space-y-4">
                        <div className="flex items-center space-x-2 text-blue-600">
                          <CheckCircle2 size={20} />
                          <span className="text-sm font-bold uppercase tracking-widest">关键特性</span>
                        </div>
                        <ul className="grid grid-cols-1 gap-3">
                          {selectedComponent.details.map((detail, i) => (
                            <li key={i} className="flex items-center space-x-3 text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                              <span className="w-6 h-6 flex items-center justify-center rounded-full bg-white text-blue-500 font-bold text-xs shadow-sm">
                                {i + 1}
                              </span>
                              <span className="text-sm font-medium">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="md:w-64 space-y-4">
                      <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                        <h4 className="text-xs font-bold text-blue-600 uppercase mb-2">图示描述</h4>
                        <p className="text-sm text-blue-800 font-medium italic">"{selectedComponent.imageDesc}"</p>
                      </div>
                      <div className="bg-orange-50 rounded-2xl p-6 border border-orange-100">
                        <h4 className="text-xs font-bold text-orange-600 uppercase mb-2">思考题</h4>
                        <p className="text-sm text-orange-800 font-medium">如果这部分损坏了，整个医疗系统会有什么后果？</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <section>
              <SimulationGame />
            </section>
          </div>

          {/* Right Column: System Overview & AI Assistant */}
          <div className="lg:col-span-4">
            <div className="sticky top-8 space-y-8">
              {/* Image Module / Topology Map */}
              <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-center items-center text-center">
                <div className="p-4 bg-blue-50 rounded-2xl mb-4">
                  <Network size={40} className="text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">物联网拓扑图</h3>
                <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                  感知层收集身信号，网络层上传云端，应用层反馈医生。
                  这是一个闭环的生命守护系统。
                </p>
                <div className="mt-6 flex space-x-3 opacity-40">
                  <div className="w-10 h-1 bg-blue-200 rounded-full" />
                  <div className="w-10 h-1 bg-green-200 rounded-full" />
                  <div className="w-10 h-1 bg-purple-200 rounded-full" />
                </div>
              </div>

              <AIConsultant />

              <div className="mt-8 bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-6 text-white shadow-xl shadow-blue-200">
                <h3 className="font-bold flex items-center mb-2">
                  <GraduationCap size={20} className="mr-2" />
                  课程重点小结
                </h3>
                <ul className="text-sm space-y-2 text-blue-100 font-medium">
                  <li>• 物联网三层架构：感知、网络、应用</li>
                  <li>• 传感器将物理信号转化为电信号</li>
                  <li>• 数据驱动医疗决策，提高抢救成功率</li>
                  <li>• 自动化录入减少人为失误</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-16 py-8 border-t border-gray-100 text-center text-gray-400 text-xs font-medium">
        <p>© 2026 8年级信息技术主题课堂 - 物联网探索应用</p>
      </footer>
    </div>
  );
}
