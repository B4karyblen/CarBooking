import { useState, useCallback } from 'react';
import {
  StyleSheet,
  View,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Pressable,
} from 'react-native';
import { router } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeIn,
  FadeInDown,
} from 'react-native-reanimated';
import { Ionicons } from '@expo/vector-icons';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';
import { useDispatch, useSelector } from 'react-redux';

import { ThemedText } from '@/components/ThemedText';
import  ThemedView  from '@/components/ThemedView';
import { COLORS } from '@/constants/theme';
import { TYPOGRAPHY, SPACING } from '@/utils/theme';
import { RootState } from '@/store/store';
import { registerStart, registerSuccess, registerFailure } from '@/store/authSlice';
import { mockRegister } from '@/services/mockAuthService';
import routes from '@/app/routes';

function RegisterScreen() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state: RootState) => state.auth);
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = useCallback(async () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      dispatch(registerFailure('Veuillez remplir tous les champs'));
      return;
    }

    if (password !== confirmPassword) {
      dispatch(registerFailure('Les mots de passe ne correspondent pas'));
      return;
    }

    try {
      dispatch(registerStart());
      
      const result = await mockRegister({
        email,
        password,
        name,
        phone,
      });
      
      dispatch(registerSuccess(result));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace('/(app)');
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Échec de l\'inscription';
      dispatch(registerFailure(errorMessage));
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    }
  }, [name, email, phone, password, confirmPassword, dispatch]);

  const handleSignIn = useCallback(() => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push('/auth/login');
  }, []);

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View 
            entering={FadeInDown.delay(300).springify()}
            style={styles.header}
          >
            <ThemedText style={styles.title}>Inscription</ThemedText>
            <ThemedText style={styles.subtitle}>
              Créez votre compte pour commencer à voyager
            </ThemedText>
          </Animated.View>

          <Animated.View 
            entering={FadeInDown.delay(500).springify()}
            style={styles.form}
          >
            {error && (
              <BlurView intensity={30} style={styles.errorContainer}>
                <ThemedText style={styles.errorText}>{error}</ThemedText>
              </BlurView>
            )}

            <BlurView intensity={30} style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Nom complet"
                placeholderTextColor={COLORS.textSecondary}
                value={name}
                onChangeText={setName}
                autoCapitalize="words"
                autoComplete="name"
                textContentType="name"
                returnKeyType="next"
              />
              <Ionicons name="person-outline" size={20} color={COLORS.textSecondary} />
            </BlurView>

            <BlurView intensity={30} style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Email"
                placeholderTextColor={COLORS.textSecondary}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                textContentType="emailAddress"
                returnKeyType="next"
              />
              <Ionicons name="mail-outline" size={20} color={COLORS.textSecondary} />
            </BlurView>

            <BlurView intensity={30} style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Téléphone"
                placeholderTextColor={COLORS.textSecondary}
                value={phone}
                onChangeText={setPhone}
                keyboardType="phone-pad"
                autoComplete="tel"
                textContentType="telephoneNumber"
                returnKeyType="next"
              />
              <Ionicons name="call-outline" size={20} color={COLORS.textSecondary} />
            </BlurView>

            <BlurView intensity={30} style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Mot de passe"
                placeholderTextColor={COLORS.textSecondary}
                value={password}
                onChangeText={setPassword}
                secureTextEntry={!showPassword}
                textContentType="newPassword"
                returnKeyType="next"
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-outline" : "eye-off-outline"} 
                  size={20} 
                  color={COLORS.textSecondary} 
                />
              </Pressable>
            </BlurView>

            <BlurView intensity={30} style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                placeholder="Confirmer le mot de passe"
                placeholderTextColor={COLORS.textSecondary}
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
                textContentType="newPassword"
                returnKeyType="done"
                onSubmitEditing={handleRegister}
              />
              <Pressable onPress={() => setShowPassword(!showPassword)}>
                <Ionicons 
                  name={showPassword ? "eye-outline" : "eye-off-outline"} 
                  size={20} 
                  color={COLORS.textSecondary} 
                />
              </Pressable>
            </BlurView>

            <Pressable
              style={[styles.button, loading && styles.buttonDisabled]}
              onPress={handleRegister}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color={COLORS.background} />
              ) : (
                <>
                  <ThemedText style={styles.buttonText}>S'inscrire</ThemedText>
                  <Ionicons name="arrow-forward" size={20} color={COLORS.background} />
                </>
              )}
            </Pressable>
          </Animated.View>

          <Animated.View
            entering={FadeIn.delay(800)}
            style={styles.footer}
          >
            <ThemedText style={styles.footerText}>
              Déjà un compte ?{' '}
              <ThemedText style={styles.footerLink} onPress={handleSignIn}>
                Se connecter
              </ThemedText>
            </ThemedText>
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.dark.background,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: SPACING.xl,
    paddingTop: Platform.OS === 'ios' ? 120 : 80,
    paddingBottom: SPACING.xxl,
  },
  header: {
    marginBottom: SPACING.xl,
  },
  title: {
    ...TYPOGRAPHY.h1,
    color: COLORS.background,
    marginBottom: SPACING.sm,
  },
  subtitle: {
    ...TYPOGRAPHY.body1,
    color: COLORS.textSecondary,
  },
  form: {
    gap: SPACING.md,
  },
  errorContainer: {
    backgroundColor: COLORS.error + '20',
    padding: SPACING.md,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.error + '40',
  },
  errorText: {
    color: COLORS.error,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.background + '10',
    borderRadius: 10,
    paddingHorizontal: SPACING.md,
    height: 56,
  },
  input: {
    flex: 1,
    height: '100%',
    color: COLORS.background,
    ...TYPOGRAPHY.body1,
    marginRight: SPACING.sm,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.primary,
    height: 56,
    borderRadius: 10,
    marginTop: SPACING.sm,
    gap: SPACING.sm,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.background,
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
  },
  footerText: {
    color: COLORS.textSecondary,
    ...TYPOGRAPHY.body2,
  },
  footerLink: {
    color: COLORS.primary,
    ...TYPOGRAPHY.body2,
  },
});

export default RegisterScreen;
