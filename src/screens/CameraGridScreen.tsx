import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SEED_ROOMS } from '../data/seedRooms';
import type { Camera, StatusSummary } from '../types/watchtower';
import { useWtTheme } from '../context/ThemeContext';
import { radius, wtLight } from '../theme/watchtowerTheme';
import { timeAgo } from '../utils/strings';

type Props = {
  onLogout: () => void;
  onOpenRoom: (cameraId: string) => void;
};

function StatusDot({ level }: { level: StatusSummary['status_level'] | undefined }) {
  const c = wtLight;
  if (!level || level === 'good') {
    return <Ionicons name="checkmark-circle" size={22} color={c.chart2} />;
  }
  if (level === 'warning') {
    return <Ionicons name="warning" size={22} color="#f59e0b" />;
  }
  return <Ionicons name="alert-circle" size={22} color={c.destructive} />;
}

function CameraHealthDot({ camera }: { camera: Camera }) {
  const now = Date.now() / 1000;
  const lastSeen = camera.last_seen || 0;
  const secondsAgo = lastSeen > 0 ? now - lastSeen : null;
  let color = '#9ca3af';
  if (secondsAgo !== null) {
    if (secondsAgo < 120) color = '#2e7d32';
    else if (secondsAgo < 600) color = '#f59e0b';
    else color = '#9ca3af';
  }
  return <View style={[styles.healthDot, { backgroundColor: color }]} />;
}

function cardBorder(status: StatusSummary | null | undefined) {
  const c = wtLight;
  if (!status) return {};
  if (status.status_level === 'critical') return { borderLeftWidth: 4, borderLeftColor: c.destructive, backgroundColor: `${c.destructive}0d` };
  if (status.status_level === 'alert') return { borderLeftWidth: 4, borderLeftColor: c.destructive, backgroundColor: `${c.destructive}08` };
  if (status.status_level === 'warning') return { borderLeftWidth: 4, borderLeftColor: '#f59e0b', backgroundColor: `${c.muted}4d` };
  return {};
}

