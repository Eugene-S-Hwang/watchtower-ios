import type { RoomStatus } from '../types/watchtower';

const now = Date.now() / 1000;

export const SEED_ROOMS: RoomStatus[] = [
  {
    camera: {
      id: 'cam-1',
      name: "Mom's Living Room",
      description: '',
      location: 'Downstairs',
      status: 'online',
      last_seen: now - 45,
      webrtc_url: '',
      created_at: now - 86400 * 30,
      alert_count: 0,
    },
    status: {
      status_text: 'Resting comfortably. No unusual activity.',
      status_level: 'good',
      last_activity: 'Reading by the window',
      last_alert: null,
      alert_count_today: 0,
    },
  },
  {
    camera: {
      id: 'cam-2',
      name: 'Bedroom',
      description: '',
      location: 'Upstairs',
      status: 'online',
      last_seen: now - 400,
      created_at: now - 86400 * 20,
      alert_count: 2,
    },
    status: {
      status_text: 'Movement detected near the bathroom. Worth a quick check.',
      status_level: 'warning',
      last_activity: 'Walking toward bathroom',
      last_alert: null,
      alert_count_today: 2,
    },
  },
  {
    camera: {
      id: 'cam-3',
      name: 'Kitchen',
      description: '',
      location: '',
      status: 'offline',
      last_seen: 0,
      created_at: now - 86400 * 5,
      alert_count: 0,
    },
    status: null,
  },
];
