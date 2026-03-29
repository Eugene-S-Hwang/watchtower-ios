import React, { useState } from 'react';
import {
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
import { useWtTheme } from '../context/ThemeContext';
import { radius, wtLight } from '../theme/watchtowerTheme';
import { extractPersonName } from '../utils/strings';

type Tab = 'activity' | 'concerns' | 'medications' | 'alerts';

type Props = {
  cameraId: string;
  onBack: () => void;
};

const SUGGESTED = [
  'What did she do today?',
  'When did she last eat?',
  'Did anyone visit?',
  'Is she sleeping well?',
  'Any concerns today?',
];

export function CameraDetailScreen({ cameraId, onBack }: Props) {
  const { toggle, scheme } = useWtTheme();
  const c = wtLight
  const { width } = useWindowDimensions();
  const rowLayout = width >= 1024;
  const [activeTab, setActiveTab] = useState<Tab>('activity');
  const [chatDraft, setChatDraft] = useState('');

  const room = SEED_ROOMS.find((r) => r.camera.id === cameraId);
  const camera = room?.camera;
  const status = room?.status ?? null;
  const roomName = camera?.name ?? 'Room';
  const personName = extractPersonName(roomName);
  const signalingUrl = camera?.webrtc_url;
  const themeIcon = scheme === 'dark' ? 'sunny-outline' : 'moon-outline';

  const tabs: { id: Tab; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
    { id: 'activity', label: 'Today', icon: 'pulse-outline' },
    { id: 'concerns', label: 'Concerns', icon: 'shield-outline' },
    { id: 'medications', label: 'Meds', icon: 'medkit-outline' },
    { id: 'alerts', label: 'Alerts', icon: 'notifications-outline' },
  ];

  const alertCount = 0;

  if (!camera) {
    return (
      <View style={[styles.centered, { backgroundColor: c.background }]}>
        <Text style={{ color: c.foreground }}>Room not found</Text>
        <Pressable onPress={onBack} style={{ marginTop: 12 }}>
          <Text style={{ color: c.primary }}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.screen, { backgroundColor: c.background }]}>
      <View style={[styles.header, { borderBottomColor: c.border, backgroundColor: `${c.background}f2` }]}>
        <View style={[styles.headerInner, { maxWidth: 1152, width: '100%', alignSelf: 'center' }]}>
          <View style={styles.headerLeft}>
            <Pressable onPress={onBack} style={styles.backBtn}>
              <Ionicons name="arrow-back" size={22} color={c.foreground} />
            </Pressable>
            <Text style={[styles.headerTitle, { color: c.foreground }]} numberOfLines={1}>
              {roomName}
            </Text>
          </View>
          <View style={styles.headerRight}>
            {signalingUrl ? (
              <View style={styles.livePill}>
                <View style={[styles.liveDot, { backgroundColor: c.chart2 }]} />
                <Text style={[styles.liveText, { color: c.chart2 }]}>Live</Text>
              </View>
            ) : (
              <View style={styles.livePill}>
                <View style={[styles.liveDot, { backgroundColor: c.mutedForeground, opacity: 0.5 }]} />
                <Text style={[styles.liveText, { color: c.mutedForeground }]}>Camera offline</Text>
              </View>
            )}
            {/* <Pressable onPress={toggle} style={styles.iconBtn}>
              <Ionicons name={themeIcon} size={20} color={c.foreground} />
            </Pressable> */}
          </View>
        </View>
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        <View style={{ maxWidth: 1152, width: '100%', alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 24 }}>
          {/* Camera + chat row (web: grid-cols-1 lg:grid-cols-[1fr_340px]) */}
          <View style={rowLayout ? styles.splitRow : styles.splitCol}>
            <View style={[styles.feedWrap, rowLayout && { flex: 1, marginRight: 12 }]}>
              <View style={[styles.feedCard, { borderColor: c.border, backgroundColor: c.card }]}>
                <View style={[styles.videoBox, { backgroundColor: c.muted }]}>
                  <Ionicons name="videocam-outline" size={40} color={c.mutedForeground} style={{ opacity: 0.35 }} />
                  <Text style={[styles.videoHint, { color: c.mutedForeground }]}>No camera connected</Text>
                  <View style={styles.connectRow}>
                    <TextInput
                      editable={false}
                      placeholder="http://192.168.x.x:8080/offer"
                      placeholderTextColor={c.mutedForeground}
                      style={[styles.urlInput, { borderColor: c.input, backgroundColor: c.background, color: c.foreground }]}
                    />
                    <Pressable style={[styles.connectBtn, { backgroundColor: c.primary, opacity: 0.5 }]}>
                      <Text style={{ color: c.primaryForeground, fontSize: 13, fontWeight: '600' }}>Connect</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ width: rowLayout ? 340 : '100%', minHeight: rowLayout ? 320 : 280 }}>
              <View style={[styles.chatCard, { borderColor: c.border, backgroundColor: c.card, flex: 1 }]}>
                <View style={[styles.chatHead, { borderBottomColor: c.border }]}>
                  <Ionicons name="chatbubble-ellipses-outline" size={18} color={c.primary} />
                  <Text style={[styles.chatHeadText, { color: c.foreground }]}>Ask about {personName}</Text>
                </View>
                <View style={styles.chatBody}>
                  <Ionicons name="chatbubble-outline" size={36} color={c.mutedForeground} style={{ opacity: 0.3, alignSelf: 'center', marginBottom: 12 }} />
                  <Text style={[styles.chatHint, { color: c.mutedForeground, textAlign: 'center' }]}>
                    Ask anything about {personName}&apos;s day
                  </Text>
                  {SUGGESTED.map((q) => (
                    <Pressable
                      key={q}
                      style={[styles.suggestion, { borderColor: c.border, backgroundColor: c.background }]}
                    >
                      <Text style={{ color: c.foreground, fontSize: 13 }}>{q}</Text>
                    </Pressable>
                  ))}
                </View>
                <View style={[styles.chatInputRow, { borderTopColor: c.border }]}>
                  <TextInput
                    value={chatDraft}
                    onChangeText={setChatDraft}
                    placeholder="Ask a question..."
                    placeholderTextColor={c.mutedForeground}
                    style={[styles.chatInput, { color: c.foreground, backgroundColor: c.background, borderColor: c.input }]}
                  />
                  <Pressable style={[styles.sendBtn, { backgroundColor: c.primary, opacity: 0.45 }]}>
                    <Ionicons name="send" size={18} color={c.primaryForeground} />
                  </Pressable>
                </View>
              </View>
            </View>
          </View>

          {/* Status banner */}
          <View style={{ marginTop: 24 }}>
            <View style={[styles.banner, { borderColor: c.border, backgroundColor: c.card }]}>
              {!status ? (
                <View>
                  <View style={[styles.skel, { backgroundColor: c.muted }]} />
                  <View style={[styles.skel, { backgroundColor: c.muted, width: '60%', marginTop: 8 }]} />
                </View>
              ) : (
                <View style={styles.bannerInner}>
                  <Ionicons
                    name={
                      status.status_level === 'good'
                        ? 'checkmark-circle'
                        : status.status_level === 'warning'
                          ? 'warning'
                          : 'alert-circle'
                    }
                    size={26}
                    color={
                      status.status_level === 'good'
                        ? c.chart2
                        : status.status_level === 'warning'
                          ? '#f59e0b'
                          : c.destructive
                    }
                  />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.bannerTitle, { color: c.foreground }]}>
                      {status.status_text || `${roomName} is doing fine`}
                    </Text>
                    <Text style={[styles.bannerSub, { color: c.mutedForeground }]}>
                      {status.last_activity
                        ? `Last activity: ${status.last_activity}`
                        : 'No recent activity recorded'}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          </View>

          {/* Tabs */}
          <View style={[styles.tabBar, { borderBottomColor: c.border }]}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View style={styles.tabRow}>
                {tabs.map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <Pressable
                      key={tab.id}
                      onPress={() => setActiveTab(tab.id)}
                      style={[
                        styles.tab,
                        { borderBottomColor: active ? c.primary : 'transparent' },
                      ]}
                    >
                      <Ionicons name={tab.icon} size={16} color={active ? c.primary : c.mutedForeground} />
                      <Text style={[styles.tabLabel, { color: active ? c.primary : c.mutedForeground }]}>
                        {tab.label}
                      </Text>
                      {tab.id === 'alerts' && alertCount > 0 && (
                        <View style={[styles.badge, { backgroundColor: `${c.primary}22` }]}>
                          <Text style={{ color: c.primary, fontSize: 11, fontWeight: '600' }}>{alertCount}</Text>
                        </View>
                      )}
                    </Pressable>
                  );
                })}
              </View>
            </ScrollView>
          </View>

          {/* Tab panels (static wireframe) */}
          <View style={{ marginTop: 24, minHeight: 320 }}>
            {activeTab === 'activity' && (
              <View style={[styles.panel, { borderColor: c.border, backgroundColor: c.card }]}>
                <Text style={[styles.panelTitle, { color: c.foreground }]}>Today</Text>
                <Text style={{ color: c.mutedForeground, fontSize: 14, marginTop: 8 }}>
                  Activity timeline (wireframe). Date navigation and entries would load here.
                </Text>
              </View>
            )}
            {activeTab === 'concerns' && (
              <View style={[styles.panel, { borderColor: c.border, backgroundColor: c.card }]}>
                <Text style={[styles.panelTitle, { color: c.foreground }]}>Concerns</Text>
                <Text style={{ color: c.mutedForeground, fontSize: 14, marginTop: 8 }}>
                  Face enrollment and concern input (wireframe).
                </Text>
              </View>
            )}
            {activeTab === 'medications' && (
              <View style={[styles.panel, { borderColor: c.border, backgroundColor: c.card }]}>
                <Text style={[styles.panelTitle, { color: c.foreground }]}>Medications</Text>
                <Text style={{ color: c.mutedForeground, fontSize: 14, marginTop: 8 }}>
                  Medication manager (wireframe).
                </Text>
              </View>
            )}
            {activeTab === 'alerts' && (
              <View style={[styles.panel, { borderColor: c.border, backgroundColor: c.card, minHeight: 400 }]}>
                <Text style={[styles.panelTitle, { color: c.foreground }]}>Alerts</Text>
                <Text style={{ color: c.mutedForeground, fontSize: 14, marginTop: 8 }}>
                  Alert log (wireframe). Clear all and list would appear here.
                </Text>
              </View>
            )}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  centered: { flex: 1, justifyContent: 'center', alignItems: 'center' },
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
    minHeight: 52,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 },
  backBtn: { padding: 6, borderRadius: radius.xl },
  headerTitle: { fontSize: 18, fontWeight: '600', flex: 1 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  livePill: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  liveDot: { width: 6, height: 6, borderRadius: 3 },
  liveText: { fontSize: 12, fontWeight: '500' },
  iconBtn: { padding: 8 },
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 40 },
  splitRow: { flexDirection: 'row', alignItems: 'stretch', gap: 24 },
  splitCol: { flexDirection: 'column', gap: 24 },
  feedWrap: { minWidth: 0 },
  feedCard: { borderWidth: 1, borderRadius: radius.xl, overflow: 'hidden' },
  videoBox: {
    aspectRatio: 16 / 9,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    gap: 12,
  },
  videoHint: { fontSize: 14 },
  connectRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'center' },
  urlInput: {
    borderWidth: 1,
    borderRadius: radius.xl,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 13,
    minWidth: 200,
    flex: 1,
    maxWidth: 280,
  },
  connectBtn: { paddingHorizontal: 14, paddingVertical: 8, borderRadius: radius.xl },
  chatCard: { borderWidth: 1, borderRadius: radius.xl, overflow: 'hidden' },
  chatHead: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  chatHeadText: { fontSize: 14, fontWeight: '600' },
  chatBody: { padding: 16 },
  chatHint: { fontSize: 14, marginBottom: 12 },
  suggestion: {
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
  },
  chatInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    gap: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  chatInput: {
    flex: 1,
    borderWidth: 1,
    borderRadius: radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 10,
    fontSize: 14,
  },
  sendBtn: {
    width: 40,
    height: 40,
    borderRadius: radius.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  banner: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: 20,
  },
  bannerInner: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
  bannerTitle: { fontSize: 18, fontWeight: '600' },
  bannerSub: { fontSize: 14, marginTop: 4 },
  skel: { height: 18, width: '45%', borderRadius: 4 },
  tabBar: { marginTop: 24, borderBottomWidth: StyleSheet.hairlineWidth },
  tabRow: { flexDirection: 'row', gap: 4 },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderBottomWidth: 2,
  },
  tabLabel: { fontSize: 14, fontWeight: '500' },
  badge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  panel: {
    borderWidth: 1,
    borderRadius: radius.xl,
    padding: 20,
  },
  panelTitle: { fontSize: 16, fontWeight: '600' },
});