export function CameraGridScreen({ onLogout, onOpenRoom }: Props) {
  const { toggle, scheme } = useWtTheme();
  const c = wtLight;
  const { width } = useWindowDimensions();
  const rooms = SEED_ROOMS;
  const [adding, setAdding] = useState(false);

  const cols = width >= 1024 ? 3 : width >= 560 ? 2 : 1;
  const gap = 16;
  const horizontalPad = 16;
  const cardWidth = (width - horizontalPad * 2 - gap * (cols - 1)) / cols;

  const hasAlerts = rooms.some(
    (r) => r.status && (r.status.status_level === 'alert' || r.status.status_level === 'critical'),
  );
  const hasWarnings = rooms.some((r) => r.status?.status_level === 'warning');
  const overallMessage = hasAlerts
    ? 'Something needs your attention'
    : hasWarnings
      ? 'There are a few things to note'
      : rooms.length === 0
        ? 'Welcome to WatchTower'
        : 'Everyone is doing well';

  const themeIcon = scheme === 'dark' ? 'sunny-outline' : 'moon-outline';

  return (
    <View style={[styles.screen, { backgroundColor: c.background }]}>
      <View style={[styles.header, { borderBottomColor: c.border, backgroundColor: `${c.background}f2` }]}>
        <View style={[styles.headerInner, { maxWidth: 1024, alignSelf: 'center', width: '100%' }]}>
          <View style={styles.headerLeft}>
            <View style={[styles.brandIcon, { backgroundColor: `${c.primary}1a` }]}>
              <Ionicons name="home" size={22} color={c.primary} />
            </View>
            <Text style={[styles.brandTitle, { color: c.foreground }]}>WatchTower</Text>
          </View>
          <View style={styles.headerRight}>
            <Pressable
              onPress={() => setAdding(true)}
              style={({ pressed }) => [
                styles.headerBtn,
                { borderColor: c.border, opacity: pressed ? 0.85 : 1 },
              ]}
            >
              <Ionicons name="add" size={18} color={c.foreground} />
              {width >= 640 && <Text style={[styles.headerBtnText, { color: c.foreground }]}>Add Room</Text>}
            </Pressable>
            {/* <Pressable onPress={toggle} style={styles.iconBtn}>
              <Ionicons name={themeIcon} size={20} color={c.foreground} />
            </Pressable> */}
            <Pressable onPress={onLogout} style={styles.iconBtn}>
              <Ionicons name="log-out-outline" size={20} color={c.foreground} />
            </Pressable>
          </View>
        </View>
      </View>

      <ScrollView
        style={styles.main}
        contentContainerStyle={[styles.mainInner, { maxWidth: 1024, alignSelf: 'center', width: '100%' }]}
      >
        <Text style={[styles.overall, { color: c.foreground }]}>{overallMessage}</Text>

        <Modal visible={adding} transparent animationType="fade">
          <Pressable style={styles.modalBackdrop} onPress={() => setAdding(false)}>
            <Pressable style={[styles.modalCard, { backgroundColor: c.card, borderColor: c.border }]} onPress={(e) => e.stopPropagation()}>
              <View style={styles.modalHead}>
                <Text style={[styles.modalTitle, { color: c.foreground }]}>Add a new room</Text>
                <Pressable onPress={() => setAdding(false)}>
                  <Ionicons name="close" size={22} color={c.mutedForeground} />
                </Pressable>
              </View>
              <Text style={[styles.modalLabel, { color: c.mutedForeground }]}>Room name</Text>
              <TextInput
                placeholder="e.g., Mom's Living Room"
                placeholderTextColor={c.mutedForeground}
                style={[styles.modalInput, { borderColor: c.input, color: c.foreground, backgroundColor: c.background }]}
              />
              <Text style={[styles.modalLabel, { color: c.mutedForeground, marginTop: 12 }]}>Location (optional)</Text>
              <TextInput
                placeholder="e.g., Downstairs"
                placeholderTextColor={c.mutedForeground}
                style={[styles.modalInput, { borderColor: c.input, color: c.foreground, backgroundColor: c.background }]}
              />
              <View style={styles.modalActions}>
                <Pressable onPress={() => setAdding(false)}>
                  <Text style={{ color: c.mutedForeground }}>Cancel</Text>
                </Pressable>
                <Pressable
                  style={[styles.createBtn, { backgroundColor: c.primary }]}
                  onPress={() => setAdding(false)}
                >
                  <Text style={{ color: c.primaryForeground, fontWeight: '600' }}>Create Room</Text>
                </Pressable>
              </View>
            </Pressable>
          </Pressable>
        </Modal>

        {rooms.length === 0 ? (
          <View style={[styles.empty, { borderColor: c.border, backgroundColor: c.card }]}>
            <Ionicons name="home-outline" size={48} color={c.mutedForeground} style={{ opacity: 0.35 }} />
            <Text style={[styles.emptyTitle, { color: c.foreground }]}>No rooms set up yet</Text>
            <Text style={[styles.emptySub, { color: c.mutedForeground }]}>
              Add a room to start monitoring. Each room connects to a camera that watches over your loved one.
            </Text>
            <Pressable style={[styles.primaryBtn, { backgroundColor: c.primary }]} onPress={() => setAdding(true)}>
              <Ionicons name="add" size={18} color={c.primaryForeground} />
              <Text style={{ color: c.primaryForeground, fontWeight: '600', marginLeft: 6 }}>Add Your First Room</Text>
            </Pressable>
          </View>
        ) : (
          <View style={[styles.grid, { gap }]}>
            {rooms.map(({ camera, status }) => (
              <Pressable
                key={camera.id}
                onPress={() => onOpenRoom(camera.id)}
                style={({ pressed }) => [
                  styles.roomCard,
                  {
                    width: cardWidth,
                    borderColor: c.border,
                    backgroundColor: c.card,
                    opacity: pressed ? 0.92 : 1,
                  },
                  cardBorder(status),
                ]}
              >
                <View style={styles.roomHead}>
                  <StatusDot level={status?.status_level} />
                  <Text style={[styles.roomName, { color: c.foreground }]} numberOfLines={2}>
                    {camera.name}
                  </Text>
                  <CameraHealthDot camera={camera} />
                </View>
                <Text style={[styles.roomStatus, { color: c.mutedForeground }]} numberOfLines={2}>
                  {status?.status_text || (camera.status === 'online' ? 'Monitoring...' : 'Camera offline')}
                </Text>
                <View style={styles.roomFoot}>
                  <View style={styles.footItem}>
                    <Ionicons name="time-outline" size={12} color={c.mutedForeground} />
                    <Text style={[styles.footText, { color: c.mutedForeground }]}>
                      {camera.last_seen ? `Last: ${timeAgo(camera.last_seen)}` : 'No activity'}
                    </Text>
                  </View>
                  <View style={styles.footItem}>
                    <Ionicons name="notifications-outline" size={12} color={c.mutedForeground} />
                    <Text style={[styles.footText, { color: c.mutedForeground }]}>
                      {(status?.alert_count_today ?? camera.alert_count ?? 0)} alert
                      {(status?.alert_count_today ?? camera.alert_count ?? 0) !== 1 ? 's' : ''} today
                    </Text>
                  </View>
                </View>
                {camera.status !== 'online' && (
                  <View style={[styles.pairRow, { borderTopColor: c.border }]}>
                    <Text style={{ color: c.primary, fontSize: 12, fontWeight: '500' }}>Pair Camera</Text>
                  </View>
                )}
              </Pressable>
            ))}
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  header: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    paddingTop: 4,
    zIndex: 10,
  },
  headerInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    height: 56,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  brandIcon: {
    width: 36,
    height: 36,
    borderRadius: radius.xl,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandTitle: { fontSize: 18, fontWeight: '600' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  headerBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: radius.xl,
    borderWidth: 1,
  },
  headerBtnText: { fontSize: 14, fontWeight: '500' },
  iconBtn: { padding: 8 },
  main: { flex: 1 },
  mainInner: { paddingHorizontal: 16, paddingVertical: 32, paddingBottom: 48 },
  overall: { fontSize: 22, fontWeight: '600', marginBottom: 24 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  roomCard: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: 20,
    marginBottom: 4,
  },
  roomHead: { flexDirection: 'row', alignItems: 'flex-start', gap: 10, marginBottom: 12 },
  roomName: { flex: 1, fontSize: 20, fontWeight: '600' },
  roomStatus: { fontSize: 14, marginBottom: 16, minHeight: 40 },
  roomFoot: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  footItem: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  footText: { fontSize: 11, opacity: 0.85 },
  healthDot: { width: 8, height: 8, borderRadius: 4, marginTop: 6 },
  pairRow: { marginTop: 12, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth },
  empty: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: 48,
    alignItems: 'center',
  },
  emptyTitle: { fontSize: 18, fontWeight: '600', marginTop: 16, marginBottom: 8 },
  emptySub: { fontSize: 14, textAlign: 'center', marginBottom: 20, maxWidth: 400 },
  primaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: radius.xl,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    borderRadius: radius.xl,
    borderWidth: 1,
    padding: 20,
    maxWidth: 420,
    alignSelf: 'center',
    width: '100%',
  },
  modalHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  modalTitle: { fontSize: 16, fontWeight: '600' },
  modalLabel: { fontSize: 13, marginBottom: 6 },
  modalInput: {
    borderWidth: 1,
    borderRadius: radius.xl,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    gap: 16,
    marginTop: 20,
  },
  createBtn: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: radius.xl },
});
