/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum IoTLayer {
  PERCEPTION = "感知层",
  NETWORK = "网络层",
  APPLICATION = "应用层",
}

export interface IoTComponent {
  id: string;
  name: string;
  layer: IoTLayer;
  description: string;
  imageDesc: string;
  details: string[];
}

export interface ScenarioEvent {
  id: string;
  title: string;
  description: string;
  affectedComponentId: string;
  status: 'normal' | 'warning' | 'critical';
  correctAction: string;
}

export const IOT_COMPONENTS: IoTComponent[] = [
  {
    id: "liquid-sensor",
    name: "液位传感器",
    layer: IoTLayer.PERCEPTION,
    description: "实时感知输液袋内的药液余量。",
    imageDesc: "传感器粘贴在输液袋上。",
    details: ["感知液位状态", "转换成数字信号 (True/False)", "数据采集第一站"],
  },
  {
    id: "smart-bed-pad",
    name: "智能床垫/手环",
    layer: IoTLayer.PERCEPTION,
    description: "实时监测病人生理体征。",
    imageDesc: "佩戴在病人手腕或放置在床位下。",
    details: ["监测心率、呼吸、体温", "异常高热报警", "意外坠床自动触发报警"],
  },
  {
    id: "iot-cabinet",
    name: "物联网药柜",
    layer: IoTLayer.PERCEPTION,
    description: "精准管理药品存取。",
    imageDesc: "智能感知的透明药柜面板。",
    details: ["利用物联网感知技术", "确保物资安全与追溯", "精准管理药品存取"],
  },
  {
    id: "mqtt-server",
    name: "MQTT服务器",
    layer: IoTLayer.NETWORK,
    description: "负责数据的中转与发布。",
    imageDesc: "机房内的服务器集群。",
    details: ["主控板将状态发布至服务器", "对应‘床位主题’", "实现云端与终端的数据对接"],
  },
  {
    id: "nurse-station",
    name: "护士台智能警报",
    layer: IoTLayer.APPLICATION,
    description: "逻辑反馈与可视化界面。",
    imageDesc: "护士台前的电脑显示器与警铃。",
    details: ["接收‘药液空’信号自动报警", "驱动蜂鸣器报警", "显示具体床位号"],
  },
  {
    id: "data-entry",
    name: "自动化数据录入",
    layer: IoTLayer.APPLICATION,
    description: "无缝对接医院数据库。",
    imageDesc: "护士手中持有的平板电脑。",
    details: ["自动记录体征到数据库", "提高准确性", "减轻护士手工录入负担"],
  },
];
