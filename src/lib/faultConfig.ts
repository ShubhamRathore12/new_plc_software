export const S7_200_TAGS = [
  "AFTER_HEAT_TEMP_MORE_THAN_50",
  "AFTER_HEAT_TEMP_SENSOR_TH_OPEN",
  "AFTER_HEAT_TEMP_SENSOR_TH_SHORT_CIRCUIT",
  "AIR_OUTLET_TEMP_SENSOR_T0_OPEN",
  "AIR_OUTLET_TEMP_SENSOR_T0_SHORT_CIRCUIT",
  "AMBIENT_TEMP_LESS_THAN_4",
  "AMBIENT_TEMP_LOW_THAN_SET_TEMP",
  "AMBIENT_TEMP_OVER_40",
  "AMBIENT_TEMP_OVER_43",
  "AMBIENT_TEMP_SENSOR_T2_OPEN",
  "AMBIENT_TEMP_SENSOR_T2_SHORT_CIRCUIT",
  "ANTI_FREEZE_PROTECTION",
  "BLOWER_CIRCUIT_BREAKER_FAULT",
  "BLOWER_DRIVE_FAULT",
  "C0ND_FAN_TOP",
  "COLD_AIR_TEMP_SENSOR_T1_OPEN",
  "COLD_AIR_TEMP_SENSOR_T1_SHORT_CIRCUIT",
  "COMPRESSOR_CIRCUIT_BREA_FAULT",
  "COND_FAN_CIRCUIT_BREAKE_FAULT",
  "CONDENSER_FAN_DOOR_OPEN",
  "HEATER_CIRCUIT_BREAKER_FAULT",
  "HEATER_RCCCB_TRIP_FAULT",
  "HEATER_TOP_FAULT",
  "HIGH_PRESSURE_FAULT",
  "HIGH_PRESSURE_FAULT_LOCKED",
  "HP_TRANSDUCEER_FAILURE",
  "LOW_PRESSURE_FAULT",
  "LOW_PRESSURE_FAULT_LOCKED",
  "LP_TRANSDUCER_FAILURE",
  "SET_POINT_NOT_ACHIEVED_IN_AERATION_MODE",
  "THREE_PHASE_MONITORING_FAULT",
];

// S7-1200 specific tags
export const S7_1200_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Ambient_air_sensor_1open",
  "COND_FAN_OVERLOAD",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_over_50C",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
  "Low_pressure_1_fault",
  "COMP_FBK_ERROR",
  "Low_pressure_2_fault",
  "Ambient_temp_over_47C",
  "Condenser_fan_2_TOP_fault",
  "Condenser_fan_3_TOP_fault",
  "Condenser_fan_4_TOP_fault",
  "Condenser_fan_2_circuit_breaker_fault",
  "Condenser_fan_3_circuit_breaker_fault",
  "Condenser_fan_4_circuit_breaker_fault",
  "Condenser_fan_5_TOP_fault",
  "Condenser_fan_6_TOP_fault",
  "Condenser_fan_5_circuit_breaker_fault",
  "Condenser_fan_6_circuit_breaker_fault",
  "Condenser_fan_1_circuit_breaker_fault",
  "Condenser_fan_1_TOP_fault",
  "Ambient_air_sensor_1_short_circuit",
  "Ambient_air_sensor_2_open",
  "Ambient_air_sensor_2_short_circuit",
  "Cold_air_sensor_1_open",
  "Cold_air_sensor_1_short_circuit",
  "Cold_air_sensor_2_open",
  "Cold_air_sensor_2_short_circuit",
  "Air_outlet_sensor_1_open",
  "Air_outlet_sensor_1_short_circuit",
  "Air_outlet_sensor_2_open",
  "Air_outlet_sensor_2_short_circuit",
];

