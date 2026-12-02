import { useState, useEffect, useRef } from "react";
import { format } from "@/lib/utils";
import { useMachineStatus } from "@/providers/machine-status-provider";
import { api, SessionExpiredError } from "@/lib/apiClient";
import {
  GTPL141_STATE_EVENT,
  getGtpl141State,
  type Gtpl141PanelState,
} from "@/lib/gtpl141Control";

/** Telemetry older than this is shown as stale rather than as a live reading. */
export const TELEMETRY_STALE_AFTER_MS = 60 * 1000;

/** Connection lifecycle — "connecting" must not look like "disconnected". */
export type TelemetryState =
  | "connecting"
  | "live"
  | "reconnecting"
  | "machine-off";

interface AutoData {
  [key: string]: any;
}

// AutoType → Table Name mapping
const autoTypeToTableMap: Record<string, string> = {
  "GTPL-122-gT-1000T-S7-1200": "gtpl_122_s7_1200_01",
  "GTPL-118-gT-60T-S7-200": "GTPL_118_GT_60T_S7_1200",
  "GTPL-149-gT-60T-S7-1200": "GTPL_149_GT_60T_S7_1200",
  "GTPL-173-gT-60T-S7-1200": "GTPL_173_GT_60T_S7_1200",
  "GTPL-108-gT-40E-P-S7-200": "GTPL_108_gT_40E_P_S7_200_Germany",
  "GTPL-109-gT-40E-P-S7-200": "GTPL_109_gT_40E_P_S7_200_Germany",
  "GTPL-110-gT-40E-P-S7-200": "GTPL_110_gT_40E_P_S7_200_Germany",
  "GTPL-111-gT-80E-P-S7-200": "GTPL_111_gT_80E_P_S7_200_Germany",
  "GTPL-112-gT-80E-P-S7-200": "GTPL_112_gT_80E_P_S7_200_Germany",
  "GTPL-113-gT-80E-P-S7-200": "GTPL_113_gT_80E_P_S7_200_Germany",
  "Gtpl-S7-1200-02": "gtpl_122_s7_1200_01",
  "GTPL-115-gT-180E-S7-1200" :  "GTPL_115_GT_180E_S7_1200",
 "GTPL-117-gT-320E-S7-1200" :"GTPL_117_GT_320E_S7_1200",
 "GTPL-116-gT-240E-S7-1200" :"GTPL_116_GT_240E_S7_1200",
 "GTPL-030-gT-180E-S7-1200":"GTPL_114_GT_140E_S7_1200",
 "GTPL-044-GT-140E-S7-1200":"GTPL_044_GT_140E_S7_1200",
 "GTPL-121-gT-1000T-S7-1200":"GTPL_121_GT1000T",
 "GTPL-119-gT-180E-S7-1200":"GTPL_119_GT_180E_S7_1200",
 "GTPL-120-gT-180E-S7-1200":'GTPL_120_GT_180E_S7_1200',
 "GTPL-141-gT-140E-S7-1200":'GTPL_141_GT_140E_S7_1200',
 "GTPL-124-gT-450T-S7-1200":"GTPL_124_GT_450T_S7_1200",
 "GTPL-081-gT-650T-S7-1200": "GTPL_081_GT_650T_S7_1200",
 "GTPL-105-gT-650T-S7-1200": "GTPL_105_GT_650T_S7_1200",
 "GTPL-068-gT-650T-S7-1200": "GTPL_068_GT_650T_S7_1200",
 "GTPL-104-gT-650T-S7-1200": "GTPL_104_GT_650T_S7_1200",
 "GTPL-133-gT-650T-S7-1200": "GTPL_133_GT_650T_S7_1200",
 "GTPL-154-gT-650T-S7-1200": "GTPL_154_GT_650T_S7_1200",
 "GTPL-155-gT-650T-S7-1200": "GTPL_155_GT_650T_S7_1200",
 "GTPL-159-gT-650T-S7-1200": "GTPL_159_GT_650T_S7_1200",
 "GTPL-160-gT-650T-S7-1200": "GTPL_160_GT_650T_S7_1200",
 "GTPL-161-gT-650T-S7-1200": "GTPL_161_GT_650T_S7_1200",
 "GTPL-162-gT-650T-S7-1200": "GTPL_162_GT_650T_S7_1200",
 "GTPL-163-gT-650T-S7-1200": "GTPL_163_GT_650T_S7_1200",
 "GTPL-164-gT-650T-S7-1200": "GTPL_164_GT_650T_S7_1200",
 "GTPL-165-gT-650T-S7-1200": "GTPL_165_GT_650T_S7_1200",
 "GTPL-166-gT-650T-S7-1200": "GTPL_166_GT_650T_S7_1200",
 "GTPL-167-gT-650T-S7-1200": "GTPL_167_GT_650T_S7_1200",
 "GTPL-168-gT-650T-S7-1200": "GTPL_168_GT_650T_S7_1200",
 "GTPL-169-gT-650T-S7-1200": "GTPL_169_GT_650T_S7_1200",
 "GTPL-170-gT-650T-S7-1200": "GTPL_170_GT_650T_S7_1200",
 "GTPL-171-gT-650T-S7-1200": "GTPL_171_GT_650T_S7_1200",
 "GTPL-172-gT-650T-S7-1200": "GTPL_172_GT_650T_S7_1200",
 "GTPL-131-gT-650T-S7-1200": "GTPL_131_GT_650T_S7_1200",
  "GTPL-132-300-AP-S7-1200": "GTPL_132_GT300AP",
  "GTPL-137-gT-450T-S7-1200":"GTPL_137_GT_450T_S7_1200",
 "GTPL-138-gT-450T-S7-1200" :"GTPL_138_GT_450T_S7_1200",
 "GTPL-136-gT-450AP"  :"GTPL_136_GT_450AP_S7_1200",
 "GTPL-134-gT-450T-S7-1200":"GTPL_134_GT_450T_S7_1200",
 "GTPL-135-gT-450T-S7-1200":"GTPL_135_GT_450T_S7_1200",
 "GTPL-145-gT-450T-S7-1200":"GTPL_145_GT_450T_S7_1200",
 "GTPL-148-gT-450T-S7-1200":"GTPL_148_GT_450T_S7_1200",
 "GTPL-061-gT-450T-S7-1200": "GTPL_061_GT_450T_S7_1200",
 "GTPL-139-gT-300AP-S7-1200": "GTPL_139_GT300AP",
 "GTPL-144-gT-300AP-S7-1200": "GTPL_144_GT_300AP_S7_1200",
 "GTPL-142-gT-450AP-S7-1200": "GTPL_142_GT_450AP_S7_1200",
 "GTPL-123-gT-450AP": "GTPL_123_GT_450AP_S7_1200",
 "GTPL-143-gT-450AP-S7-1200": "GTPL_143_GT_450AP_S7_1200",
 "GTPL-156-gT-450T-S7-1200": "GTPL_156_GT_450T_S7_1200",
 "GTPL-157-gT-450T-S7-1200": "GTPL_157_GT_450T_S7_1200"

};

