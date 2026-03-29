import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useWtTheme } from '../context/ThemeContext';
import { radius, wtLight } from '../theme/watchtowerTheme';

type Props = { onSignIn: () => void };

export function LoginScreen({ onSignIn }: Props) {
  const c = wtLight;
  const [username, setUsername] = useState('vhz2020@gmail.com');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);

  return (
    <KeyboardAvoidingView
      style={[styles.outer, { backgroundColor: c.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.inner}>
        <View style={styles.logoBlock}>
          <View style={[styles.logoIcon, { borderColor: c.border, backgroundColor: `${c.primary}1a` }]}>
            <Ionicons name="shield-checkmark" size={28} color={c.primary} />
          </View>
          <Text style={[styles.title, { color: c.foreground }]}>WatchTower</Text>
          <Text style={[styles.tagline, { color: c.mutedForeground }]}>
            Keeping an eye on the ones you love
          </Text>
        </View>

        <View
          style={[
            styles.card,
            {
              borderColor: c.border,
              backgroundColor: c.card,
              shadowColor: '#000',
              shadowOffset: { width: 3, height: 3 },
              shadowOpacity: 0.2,
              shadowRadius: 0,
            },
          ]}
        >
          <Text style={[styles.h2, { color: c.foreground }]}>Welcome back</Text>
          <Text style={[styles.sub, { color: c.mutedForeground }]}>Sign in to your account</Text>

          <Text style={[styles.label, { color: c.foreground }]}>Email</Text>
          <TextInput
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            keyboardType="email-address"
            style={[styles.input, { borderColor: c.input, backgroundColor: c.background, color: c.foreground }]}
          />

          <Text style={[styles.label, { color: c.foreground, marginTop: 12 }]}>Password</Text>
          <View style={styles.pwWrap}>
            <TextInput
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPw}
              style={[styles.input, { borderColor: c.input, backgroundColor: c.background, color: c.foreground, paddingRight: 44 }]}
            />
            <Pressable onPress={() => setShowPw(!showPw)} style={styles.eye}>
              <Ionicons name={showPw ? 'eye-off-outline' : 'eye-outline'} size={20} color={c.mutedForeground} />
            </Pressable>
          </View>

          <Pressable
            onPress={onSignIn}
            style={({ pressed }) => [
              styles.signIn,
              { backgroundColor: c.primary, opacity: pressed ? 0.9 : 1 },
            ]}
          >
            <Text style={[styles.signInText, { color: c.primaryForeground }]}>Sign In</Text>
          </Pressable>
        </View>

        <Text style={[styles.footer, { color: c.mutedForeground }]}>WatchTower Elder Care</Text>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  outer: { flex: 1, justifyContent: 'center', paddingHorizontal: 16 },
  inner: { width: '100%', maxWidth: 400, alignSelf: 'center' },
  logoBlock: { alignItems: 'center', marginBottom: 32 },
  logoIcon: {
    width: 56,
    height: 56,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  title: { fontSize: 22, fontWeight: '600' },
  tagline: { fontSize: 14, marginTop: 6, textAlign: 'center' },
  card: {
    borderWidth: 3,
    padding: 24,
    borderRadius: radius.sm,
  },
  h2: { fontSize: 16, fontWeight: '600' },
  sub: { fontSize: 14, marginBottom: 20 },
  label: { fontSize: 14, fontWeight: '500', marginBottom: 6 },
  input: {
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 8,
    fontSize: 14,
    borderRadius: 0,
  },
  pwWrap: { position: 'relative' },
  eye: { position: 'absolute', right: 12, top: 13 },
  signIn: {
    marginTop: 20,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 0,
  },
  signInText: { fontSize: 15, fontWeight: '600' },
  footer: { fontSize: 11, textAlign: 'center', marginTop: 24, opacity: 0.7 },
});