export const GPL_115_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Condenser_fan_door_open",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "Low_Pressure_Fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_Over_43C",
  "Compressor_motor_overheat",
  "Low_pressure_fault_Locked",
  "High_pressure_fault_Locked",
  "Ambient_temp_Over_40C",
  "Ambient_temp_Less_than_4C",
  "Cond_Fan_circuit_breaker_fault",
  "Cond_Fan_drive_fault",
  "Cond_Fan_TOP",
  "Ambient_Temp_Sensor_T2_1_Open",
  "Ambient_Temp_Sensor_T2_1_Short_Circuit",
  "Ambient_Temp_Sensor_T2_2_Open",
  "Ambient_Temp_Sensor_T2_2_Short_Circuit",
  "Air_Outlet_Temp_Sensor_T0_1_Open",
  "Air_Outlet_Temp_Sensor_T0_1_Short_Circuit",
  "Air_Outlet_Temp_Sensor_T0_2_Open",
  "Air_Outlet_Temp_Sensor_T0_2_Short_Circuit",
  "Cold_Air_Temp_Sensor_T1_1_Open",
  "Cold_Air_Temp_Sensor_T1_1_Short_Circuit",
  "Cold_Air_Temp_Sensor_T1_2_Open",
  "Cold_Air_Temp_Sensor_T1_2_Short_Circuit",
  "Air_After_Heater_Temp_Sensor_TH_1_Open",
  "Air_After_Heater_Temp_Sensor_TH_1_Short_Circuit",
  "Air_After_Heater_Temp_Sensor_TH_2_Open",
  "Air_After_Heater_Temp_Sensor_TH_2_Short_Circuit",
  "High_Pressure_Fault",
  "Heater_TOP_fault",
  "Heater_drive_Fault",
  "Heater_circuit_breaker_fault",
  "Heater_RCCB_fault",
  "Anti_Freeze_Protection",
  "TH_Temp_more_than_50C",
  "Delta_not_achieved_in_aeration_mode",
  "Warning_LP_transducer_failure",
  "Warning_HP_transducer_failure",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GPL_117_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Cond_fan1_circuit_breaker_fault_I2_2",
  "Condenser_fan1_door_open",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Heater_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "Low_Pressure_Fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_Over_43C",
  "Compressor_motor_overheat",
  "Heater_RCCB_fault",
  "Cond_Fan2_circuit_breaker_fault",
  "Low_pressure_fault_Locked",
  "Anti_Freeze_Protection",
  "High_pressure_fault_Locked",
  "Ambient_temp_Over_40C",
  "Ambient_temp_Less_than_4C",
  "Cond_Fan_1_TOP",
  "Cond_Fan1_circuit_breaker_fault",
  "Cond_Fan_drive_fault",
  "Cond_Fan_2_TOP",
  "Ambient_Temp_Sensor_T2_1_Open",
  "Ambient_Temp_Sensor_T2_1_Short_Circuit",
  "Ambient_Temp_Sensor_T2_2_Open",
  "Ambient_Temp_Sensor_T2_2_Short_Circuit",
  "Air_Outlet_Temp_Sensor_T0_1_Open",
  "Air_Outlet_Temp_Sensor_T0_1_Short_Circuit",
  "Air_Outlet_Temp_Sensor_T0_2_Open",
  "Air_Outlet_Temp_Sensor_T0_2_Short_Circuit",
  "Cold_Air_Temp_Sensor_T1_1_Open",
  "Cold_Air_Temp_Sensor_T1_1_Short_Circuit",
  "Cold_Air_Temp_Sensor_T1_2_Open",
  "Cold_Air_Temp_Sensor_T1_2_Short_Circuit",
  "Air_After_Heater_Temp_Sensor_TH_1_Open",
  "Air_After_Heater_Temp_Sensor_TH_1_Short_Circuit",
  "Air_After_Heater_Temp_Sensor_TH_2_Open",
  "Air_After_Heater_Temp_Sensor_TH_2_Short_Circuit",
  "High_Pressure_Fault",
  "Comp_Oil_Low",
  "Heater_TOP_fault",
  "Heater_drive_Fault",
  "Condenser_fan2_door_open",
  "TH_Temp_more_than_50C",
  "Delta_not_achieved_in_aeration_mode",
  "Warning_LP_transducer_failure",
  "Warning_HP_transducer_failure",
  "Cond_fan_drive_circuit_breaker_fault",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GPL_124_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_below_set",
  "Ambient_temp_above_45",
  "Compressor_motor_temp_high",
  "Low_pressure_1_fault",
  "Compressor_feedback_error",
  "Low_pressure_2_fault",
  "Ambient_temp_above_43",
  "Cond_fan2_TOP_fault",
  "Cond_fan3_TOP_fault",
  "Cond_fan4_TOP_fault",
  "Cond_fan2_cb_fault",
  "Cond_fan3_cb_fault",
  "Cond_fan4_cb_fault",
  "Cond_fan1_cb_fault",
  "Cond_fan1_TOP_fault",
  "T2_1_sensor_open",
  "T2_1_sensor_short",
  "T2_2_sensor_open",
  "T2_2_sensor_short",
  "T1_1_sensor_open",
  "T1_1_sensor_short",
  "T1_2_sensor_open",
  "T1_2_sensor_short",
  "T0_1_sensor_open",
  "T0_1_sensor_short",
  "T0_2_sensor_open",
  "T0_2_sensor_short",
    "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GPL_132_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_lower_than_set_temp.",
  "Ambient_temp_over_45Â°C",
  "Compressor_module_feedback_error",
  "Low_pressure_1_fault",
  "Compressor_feedback_error",
  "Low_pressure_2_fault",
  "Ambient_temp_over_43Â°C",
  "Condenser_fan_2_TOP_fault",
  "Condenser_fan_2_circuit_breaker_fault",
  "Condenser_fan_1_circuit_breaker_fault",
  "Condenser_fan_1_TOP_fault",
  "Ambient_air_sensor_T2_1_open",
  "Ambient_air_sensor_T2_1_short_circuit",
  "Ambient_air_sensor_T2_2_open",
  "Ambient_air_sensor_T2_2_short_circuit",
  "Cold_air_sensor_T1_1_open",
  "Cold_air_sensor_T1_1_short_circuit",
  "Cold air sensor T1_2 open",
  "Cold_air_sensor_T1_2_short_circuit",
  "Air_outlet_sensor_T0_1_open",
  "Air_outlet_sensor_T0_1_short_circuit",
  "Air_outlet_sensor_T0_2_open",
  "Air_outlet_sensor_T0_2_short_circuit",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GTPL_136_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_over_43C",
  "Compressor_motor_winding_temp_high",
  "Low_pressure_1_fault",
  "Compressor_feedback_error",
  "Low_pressure_2_fault",
  "Ambient_temp_over_40C",
  "Condenser_fan2_TOP_fault",
  "Condenser_fan3_TOP_fault",
  "Condenser_fan4_TOP_fault",
  "Condenser_fan2_circuit_breaker_fault",
  "Condenser_fan3_circuit_breaker_fault",
  "Condenser_fan4_circuit_breaker_fault",
  "Condenser_fan1_circuit_breaker_fault",
  "Condenser_fan1_TOP_fault",
  "Ambient_air_sensor_T2_1_open",
  "Ambient_air_sensor_T2_1_short_circuit",
  "Ambient_air_sensor_T2_2_open",
  "Ambient_air_sensor_T2_2_short_circuit",
  "Cold_air_sensor_T1_1_open",
  "Cold_air_sensor_T1_1_short_circuit",
  "Cold_air_sensor_T1_2_open",
  "Cold_air_sensor_T1_2_short_circuit",
  "Air_outlet_sensor_T0_1_open",
  "Air_outlet_sensor_T0_1_short_circuit",
  "Air_outlet_sensor_T0_2_open",
  "Air_outlet_sensor_T0_2_short_circuit",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GTPL_137_138_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_over_43C",
  "Compressor_motor_winding_temp_high",
  "Low_pressure_1_fault",
  "Compressor_feedback_error",
  "Low_pressure_2_fault",
  "Ambient_temp_over_40C",
  "Condenser_fan2_TOP_fault",
  "Condenser_fan3_TOP_fault",
  "Condenser_fan4_TOP_fault",
  "Condenser_fan2_circuit_breaker_fault",
  "Condenser_fan3_circuit_breaker_fault",
  "Condenser_fan4_circuit_breaker_fault",
  "Condenser_fan1_circuit_breaker_fault",
  "Condenser_fan1_TOP_fault",
  "Ambient_air_sensor_T2_1_open",
  "Ambient_air_sensor_T2_1_short_circuit",
  "Ambient_air_sensor_T2_2_open",
  "Ambient_air_sensor_T2_2_short_circuit",
  "Cold_air_sensor_T1_1_open",
  "Cold_air_sensor_T1_1_short_circuit",
  "Cold_air_sensor_T1_2_open",
  "Cold_air_sensor_T1_2_short_circuit",
  "Air_outlet_sensor_T0_1_open",
  "Air_outlet_sensor_T0_1_short_circuit",
  "Air_outlet_sensor_T0_2_open",
  "Air_outlet_sensor_T0_2_short_circuit",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GTPL_134_135_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Ambient_air_sensor_T2_1_open",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_over_43C",
  "Compressor_motor_winding_temp_high",
  "Low_pressure_1_fault",
  "Compressor_feedback_error",
  "Low_pressure_2_fault",
  "Ambient_temp_over_40C",
  "Condenser_fan2_TOP_fault",
  "Condenser_fan3_TOP_fault",
  "Condenser_fan4_TOP_fault",
  "Condenser_fan2_circuit_breaker_fault",
  "Condenser_fan3_circuit_breaker_fault",
  "Condenser_fan4_circuit_breaker_fault",
  "Condenser_fan1_circuit_breaker_fault",
  "Condenser_fan1_TOP_fault",
  "Ambient_air_sensor_T2_1_short_circuit",
  "Ambient_air_sensor_T2_2_open",
  "Ambient_air_sensor_T2_2_short_circuit",
  "Cold_air_sensor_T1_1_open",
  "Cold_air_sensor_T1_1_short_circuit",
  "Cold_air_sensor_T1_2_open",
  "Cold_air_sensor_T1_2_short_circuit",
  "Air_outlet_sensor_T0_1_open",
  "Air_outlet_sensor_T0_1_short_circuit",
  "Air_outlet_sensor_T0_2_open",
  "Air_outlet_sensor_T0_2_short_circuit",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

export const GTPL_139_TAGS = [
  "Compressor_circuit_breaker_fault",
  "Oil_pressure_low",
  "Blower_drive_fault",
  "Blower_circuit_breaker_fault",
  "Three_phase_monitor_fault",
  "High_pressure_fault",
  "Ambient_temp_lower_than_set_temp",
  "Ambient_temp_over_45C",
  "Compressor_module_feedback_error",
  "Low_pressure_1_fault",
  "Compressor_feedback_error",
  "Low_pressure_2_fault",
  "Ambient_temp_over_43C",
  "Condenser_fan_2_TOP_fault",
  "Condenser_fan_2_circuit_breaker_fault",
  "Condenser_fan_1_circuit_breaker_fault",
  "Condenser_fan_1_TOP_fault",
  "Ambient_air_sensor_T2_1_open",
  "Ambient_air_sensor_T2_1_short_circuit",
  "Ambient_air_sensor_T2_2_open",
  "Ambient_air_sensor_T2_2_short_circuit",
  "Cold_air_sensor_T1_1_open",
  "Cold_air_sensor_T1_1_short_circuit",
  "Cold_air_sensor_T1_2_open",
  "Cold_air_sensor_T1_2_short_circuit",
  "Air_outlet_sensor_T0_1_open",
  "Air_outlet_sensor_T0_1_short_circuit",
  "Air_outlet_sensor_T0_2_open",
  "Air_outlet_sensor_T0_2_short_circuit",
  "COMP_MODULE_FEEDBACK_ERROR_Si_I1",
];