const deviceNameToStatusKey: Record<string, string> = {
  "GTPL-122-gT-1000T-S7-1200": "GTPL_122",
  "GTPL-118-gT-60T-S7-200": "GTPL_118",
  "GTPL-149-gT-60T-S7-1200": "GTPL_149",
  "GTPL-173-gT-60T-S7-1200": "GTPL_173",
  "GTPL-108-gT-40E-P-S7-200": "GTPL_108",
  "GTPL-109-gT-40E-P-S7-200": "GTPL_109",
  "GTPL-110-gT-40E-P-S7-200": "GTPL_110",
  "GTPL-111-gT-80E-P-S7-200": "GTPL_111",
  "GTPL-112-gT-80E-P-S7-200": "GTPL_112",
  "GTPL-113-gT-80E-P-S7-200": "GTPL_113",
  "Gtpl-S7-1200-02": "gtpl_1200_02",
  "GTPL-030-gT-180E-S7-1200": "GTPL_114",
  "GTPL-044-GT-140E-S7-1200": "GTPL_044",
  "GTPL-115-gT-180E-S7-1200": "GTPL_115",
  "GTPL-116-gT-240E-S7-1200": "GTPL_116",
  "GTPL-117-gT-320E-S7-1200": "GTPL_117",
  "GTPL-119-gT-180E-S7-1200": "GTPL_119",
  "GTPL-120-gT-180E-S7-1200": "GTPL_120",
  "GTPL-141-gT-140E-S7-1200": "GTPL_141",
  "GTPL-121-gT-1000T-S7-1200": "GTPL_121",
  'GTPL-124-gT-450T-S7-1200':"GTPL_124",
  "GTPL-081-gT-650T-S7-1200":"GTPL_081",
  "GTPL-105-gT-650T-S7-1200":"GTPL_105",
  "GTPL-068-gT-650T-S7-1200":"GTPL_068",
  "GTPL-104-gT-650T-S7-1200":"GTPL_104",
  "GTPL-133-gT-650T-S7-1200":"GTPL_133",
  "GTPL-154-gT-650T-S7-1200":"GTPL_154",
  "GTPL-155-gT-650T-S7-1200":"GTPL_155",
  "GTPL-159-gT-650T-S7-1200":"GTPL_159",
  "GTPL-160-gT-650T-S7-1200":"GTPL_160",
  "GTPL-161-gT-650T-S7-1200":"GTPL_161",
  "GTPL-162-gT-650T-S7-1200":"GTPL_162",
  "GTPL-163-gT-650T-S7-1200":"GTPL_163",
  "GTPL-164-gT-650T-S7-1200":"GTPL_164",
  "GTPL-165-gT-650T-S7-1200":"GTPL_165",
  "GTPL-166-gT-650T-S7-1200":"GTPL_166",
  "GTPL-167-gT-650T-S7-1200":"GTPL_167",
  "GTPL-168-gT-650T-S7-1200":"GTPL_168",
  "GTPL-169-gT-650T-S7-1200":"GTPL_169",
  "GTPL-170-gT-650T-S7-1200":"GTPL_170",
  "GTPL-171-gT-650T-S7-1200":"GTPL_171",
  "GTPL-172-gT-650T-S7-1200":"GTPL_172",
  "GTPL-131-gT-650T-S7-1200":"GTPL_131",
  "GTPL-132-300-AP-S7-1200":"GTPL_132",
  "GTPL-137-gT-450T-S7-1200":"GTPL_137",
  "GTPL-138-gT-450T-S7-1200":"GTPL_138",
  "GTPL-136-gT-450AP" :'GTPL_136',
  "GTPL-134-gT-450T-S7-1200":"GTPL_134",
  "GTPL-135-gT-450T-S7-1200":"GTPL_135",
  "GTPL-145-gT-450T-S7-1200":"GTPL_145",
  "GTPL-148-gT-450T-S7-1200":"GTPL_148",
  "GTPL-061-gT-450T-S7-1200":"GTPL_061",
  "GTPL-139-gT-300AP-S7-1200":"GTPL_139",
  "GTPL-144-gT-300AP-S7-1200":"GTPL_144",
  "GTPL-142-gT-450AP-S7-1200":"GTPL_142",
  "GTPL-123-gT-450AP":"GTPL_123",
  "GTPL-143-gT-450AP-S7-1200":"GTPL_143",
  "GTPL-156-gT-450T-S7-1200":"GTPL_156",
  "GTPL-157-gT-450T-S7-1200":"GTPL_157"
};

