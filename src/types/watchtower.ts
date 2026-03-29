/** Aligned with watchtower-web/lib/types.ts (subset for UI wireframe). */

export interface Camera {
  id: string;
  name: string;
  description: string;
  location: string;
  status: 'online' | 'offline';
  last_seen: number;
  webrtc_url?: string;
  created_at: number;
  alert_count?: number;
}

export interface StatusSummary {
  status_text: string;
  status_level: 'good' | 'warning' | 'alert' | 'critical';
  last_activity: string | null;
  last_alert: null;
  alert_count_today: number;
}

export interface RoomStatus {
  camera: Camera;
  status: StatusSummary | null;
}