// Machine configuration type
interface MachineConfig {
  table: string;
  tags: string[];
  type: string;
  faultCodeColumn: string; // Column name for FAULT_CODE in database
  activeFaultColumns: string[]; // Columns that represent active faults (boolean/enum columns)
  alarmHistoryTable?: string; // Optional separate alarm history table
}

// Fault columns for each machine type (columns after FAULT_CODE in database)
// Imported from faultConfig_complete.ts
import { MACHINE_FAULT_COLUMNS as COMPLETE_FAULT_COLUMNS } from "./faultConfig_complete";
import {
  GTPL_156_157_FAULT_COLUMNS,
} from "./gtpl156157Config";

export const MACHINE_FAULT_COLUMNS = COMPLETE_FAULT_COLUMNS;
export const MACHINE_CONFIG: Record<string, MachineConfig> = {
  // S7-200
  "GTPL-118-gT-60T-S7-200": {
    table: "GTPL_118_GT_60T_S7_1200",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-149-gT-60T-S7-1200": {
    table: "GTPL_149_GT_60T_S7_1200",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_149_GT_60T_S7_1200"],
  },
  "GTPL-173-gT-60T-S7-1200": {
    table: "GTPL_173_GT_60T_S7_1200",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_149_GT_60T_S7_1200"],
  },
  "GTPL-108-gT-40E-P-S7-200": {
    table: "GTPL_108_gT_40E_P_S7_200_Germany",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-109-gT-40E-P-S7-200": {
    table: "GTPL_109_gT_40E_P_S7_200_Germany",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-110-gT-40E-P-S7-200": {
    table: "GTPL_110_gT_40E_P_S7_200_Germany",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-111-gT-80E-P-S7-200": {
    table: "GTPL_111_gT_80E_P_S7_200_Germany",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-112-gT-80E-P-S7-200": {
    table: "GTPL_112_gT_80E_P_S7_200_Germany",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-113-gT-80E-P-S7-200": {
    table: "GTPL_113_gT_80E_P_S7_200_Germany",
    tags: S7_200_TAGS,
    type: "S7-200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },

  // S7-1200 (including GTPL-115)
  "GTPL-122-gT-1000T-S7-1200": {
    table: "gtpl_122_s7_1200_01",
    tags: S7_1200_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "Gtpl-S7-1200-02": {
    table: "gtpl_122_s7_1200_01",
    tags: S7_1200_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-030-gT-180E-S7-1200": {
    table: "GTPL_114_GT_140E_S7_1200",
    tags: GPL_115_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GPL_115_TAGS,
  },
  "GTPL-115-gT-180E-S7-1200": {
    table: "GTPL_115_GT_180E_S7_1200",
    tags: GPL_115_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GPL_115_TAGS,
  },
  "GTPL-044-GT-140E-S7-1200": {
    table: "GTPL_044_GT_140E_S7_1200",
    tags: GPL_115_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GPL_115_TAGS,
  },
  "GTPL-116-gT-240E-S7-1200": {
    table: "GTPL_116_GT_240E_S7_1200",
    tags: GPL_117_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-117-gT-320E-S7-1200": {
    table: "GTPL_117_GT_320E_S7_1200",
    tags: GPL_117_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-119-gT-180E-S7-1200": {
    table: "GTPL_119_GT_180E_S7_1200",
    tags: GPL_115_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GPL_115_TAGS,
  },
  "GTPL-120-gT-180E-S7-1200": {
    table: "GTPL_120_GT_180E_S7_1200",
    tags: GPL_115_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GPL_115_TAGS,
  },
  "GTPL-141-gT-140E-S7-1200": {
    table: "GTPL_141_GT_140E_S7_1200",
    tags: GPL_115_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GPL_115_TAGS,
  },
  "GTPL-121-gT-1000T-S7-1200": {
    table: "GTPL_121_GT1000T",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-131-gT-650T-S7-1200": {
    table: "GTPL_131_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_131_GT_650T_S7_1200"],
  },
  "GTPL-081-gT-650T-S7-1200": {
    table: "GTPL_081_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_081_GT_650T_S7_1200"],
  },
  "GTPL-105-gT-650T-S7-1200": {
    table: "GTPL_105_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_105_GT_650T_S7_1200"],
  },
  "GTPL-068-gT-650T-S7-1200": {
    table: "GTPL_133_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-104-gT-650T-S7-1200": {
    table: "GTPL_133_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_104_GT_650T_S7_1200"],
  },
  "GTPL-154-gT-650T-S7-1200": {
    table: "GTPL_154_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-155-gT-650T-S7-1200": {
    table: "GTPL_155_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-159-gT-650T-S7-1200": {
    table: "GTPL_159_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-160-gT-650T-S7-1200": {
    table: "GTPL_160_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-161-gT-650T-S7-1200": {
    table: "GTPL_161_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-162-gT-650T-S7-1200": {
    table: "GTPL_162_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-163-gT-650T-S7-1200": {
    table: "GTPL_163_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-164-gT-650T-S7-1200": {
    table: "GTPL_164_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-165-gT-650T-S7-1200": {
    table: "GTPL_165_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-166-gT-650T-S7-1200": {
    table: "GTPL_166_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-167-gT-650T-S7-1200": {
    table: "GTPL_167_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-168-gT-650T-S7-1200": {
    table: "GTPL_168_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-169-gT-650T-S7-1200": {
    table: "GTPL_169_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-170-gT-650T-S7-1200": {
    table: "GTPL_170_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-171-gT-650T-S7-1200": {
    table: "GTPL_171_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-172-gT-650T-S7-1200": {
    table: "GTPL_172_GT_650T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-124-gT-450T-S7-1200": {
    table: "GTPL_124_GT_450T_S7_1200",
    tags: GPL_124_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-132-300-AP-S7-1200": {
    table: "GTPL_132_GT650T",
    tags: GPL_132_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-137-gT-450T-S7-1200": {
    table: "GTPL_137_GT_450T_S7_1200",
    tags: GTPL_137_138_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-138-gT-450T-S7-1200": {
    table: "GTPL_138_GT_450T_S7_1200",
    tags: GTPL_137_138_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-136-gT-450AP": {
    table: "GTPL_136_GT_450AP_S7_1200",
    tags: GTPL_136_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-134-gT-450T-S7-1200": {
    table: "GTPL_134_GT_450T_S7_1200",
    tags: GTPL_134_135_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-135-gT-450T-S7-1200": {
    table: "GTPL_135_GT_450T_S7_1200",
    tags: GTPL_134_135_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-145-gT-450T-S7-1200": {
    table: "GTPL_145_GT_450T_S7_1200",
    tags: GTPL_134_135_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-148-gT-450T-S7-1200": {
    table: "GTPL_148_GT_450T_S7_1200",
    tags: GTPL_134_135_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-061-gT-450T-S7-1200": {
    table: "GTPL_061_GT_450T_S7_1200",
    tags: GTPL_134_135_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_061_GT_450T_S7_1200"],
  },
  "GTPL-139-gT-300AP-S7-1200": {
    table: "GTPL_139_GT300AP",
    tags: GTPL_139_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-144-gT-300AP-S7-1200": {
    table: "GTPL_144_GT_300AP_S7_1200",
    tags: GTPL_139_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-142-gT-450AP-S7-1200": {
    table: "GTPL_132_GT650T",
    tags: GPL_132_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-123-gT-450AP": {
    table: "GTPL_123_GT_450AP_S7_1200",
    tags: GPL_132_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  "GTPL-143-gT-450AP-S7-1200": {
    table: "GTPL_132_GT650T",
    tags: GPL_132_TAGS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: MACHINE_FAULT_COLUMNS["GTPL_068_GT_650T_S7_1200"],
  },
  // Philippines silo chillers â€” tags/faults come from the SILO I/O list
  "GTPL-156-gT-450T-S7-1200": {
    table: "GTPL_156_GT_450T_S7_1200",
    tags: GTPL_156_157_FAULT_COLUMNS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GTPL_156_157_FAULT_COLUMNS,
  },
  "GTPL-157-gT-450T-S7-1200": {
    table: "GTPL_157_GT_450T_S7_1200",
    tags: GTPL_156_157_FAULT_COLUMNS,
    type: "S7-1200",
    faultCodeColumn: "FAULT_CODE",
    activeFaultColumns: GTPL_156_157_FAULT_COLUMNS,
  },
};

// Optional alias mapping (e.g. "GPL-115" â†’ "GTPL-115-gT-180E-S7-1200")
export const MACHINE_NAME_ALIASES: Record<string, string> = {
  "GPL-115": "GTPL-115-gT-180E-S7-1200",
  "GPL-117": "GTPL-117-gT-320E-S7-1200",
  "GPL-030": "GTPL-030-gT-180E-S7-1200",
  "GPL-132": "GTPL-132-300-AP-S7-1200",
  "GPL-142": "GTPL-142-gT-450AP-S7-1200",
  "GPL-143": "GTPL-143-gT-450AP-S7-1200",
  "GTPL-061": "GTPL-061-gT-450T-S7-1200",
  "GTPL-156": "GTPL-156-gT-450T-S7-1200",
  "GTPL-157": "GTPL-157-gT-450T-S7-1200",
};

// Fault code type
interface FaultCode {
  code: number;
  description: string;
}

// Fault codes for different machine types
export const FAULT_CODES: Record<string, FaultCode[]> = {
  "S7-200": [
    { code: 1, description: "Compressor circuit breaker fault" },
    { code: 2, description: "Condenser fan door open" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 6, description: "Heater circuit breaker fault" },
    { code: 7, description: "Three phase monitor fault" },
    { code: 8, description: "Low Pressure Fault" },
    { code: 9, description: "Ambient temp lower than set temp" },
    { code: 10, description: "Ambient temp. Over 43Â°C" },
    { code: 12, description: "Heater RCCB fault" },
    { code: 13, description: "Cond Fan circuit breaker fault" },
    { code: 14, description: "Low pressure fault : Locked" },
    { code: 15, description: "Anti Freeze Protection" },
    { code: 16, description: "High pressure fault : Locked" },
    { code: 17, description: "Ambient temp. Over 40Â°C" },
    { code: 18, description: "Ambient temp. Less than 4Â°C" },
    { code: 19, description: "Cond Fan TOP" },
    { code: 23, description: "Ambient Temp Sensor T2 Open" },
    { code: 24, description: "Ambient Temp Sensor T2 Short Circuit" },
    { code: 27, description: "Air Outlet Temp Sensor T0 Open" },
    { code: 28, description: "Air Outlet Temp Sensor T0 Short Circuit" },
    { code: 31, description: "Cold Air Temp Sensor T1 Open" },
    { code: 32, description: "Cold Air Temp Sensor T1 short circuit" },
    { code: 35, description: "Air After Heater Temp Sensor TH Open" },
    { code: 36, description: "Air After Heater Temp Sensor TH short circuit" },
    { code: 39, description: "High Pressure Fault" },
    { code: 41, description: "Heater TOP fault" },
    { code: 44, description: "TH Air After Heater Temp more than 50 Â°C" },
    {
      code: 45,
      description: "Warning : Delta value not achieved in aeration mode",
    },
    { code: 48, description: "Warning : LP transducer failure" },
    { code: 49, description: "Warning : HP transducer failure" },
  ],
  "S7-1200": [
    { code: 1, description: "Compressor_circuit_breaker_fault" },
    { code: 2, description: "Oil_pressure_low" },
    { code: 3, description: "Blower_drive_fault" },
    { code: 4, description: "Blower_circuit_breaker_fault" },
    { code: 5, description: "Ambient_air_sensor_1open" },
    { code: 6, description: "COND_FAN_OVERLOAD" },
    { code: 7, description: "Three_phase_monitor_fault" },
    { code: 8, description: "High_pressure_fault" },
    { code: 9, description: "Ambient_temp._lower_than_set_temp." },
    { code: 10, description: "Ambient_temp._over_50Â°C" },
    { code: 11, description: "COMP._MODULE_FEEDBACK_ERROR_(Si-I1)" },
    { code: 14, description: "Low_pressure_1_fault" },
    { code: 15, description: "COMP_FBK_ERROR" },
    { code: 16, description: "Low_pressure_2_fault" },
    { code: 17, description: "Ambient_temp._over_47Â°C" },
    { code: 18, description: "Condenser_fan_2_TOP_fault" },
    { code: 19, description: "Condenser_fan_3_TOP_fault" },
    { code: 20, description: "Condenser_fan_4_TOP_fault" },
    { code: 21, description: "Condenser_fan_2_circuit_breaker_fault" },
    { code: 22, description: "Condenser_fan_3_circuit_breaker_fault" },
    { code: 23, description: "Condenser_fan_4_circuit_breaker_fault" },
    { code: 24, description: "Condenser_fan_5_TOP_fault" },
    { code: 25, description: "Condenser_fan_6_TOP_fault" },
    { code: 26, description: "Condenser_fan_5_circuit_breaker_fault" },
    { code: 27, description: "Condenser_fan_6_circuit_breaker_fault" },
    { code: 30, description: "Condenser_fan_1_circuit_breaker_fault" },
    { code: 31, description: "Condenser_fan_1_TOP_fault" },
    { code: 32, description: "Ambient_air_sensor_1_short_circuit" },
    { code: 33, description: "Ambient_air_sensor_2_open" },
    { code: 34, description: "Ambient_air_sensor_2_short_circuit" },
    { code: 35, description: "Cold_air_sensor_1_open" },
    { code: 36, description: "Cold_air_sensor_1_short_circuit" },
    { code: 37, description: "Cold_air_sensor_2_open" },
    { code: 38, description: "Cold_air_sensor_2_short_circuit" },
    { code: 39, description: "Air_outlet_sensor_1_open" },
    { code: 40, description: "Air_outlet_sensor_1_short_circuit" },
    { code: 41, description: "Air_outlet_sensor_2_open" },
    { code: 42, description: "Air_outlet_sensor_2_short_circuit" },
  ],
  "GPL-115": [
    { code: 1, description: "Compressor_circuit_breaker_fault" },
    { code: 2, description: "Condenser_fan_door_open" },
    { code: 3, description: "Blower_drive_fault" },
    { code: 4, description: "Blower_circuit_breaker_fault" },
    { code: 6, description: "Heater_circuit_breaker_fault" },
    { code: 7, description: "Three_phase_monitor_fault" },
    { code: 8, description: "Low_Pressure_Fault" },
    { code: 9, description: "Ambient_temp_lower_than_set_temp" },
    { code: 10, description: "Ambient_temp_Over_43C" },
    { code: 11, description: "Compressor_motor_overheat" },
    { code: 12, description: "Heater_RCCB_fault" },
    { code: 14, description: "Low_pressure_fault_Locked" },
    { code: 15, description: "Anti_Freeze_Protection" },
    { code: 16, description: "High_pressure_fault_Locked" },
    { code: 17, description: "Ambient_temp_Over_40C" },
    { code: 18, description: "Ambient_temp_Less_than_4C" },
    { code: 20, description: "Cond_Fan_circuit_breaker_fault" },
    { code: 21, description: "Cond_Fan_drive_fault" },
    { code: 22, description: "Cond_Fan_TOP" },
    { code: 23, description: "Ambient_Temp_Sensor_T2_1_Open" },
    { code: 24, description: "Ambient_Temp_Sensor_T2_1_Short_Circuit" },
    { code: 25, description: "Ambient_Temp_Sensor_T2_2_Open" },
    { code: 26, description: "Ambient_Temp_Sensor_T2_2_Short_Circuit" },
    { code: 27, description: "Air_Outlet_Temp_Sensor_T0_1_Open" },
    { code: 28, description: "Air_Outlet_Temp_Sensor_T0_1_Short_Circuit" },
    { code: 29, description: "Air_Outlet_Temp_Sensor_T0_2_Open" },
    { code: 30, description: "Air_Outlet_Temp_Sensor_T0_2_Short_Circuit" },
    { code: 31, description: "Cold_Air_Temp_Sensor_T1_1_Open" },
    { code: 32, description: "Cold_Air_Temp_Sensor_T1_1_Short_Circuit" },
    { code: 33, description: "Cold_Air_Temp_Sensor_T1_2_Open" },
    { code: 34, description: "Cold_Air_Temp_Sensor_T1_2_Short_Circuit" },
    { code: 35, description: "Air_After_Heater_Temp_Sensor_TH_1_Open" },
    {
      code: 36,
      description: "Air_After_Heater_Temp_Sensor_TH_1_Short_Circuit",
    },
    { code: 37, description: "Air_After_Heater_Temp_Sensor_TH_2_Open" },
    {
      code: 38,
      description: "Air_After_Heater_Temp_Sensor_TH_2_Short_Circuit",
    },
    { code: 39, description: "High_Pressure_Fault" },
    { code: 41, description: "Heater_TOP_fault" },
    { code: 42, description: "Heater_drive_Fault" },
    { code: 44, description: "TH_Temp_more_than_50C" },
    { code: 45, description: "Delta_not_achieved_in_aeration_mode" },
    { code: 48, description: "Warning_LP_transducer_failure" },
    { code: 49, description: "Warning_HP_transducer_failure" },
  ],
  "GPL-117": [
    { code: 1, description: "Compressor_circuit_breaker_fault" },
    { code: 2, description: "Condenser_fan1_door_open" },
    { code: 3, description: "Blower_drive_fault" },
    { code: 4, description: "Blower_circuit_breaker_fault" },
    { code: 6, description: "Heater_circuit_breaker_fault" },
    { code: 7, description: "Three_phase_monitor_fault" },
    { code: 8, description: "Low_Pressure_Fault" },
    { code: 9, description: "Ambient_temp_lower_than_set_temp" },
    { code: 10, description: "Ambient_temp_Over_43C" },
    { code: 11, description: "Compressor_motor_overheat" },
    { code: 12, description: "Heater_RCCB_fault" },
    { code: 13, description: "Cond_Fan2_circuit_breaker_fault" },
    { code: 14, description: "Low_pressure_fault_Locked" },
    { code: 15, description: "Anti_Freeze_Protection" },
    { code: 16, description: "High_pressure_fault_Locked" },
    { code: 17, description: "Ambient_temp_Over_40C" },
    { code: 18, description: "Ambient_temp_Less_than_4C" },
    { code: 19, description: "Cond_Fan_1_TOP" },
    { code: 20, description: "Cond_Fan1_circuit_breaker_fault" },
    { code: 21, description: "Cond_Fan_drive_fault" },
    { code: 22, description: "Cond_Fan_2_TOP" },
    { code: 23, description: "Ambient_Temp_Sensor_T2_1_Open" },
    { code: 24, description: "Ambient_Temp_Sensor_T2_1_Short_Circuit" },
    { code: 25, description: "Ambient_Temp_Sensor_T2_2_Open" },
    { code: 26, description: "Ambient_Temp_Sensor_T2_2_Short_Circuit" },
    { code: 27, description: "Air_Outlet_Temp_Sensor_T0_1_Open" },
    { code: 28, description: "Air_Outlet_Temp_Sensor_T0_1_Short_Circuit" },
    { code: 29, description: "Air_Outlet_Temp_Sensor_T0_2_Open" },
    { code: 30, description: "Air_Outlet_Temp_Sensor_T0_2_Short_Circuit" },
    { code: 31, description: "Cold_Air_Temp_Sensor_T1_1_Open" },
    { code: 32, description: "Cold_Air_Temp_Sensor_T1_1_Short_Circuit" },
    { code: 33, description: "Cold_Air_Temp_Sensor_T1_2_Open" },
    { code: 34, description: "Cold_Air_Temp_Sensor_T1_2_Short_Circuit" },
    { code: 35, description: "Air_After_Heater_Temp_Sensor_TH_1_Open" },
    {
      code: 36,
      description: "Air_After_Heater_Temp_Sensor_TH_1_Short_Circuit",
    },
    { code: 37, description: "Air_After_Heater_Temp_Sensor_TH_2_Open" },
    {
      code: 38,
      description: "Air_After_Heater_Temp_Sensor_TH_2_Short_Circuit",
    },
    { code: 39, description: "High_Pressure_Fault" },
    { code: 40, description: "Comp_Oil_Low" },
    { code: 41, description: "Heater_TOP_fault" },
    { code: 42, description: "Heater_drive_Fault" },
    { code: 43, description: "Condenser_fan2_door_open" },
    { code: 44, description: "TH_Temp_more_than_50C" },
    { code: 45, description: "Delta_not_achieved_in_aeration_mode" },
    { code: 48, description: "Warning_LP_transducer_failure" },
    { code: 49, description: "Warning_HP_transducer_failure" },
  ],
  "GTPL-124": [
    { code: 1, description: "Compressor_circuit_breaker_fault" },
    { code: 2, description: "Oil_pressure_low" },
    { code: 3, description: "Blower_drive_fault" },
    { code: 4, description: "Blower_circuit_breaker_fault" },
    { code: 5, description: "Three_phase_monitor_fault" },
    { code: 6, description: "High_pressure_fault" },
    { code: 7, description: "Ambient_temp_below_set" },
    { code: 8, description: "Ambient_temp_above_45" },
    { code: 9, description: "Compressor_motor_temp_high" },
    { code: 10, description: "Low_pressure_1_fault" },
    { code: 11, description: "Compressor_feedback_error" },
    { code: 12, description: "Low_pressure_2_fault" },
    { code: 13, description: "Ambient_temp_above_43" },
    { code: 14, description: "Cond_fan2_TOP_fault" },
    { code: 15, description: "Cond_fan3_TOP_fault" },
    { code: 16, description: "Cond_fan4_TOP_fault" },
    { code: 17, description: "Cond_fan2_cb_fault" },
    { code: 18, description: "Cond_fan3_cb_fault" },
    { code: 19, description: "Cond_fan4_cb_fault" },
    { code: 20, description: "Cond_fan1_cb_fault" },
    { code: 21, description: "Cond_fan1_TOP_fault" },
    { code: 22, description: "T2_1_sensor_open" },
    { code: 23, description: "T2_1_sensor_short" },
    { code: 24, description: "T2_2_sensor_open" },
    { code: 25, description: "T2_2_sensor_short" },
    { code: 26, description: "T1_1_sensor_open" },
    { code: 27, description: "T1_1_sensor_short" },
    { code: 28, description: "T1_2_sensor_open" },
    { code: 29, description: "T1_2_sensor_short" },
    { code: 30, description: "T0_1_sensor_open" },
    { code: 31, description: "T0_1_sensor_short" },
    { code: 32, description: "T0_2_sensor_open" },
    { code: 33, description: "T0_2_sensor_short" },
  ],
  GTPL_132: [
    { code: 1, description: "Compressor_circuit_breaker_fault" },
    { code: 2, description: "Oil pressure low" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 5, description: "Three phase monitor fault" },
    { code: 6, description: "High pressure fault" },
    { code: 7, description: "Ambient temp. lower than set temp." },
    { code: 8, description: "Ambient temp. over 45Â°C" },
    { code: 9, description: "Compressor module feedback error" },
    { code: 10, description: "Low pressure 1 fault" },
    { code: 11, description: "Compressor feedback error" },
    { code: 12, description: "Low pressure 2 fault" },
    { code: 13, description: "Ambient temp. over 43Â°C" },
    { code: 14, description: "Condenser fan 2 TOP fault" },
    { code: 15, description: "Condenser fan 2 circuit breaker fault" },
    { code: 16, description: "Condenser fan 1 circuit breaker fault" },
    { code: 17, description: "Condenser fan 1 TOP fault" },
    { code: 18, description: "Ambient air sensor T2.1 open" },
    { code: 19, description: "Ambient air sensor T2.1 short circuit" },
    { code: 20, description: "Ambient air sensor T2.2 open" },
    { code: 21, description: "Ambient air sensor T2.2 short circuit" },
    { code: 22, description: "Cold air sensor T1.1 open" },
    { code: 23, description: "Cold air sensor T1.1 short circuit" },
    { code: 24, description: "Cold air sensor T1.2 open" },
    { code: 25, description: "Cold air sensor T1.2 short circuit" },
    { code: 26, description: "Air outlet sensor T0.1 open" },
    { code: 27, description: "Air outlet sensor T0.1 short circuit" },
    { code: 28, description: "Air outlet sensor T0.2 open" },
    { code: 29, description: "Air outlet sensor T0.2 short circuit" },
  ],
  GTPL_118: [
    { code: 1, description: "Compressor circuit breaker fault" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 5, description: "Ambient air sensor T2 open" },
    { code: 7, description: "Three phase monitor fault" },
    { code: 8, description: "High pressure fault" },
    { code: 9, description: "Ambient temp lower than set temp" },
    { code: 10, description: "Ambient temp over 45Â°C" },
    { code: 11, description: "Compressor motor overheat" },
    { code: 12, description: "Condenser fan door open" },
    { code: 14, description: "Low pressure 1 fault" },
    { code: 15, description: "Compressor running status fault" },
    { code: 16, description: "Low pressure 2 fault" },
    { code: 17, description: "Ambient temp over 43Â°C" },
    { code: 28, description: "Discharge pressure high, please clean the filter" },
    { code: 30, description: "Condenser fan circuit breaker fault" },
    { code: 31, description: "Condenser fan TOP fault" },
    { code: 32, description: "Ambient air sensor T2 short circuit" },
    { code: 35, description: "Cold air sensor T1 open" },
    { code: 36, description: "Cold air sensor T1 short circuit" },
    { code: 39, description: "Air outlet sensor T0 open" },
    { code: 40, description: "Air outlet sensor T0 short circuit" },
  ],
  GTPL_137: [
    { code: 1, description: "Compressor circuit breaker" },
    { code: 2, description: "Compressor module feedback error" },
    { code: 3, description: "Compressor in operation" },
    { code: 4, description: "Compressor oil low" },
    { code: 5, description: "Blower drive fault" },
    { code: 6, description: "Blower drive in operation" },
    { code: 7, description: "Blower circuit breaker" },
    { code: 8, description: "Condenser fan1 TOP fault" },
    { code: 9, description: "Condenser fan1 circuit breaker" },
    { code: 10, description: "Spare" },
    { code: 11, description: "Low pressure fault" },
    { code: 12, description: "High Pressure Fault" },
    { code: 13, description: "Start/stop" },
    { code: 14, description: "Three phase monitor fault" },
    { code: 15, description: "Spare" },
    { code: 16, description: "Cond fan2 TOP fault" },
    { code: 17, description: "Cond fan3 TOP fault" },
    { code: 18, description: "Cond fan4 TOP fault" },
    { code: 19, description: "Cond fan2 circuit breaker fault" },
    { code: 20, description: "Cond fan3 circuit breaker fault" },
    { code: 21, description: "Cond fan4 circuit breaker fault" },
  ],
  GTPL_138: [
    { code: 1, description: "Compressor circuit breaker" },
    { code: 2, description: "Compressor module feedback error" },
    { code: 3, description: "Compressor in operation" },
    { code: 4, description: "Compressor oil low" },
    { code: 5, description: "Blower drive fault" },
    { code: 6, description: "Blower drive in operation" },
    { code: 7, description: "Blower circuit breaker" },
    { code: 8, description: "Condenser fan1 TOP fault" },
    { code: 9, description: "Condenser fan1 circuit breaker" },
    { code: 10, description: "Spare" },
    { code: 11, description: "Low pressure fault" },
    { code: 12, description: "High Pressure Fault" },
    { code: 13, description: "Start/stop" },
    { code: 14, description: "Three phase monitor fault" },
    { code: 15, description: "Spare" },
    { code: 16, description: "Cond fan2 TOP fault" },
    { code: 17, description: "Cond fan3 TOP fault" },
    { code: 18, description: "Cond fan4 TOP fault" },
    { code: 19, description: "Cond fan2 circuit breaker fault" },
    { code: 20, description: "Cond fan3 circuit breaker fault" },
    { code: 21, description: "Cond fan4 circuit breaker fault" },
  ],
  GTPL_136: [
    { code: 1, description: "Compressor circuit breaker fault" },
    { code: 2, description: "Oil pressure low" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 5, description: "Three phase monitor fault" },
    { code: 6, description: "High pressure fault" },
    { code: 7, description: "Ambient temp lower than set temp" },
    { code: 8, description: "Ambient temp over 43Â°C" },
    { code: 9, description: "Compressor motor winding temp high" },
    { code: 10, description: "Low pressure 1 fault" },
    { code: 11, description: "Compressor feedback error" },
    { code: 12, description: "Low pressure 2 fault" },
    { code: 13, description: "Ambient temp over 40Â°C" },
    { code: 14, description: "Condenser fan2 TOP fault" },
    { code: 15, description: "Condenser fan3 TOP fault" },
    { code: 16, description: "Condenser fan4 TOP fault" },
    { code: 17, description: "Condenser fan2 circuit breaker fault" },
    { code: 18, description: "Condenser fan3 circuit breaker fault" },
    { code: 19, description: "Condenser fan4 circuit breaker fault" },
    { code: 20, description: "Condenser fan1 circuit breaker fault" },
    { code: 21, description: "Condenser fan1 TOP fault" },
    { code: 22, description: "Ambient air sensor T2.1 open" },
    { code: 23, description: "Ambient air sensor T2.1 short circuit" },
    { code: 24, description: "Ambient air sensor T2.2 open" },
    { code: 25, description: "Ambient air sensor T2.2 short circuit" },
    { code: 26, description: "Cold air sensor T1.1 open" },
    { code: 27, description: "Cold air sensor T1.1 short circuit" },
    { code: 28, description: "Cold air sensor T1.2 open" },
    { code: 29, description: "Cold air sensor T1.2 short circuit" },
    { code: 30, description: "Air outlet sensor T0.1 open" },
    { code: 31, description: "Air outlet sensor T0.1 short circuit" },
    { code: 32, description: "Air outlet sensor T0.2 open" },
    { code: 33, description: "Air outlet sensor T0.2 short circuit" },
  ],
  GTPL_134: [
    { code: 1, description: "Compressor circuit breaker fault" },
    { code: 2, description: "Oil pressure low" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 5, description: "Ambient air sensor T2.1 open" },
    { code: 7, description: "Three phase monitor fault" },
    { code: 8, description: "High pressure fault" },
    { code: 9, description: "Ambient temp. lower than set temp." },
    { code: 10, description: "Ambient temp. over 43Â°C" },
    { code: 11, description: "Compressor motor winding temp. high" },
    { code: 14, description: "Low pressure 1 fault" },
    { code: 15, description: "Compressor feedback error" },
    { code: 16, description: "Low pressure 2 fault" },
    { code: 17, description: "Ambient temp. over 40Â°C" },
    { code: 18, description: "Condenser fan 2 TOP fault" },
    { code: 19, description: "Condenser fan 3 TOP fault" },
    { code: 20, description: "Condenser fan 4 TOP fault" },
    { code: 21, description: "Condenser fan 2 circuit breaker fault" },
    { code: 22, description: "Condenser fan 3 circuit breaker fault" },
    { code: 23, description: "Condenser fan 4 circuit breaker fault" },
    { code: 30, description: "Condenser fan 1 circuit breaker fault" },
    { code: 31, description: "Condenser fan 1 TOP fault" },
    { code: 32, description: "Ambient air sensor T2.1 short circuit" },
    { code: 33, description: "Ambient air sensor T2.2 open" },
    { code: 34, description: "Ambient air sensor T2.2 short circuit" },
    { code: 35, description: "Cold air sensor T1.1 open" },
    { code: 36, description: "Cold air sensor T1.1 short circuit" },
    { code: 37, description: "Cold air sensor T1.2 open" },
    { code: 38, description: "Cold air sensor T1.2 short circuit" },
    { code: 39, description: "Air outlet sensor T0.1 open" },
    { code: 40, description: "Air outlet sensor T0.1 short circuit" },
    { code: 41, description: "Air outlet sensor T0.2 open" },
    { code: 42, description: "Air outlet sensor T0.2 short circuit" },
  ],
  GTPL_135: [
    { code: 1, description: "Compressor circuit breaker fault" },
    { code: 2, description: "Oil pressure low" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 5, description: "Ambient air sensor T2.1 open" },
    { code: 7, description: "Three phase monitor fault" },
    { code: 8, description: "High pressure fault" },
    { code: 9, description: "Ambient temp. lower than set temp." },
    { code: 10, description: "Ambient temp. over 43Â°C" },
    { code: 11, description: "Compressor motor winding temp. high" },
    { code: 14, description: "Low pressure 1 fault" },
    { code: 15, description: "Compressor feedback error" },
    { code: 16, description: "Low pressure 2 fault" },
    { code: 17, description: "Ambient temp. over 40Â°C" },
    { code: 18, description: "Condenser fan 2 TOP fault" },
    { code: 19, description: "Condenser fan 3 TOP fault" },
    { code: 20, description: "Condenser fan 4 TOP fault" },
    { code: 21, description: "Condenser fan 2 circuit breaker fault" },
    { code: 22, description: "Condenser fan 3 circuit breaker fault" },
    { code: 23, description: "Condenser fan 4 circuit breaker fault" },
    { code: 30, description: "Condenser fan 1 circuit breaker fault" },
    { code: 31, description: "Condenser fan 1 TOP fault" },
    { code: 32, description: "Ambient air sensor T2.1 short circuit" },
    { code: 33, description: "Ambient air sensor T2.2 open" },
    { code: 34, description: "Ambient air sensor T2.2 short circuit" },
    { code: 35, description: "Cold air sensor T1.1 open" },
    { code: 36, description: "Cold air sensor T1.1 short circuit" },
    { code: 37, description: "Cold air sensor T1.2 open" },
    { code: 38, description: "Cold air sensor T1.2 short circuit" },
    { code: 39, description: "Air outlet sensor T0.1 open" },
    { code: 40, description: "Air outlet sensor T0.1 short circuit" },
    { code: 41, description: "Air outlet sensor T0.2 open" },
    { code: 42, description: "Air outlet sensor T0.2 short circuit" },
  ],
  GTPL_139: [
    { code: 0, description: "Int0" },
    { code: 1, description: "Compressor circuit breaker fault" },
    { code: 2, description: "Oil pressure low" },
    { code: 3, description: "Blower drive fault" },
    { code: 4, description: "Blower circuit breaker fault" },
    { code: 5, description: "Three phase monitor fault" },
    { code: 7, description: "High pressure fault" },
    { code: 8, description: "Ambient temp. lower than set temp." },
    { code: 9, description: "Ambient temp. over 45Â°C" },
    { code: 10, description: "Compressor module feedback error" },
    { code: 11, description: "Low pressure 1 fault" },
    { code: 14, description: "Compressor feedback error" },
    { code: 15, description: "Low pressure 2 fault" },
    { code: 16, description: "Ambient temp. over 43Â°C" },
    { code: 17, description: "Condenser fan 2 TOP fault" },
    { code: 18, description: "Condenser fan 2 circuit breaker fault" },
    { code: 21, description: "Condenser fan 1 circuit breaker fault" },
    { code: 30, description: "Condenser fan 1 TOP fault" },
    { code: 31, description: "Ambient air sensor T2.1 open" },
    { code: 5, description: "Ambient air sensor T2.1 short circuit" },
    { code: 32, description: "Ambient air sensor T2.2 open" },
    { code: 33, description: "Ambient air sensor T2.2 short circuit" },
    { code: 34, description: "Cold air sensor T1.1 open" },
    { code: 35, description: "Cold air sensor T1.1 short circuit" },
    { code: 36, description: "Cold air sensor T1.2 open" },
    { code: 37, description: "Cold air sensor T1.2 short circuit" },
    { code: 38, description: "Air outlet sensor T0.1 open" },
    { code: 39, description: "Air outlet sensor T0.1 short circuit" },
    { code: 40, description: "Air outlet sensor T0.2 open" },
    { code: 41, description: "Air outlet sensor T0.2 short circuit" },
  ],
};

// Helper functions
export function resolveMachineName(machineName: string): string {
  return MACHINE_NAME_ALIASES[machineName] || machineName;
}

export function getMachineConfig(machineName: string) {
  const resolvedName = resolveMachineName(machineName);
  return MACHINE_CONFIG[resolvedName];
}

export function getActiveFaultColumns(machineName: string): string[] {
  const resolvedName = resolveMachineName(machineName);
  const config = MACHINE_CONFIG[resolvedName];
  return config?.activeFaultColumns || [];
}

/**
 * Column names drift in case between PLC exports (e.g. FAULT_CODE vs Fault_code),
 * so fall back to a case-insensitive lookup before giving up on a column.
 */
export function readColumn(data: any, column: string): any {
  if (!data || !column) return undefined;
  if (column in data) return data[column];
  const target = column.toLowerCase();
  const match = Object.keys(data).find((key) => key.toLowerCase() === target);
  return match ? data[match] : undefined;
}

export function getActiveFaults(machineName: string, data: any): Array<{column: string; value: any; isActive: boolean}> {
  const faultColumns = getActiveFaultColumns(machineName);

  return faultColumns
    .map((column) => {
      const value = readColumn(data, column);
      return { column, value, isActive: isActiveTag(value) };
    })
    .filter((fault) => fault.isActive);
}

export function getFaultCodesForMachine(machineName: string) {
  const resolvedName = resolveMachineName(machineName);
  const config = MACHINE_CONFIG[resolvedName];

  if (!config) return FAULT_CODES["S7-1200"]; // Default fallback

  // Determine fault code type based on machine configuration
  if (
    resolvedName === "GTPL-115-gT-180E-S7-1200" ||
    resolvedName === "GTPL-030-gT-180E-S7-1200" ||
    resolvedName === "GTPL-119-gT-180E-S7-1200" ||
    resolvedName === "GTPL-120-gT-180E-S7-1200" ||
    resolvedName === "GTPL-141-gT-140E-S7-1200" ||
    resolvedName === "GTPL-044-GT-140E-S7-1200"
  ) {
    return FAULT_CODES["GPL-115"];
  } else if (resolvedName === "GTPL-132-300-AP-S7-1200" || resolvedName === "GTPL-142-gT-450AP-S7-1200" || resolvedName === "GTPL-123-gT-450AP" || resolvedName === "GTPL-143-gT-450AP-S7-1200") {
    return FAULT_CODES["GTPL_132"];
  } else if (resolvedName === "GTPL-136-gT-450AP") {
    return FAULT_CODES["GTPL_136"];
  } else if (
    resolvedName === "GTPL-118-gT-60T-S7-200" ||
    resolvedName === "GTPL-149-gT-60T-S7-1200" ||
    resolvedName === "GTPL-173-gT-60T-S7-1200"
  ) {
    return FAULT_CODES["GTPL_118"];
  } else if (resolvedName === "GTPL-137-gT-450T-S7-1200") {
    return FAULT_CODES["GTPL_137"];
  } else if (resolvedName === "GTPL-138-gT-450T-S7-1200") {
    return FAULT_CODES["GTPL_138"];
  } else if (resolvedName === "GTPL-134-gT-450T-S7-1200") {
    return FAULT_CODES["GTPL_134"];
  } else if (resolvedName === "GTPL-135-gT-450T-S7-1200") {
    return FAULT_CODES["GTPL_135"];
  } else if (resolvedName === "GTPL-145-gT-450T-S7-1200") {
    return FAULT_CODES["GTPL_135"];
  } else if (resolvedName === "GTPL-148-gT-450T-S7-1200") {
    return FAULT_CODES["GTPL_135"];
  } else if (resolvedName === "GTPL-139-gT-300AP-S7-1200") {
    return FAULT_CODES["GTPL_139"];
  } else if (resolvedName === "GTPL-144-gT-300AP-S7-1200") {
    // 144 is a 300AP machine â€” reuse 132's fault-code table
    return FAULT_CODES["GTPL_132"];
  } else if (
    resolvedName.includes("GPL-117") ||
    resolvedName.includes("GTPL-117") ||
    resolvedName.includes("GTPL-116")
  ) {
    return FAULT_CODES["GPL-117"];
  } else if (
    resolvedName.includes("GPL-124") ||
    resolvedName.includes("GTPL-124") ||
    resolvedName.includes("GTPL-081") ||
    resolvedName.includes("GTPL-105")
  ) {
    return FAULT_CODES["GTPL-124"];
  } else if (config.type === "S7-200") {
    return FAULT_CODES["S7-200"];
  } else {
    return FAULT_CODES["S7-1200"];
  }
}

export function getTagsForMachine(machineName: string, data: any) {
  const resolvedName = resolveMachineName(machineName);
  const config = MACHINE_CONFIG[resolvedName];

  if (!config) return [];

  // Map the tags to include values from data
  return config.tags
    .map((tag) => ({
      tag,
      value: data?.[tag],
    }))
    .concat([{ tag: "created_at", value: data?.created_at }]);
}

// Values that mean "no fault" even though they are non-empty strings.
const INACTIVE_TAG_VALUES = new Set([
  "false",
  "fa",
  "f",
  "0",
  "no",
  "off",
  "null",
  "undefined",
  "none",
  "nil",
  "-",
  "ok",
  "normal",
  "healthy",
  "no fault",
  "no faults",
  "nofault",
  "no_fault",
  "no alarm",
  "no alarms",
]);

export function isActiveTag(value: any): boolean {
  if (value === undefined || value === null) return false;
  if (typeof value === "boolean") return value;
  if (typeof value === "number") return value !== 0;

  const normalized = value.toString().trim().toLowerCase();
  if (normalized === "") return false;
  if (INACTIVE_TAG_VALUES.has(normalized)) return false;

  // Boolean-ish truthy markers the PLCs send.
  if (normalized === "true" || normalized === "tr" || normalized === "t" || normalized === "1") {
    return true;
  }

  // Some machines report the fault as free text instead of a flag
  // (e.g. "Faults", "Fualts", "High pressure fault"). Any other
  // non-empty text is a live fault, so surface it instead of dropping it.
  return true;
}

/**
 * Text shown in the "Value" column. Boolean-ish flags stay TRUE/FALSE;
 * text fault values are shown verbatim so the operator sees what the PLC sent.
 */
export function formatTagValue(value: any): string {
  if (!isActiveTag(value)) return "FALSE";
  if (typeof value === "string") {
    const normalized = value.trim().toLowerCase();
    if (normalized === "true" || normalized === "tr" || normalized === "t" || normalized === "1") {
      return "TRUE";
    }
    return value.trim();
  }
  return "TRUE";
}

export function getMachineType(machineName: string): string {
  const resolvedName = resolveMachineName(machineName);
  const config = MACHINE_CONFIG[resolvedName];

  if (!config) return "Unknown";

  if (resolvedName.includes("GPL-115") || resolvedName.includes("GTPL-030") || resolvedName.includes("GTPL-044")) {
    return "GPL-115";
  } else if (
    resolvedName.includes("GPL-117") ||
    resolvedName.includes("GTPL-117")
  ) {
    return "GPL-117";
  } else if (resolvedName.includes("GPL-124")) {
    return "GPL-124";
  } else if (resolvedName.includes("GTPL-136")) {
    return "GTPL_136";
  } else if (resolvedName.includes("GTPL-137")) {
    return "GTPL_137";
  } else if (resolvedName.includes("GTPL-138")) {
    return "GTPL_138";
  } else if (resolvedName.includes("GTPL-134")) {
    return "GTPL_134";
  } else if (resolvedName.includes("GTPL-135")) {
    return "GTPL_135";
  } else if (resolvedName.includes("GTPL-145")) {
    return "GTPL_145";
  } else if (resolvedName.includes("GTPL-148")) {
    return "GTPL_148";
  } else if (resolvedName.includes("GTPL-139")) {
    return "GTPL_139";
  } else if (
    resolvedName.includes("GTPL-132") ||
    resolvedName.includes("GTPL-142") ||
    resolvedName.includes("GTPL-123") ||
    resolvedName.includes("GTPL-143")
  ) {
    return "GTPL_132";
  } else {
    return config.type;
  }
}