// These 650T machines' table rows must render even when the status feed reports
// them off or omits them (idle/Manual mode, or a per-user monitorAccess grant
// that excludes them), because /api/table still returns their stored row.
const ALWAYS_FETCH_DEVICES = new Set<string>([
  "GTPL-159-gT-650T-S7-1200",
  "GTPL-160-gT-650T-S7-1200",
  "GTPL-161-gT-650T-S7-1200",
  "GTPL-162-gT-650T-S7-1200",
  "GTPL-163-gT-650T-S7-1200",
  "GTPL-164-gT-650T-S7-1200",
  "GTPL-165-gT-650T-S7-1200",
  "GTPL-166-gT-650T-S7-1200",
  "GTPL-167-gT-650T-S7-1200",
  "GTPL-168-gT-650T-S7-1200",
  "GTPL-169-gT-650T-S7-1200",
  "GTPL-170-gT-650T-S7-1200",
  "GTPL-171-gT-650T-S7-1200",
  "GTPL-172-gT-650T-S7-1200",
]);

export const useAutoData = (autoType: string) => {
  const { status } = useMachineStatus();

  const [data, setData] = useState<AutoData[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [telemetryState, setTelemetryState] =
    useState<TelemetryState>("connecting");
  const [lastUpdatedAt, setLastUpdatedAt] = useState<Date | null>(null);
  const [now, setNow] = useState(() => Date.now());
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const machinesRef = useRef(status.machines);
  machinesRef.current = status.machines;

  // Only this machine's own running flag should retrigger a fetch — not every
  // field of every other machine in the status payload.
  const statusKeyForDevice = deviceNameToStatusKey[autoType];
  const isThisMachineRunning =
    status.machines.find((m) => m.machineName === statusKeyForDevice)
      ?.machineStatus ?? false;

  const fetchData = async () => {
    const table = autoTypeToTableMap[autoType];
    const statusKey = deviceNameToStatusKey[autoType];

    // Scoped 650T machines (GTPL-159…172) must fetch their table row even when
    // the status feed reports them off or omits them entirely — the row exists
    // regardless of the streaming flag. Behavior is unchanged for every other
    // device, so 154/155 and all other machines keep machine-off blanking.
    const alwaysFetch = ALWAYS_FETCH_DEVICES.has(autoType);

    // Read the machine list from a ref: the poll interval must not be torn down
    // and rebuilt every time the status provider refreshes (every 18s).
    const deviceStatus = machinesRef.current.find(
      (m) => m.machineName === statusKey
    );

    const isMachineRunning = deviceStatus?.machineStatus ?? false;

    // Machine stopped: stop polling it, but keep the last readings on screen.
    // Blanking them to zeros would be indistinguishable from a real 0 °C (F-16).
    if (!isMachineRunning && !alwaysFetch) {
      setIsConnected(false);
      setTelemetryState("machine-off");
      setError(null);
      setRetryCount(0);
      return;
    }

    if (!table) {
      setError("❌ Unknown table mapping for device: " + autoType);
      console.error("No table mapping found for:", autoType);
      return;
    }

    try {
      const res = await api(
        `/api/table?table=${encodeURIComponent(table)}`,
        { method: "GET", cache: "no-store" }
      );
      const result = await res.json();

      if (result?.data) {
        setData([result.data]);
        setIsConnected(true);
        setTelemetryState("live");
        setLastUpdatedAt(new Date());
        setError(null);
        setRetryCount(0);
      } else {
        throw new Error("Invalid response structure - no data property");
      }
    } catch (err: any) {
      // A 401 has already routed to login — not a telemetry fault.
      if (err instanceof SessionExpiredError) return;
      console.error("❌ Polling error:", err.message || err);
      setIsConnected(false);
      // Last known values stay on screen behind a stale marker.
      setTelemetryState("reconnecting");
      setError(`Failed to fetch data: ${err.message}`);
      setRetryCount((prev) => prev + 1);
    }
  };

  // Keep the newest fetchData in a ref so the interval below closes over a
  // stable function and never has to be recreated.
  const fetchRef = useRef(fetchData);
  fetchRef.current = fetchData;

  useEffect(() => {
    if (!autoType) return;

    fetchRef.current();
    intervalRef.current = setInterval(() => fetchRef.current(), 10000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [autoType, isThisMachineRunning]);

  // GTPL-141: the control API knows when the machine itself is offline even
  // while its table row still answers, so honour that over the table fetch.
  const isG141 = autoType?.toUpperCase().includes("GTPL-141");
  const [controlOffline, setControlOffline] = useState(false);
  useEffect(() => {
    if (!isG141) {
      setControlOffline(false);
      return;
    }
    const apply = (s: Gtpl141PanelState | null) => setControlOffline(s?.machineOnline === false);
    apply(getGtpl141State());
    const on = (e: Event) => apply((e as CustomEvent<Gtpl141PanelState>).detail);
    window.addEventListener(GTPL141_STATE_EVENT, on);
    return () => window.removeEventListener(GTPL141_STATE_EVENT, on);
  }, [isG141]);

  // Drives the "last update" label and the stale threshold.
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 10 * 1000);
    return () => clearInterval(id);
  }, []);

  const formatValue = (value: any, unit: string = "") => {
    if (value === undefined || value === null) return "--";
    const numericValue = parseFloat(value);
    if (isNaN(numericValue)) return `${value}${unit}`;
    if (numericValue === 0) {
      if (unit.includes("°")) {
        return `0.0${unit}`;
      }
      if (unit.includes("bar")) {
        return `${numericValue.toFixed(1)}${unit}`;
      }
      return `0${unit}`;
    }

    if (unit.includes("°")) {
      return `${numericValue.toFixed(1)}${unit}`;
    }

    if (unit.includes("bar")) {
      return `${numericValue.toFixed(1)}${unit}`;
    }

    const decimalPart = numericValue % 1;
    const roundedValue =
      decimalPart >= 0.5 ? Math.ceil(numericValue) : Math.floor(numericValue);

    return `${roundedValue}${unit}`;
  };

  const isStale =
    lastUpdatedAt !== null &&
    now - lastUpdatedAt.getTime() > TELEMETRY_STALE_AFTER_MS;

  return {
    data: data[0] || {},
    isConnected: isConnected && !controlOffline,
    telemetryState: controlOffline ? ("machine-off" as TelemetryState) : telemetryState,
    /** When the values on screen were read; null before the first response. */
    lastUpdatedAt,
    isStale,
    /** True while values are shown but no longer known to be current. */
    isShowingStaleData:
      lastUpdatedAt !== null &&
      (isStale || telemetryState === "reconnecting"),
    error,
    retryCount,
    formatValue,
  };
};
