import { useCallback } from 'react';
import {
  StyleSheet,
  View,
  Dimensions,
  ImageBackground,
  Platform,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  SafeAreaView,
} from 'react-native';
import { router } from 'expo-router';
import { BlurView } from 'expo-blur';
import Animated, {
  FadeIn,
  FadeInDown,
  FadeInUp,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';

import { ThemedText } from '@/components/ThemedText';
import ThemedView from '@/components/ThemedView';
import { COLORS } from '@/constants/theme';
import { TYPOGRAPHY, SPACING } from '@/utils/theme';

const { width, height } = Dimensions.get('window');

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function WelcomeScreen() {
  const handleSignIn = useCallback(async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await router.push('/auth/login');
    } catch (error) {
      console.error('Error during sign in:', error);
    }
  }, []);

  const handleSignUp = useCallback(async () => {
    try {
      await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
      await router.push('/auth/register');
    } catch (error) {
      console.error('Error during sign up:', error);
    }
  }, []);

  return (
    <ThemedView style={styles.container}>
      <StatusBar style="light" />
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          bounces={false}
          overScrollMode="never"
        >
          <ImageBackground
            source={require('@/assets/images/welcome-bg.png')}
            style={styles.background}
            resizeMode="cover"
          >
            <LinearGradient
              colors={['transparent', COLORS.dark.background]}
              style={styles.gradient}
            />
            
            <SafeAreaView style={styles.safeArea}>
              <Animated.View 
                entering={FadeIn}
                style={styles.content}
              >
                <Animated.View 
                  entering={FadeInDown.delay(500).springify()}
                  style={styles.header}
                >
                  <ThemedText style={styles.title}>
                    Voyagez en Toute{'\n'}Sérénité
                  </ThemedText>
                  <ThemedText style={styles.subtitle}>
                    Réservez vos billets de bus en quelques clics et profitez d'un voyage confortable et sûr
                  </ThemedText>
                </Animated.View>

                <Animated.View 
                  entering={FadeInUp.delay(1000).springify()}
                  style={styles.buttons}
                >
                  <BlurView intensity={80} style={styles.buttonContainer}>
                    <AnimatedPressable
                      style={styles.button}
                      onPress={handleSignIn}
                    >
                      <ThemedText style={styles.buttonText}>Se Connecter</ThemedText>
                    </AnimatedPressable>
                  </BlurView>

                  <BlurView intensity={30} style={styles.buttonContainer}>
                    <AnimatedPressable
                      style={[styles.button, styles.secondaryButton]}
                      onPress={handleSignUp}
                    >
                      <ThemedText style={[styles.buttonText, styles.secondaryButtonText]}>
                        Créer un Compte
                      </ThemedText>
                    </AnimatedPressable>
                  </BlurView>
                </Animated.View>
              </Animated.View>
            </SafeAreaView>
          </ImageBackground>
        </ScrollView>
      </KeyboardAvoidingView>
    </ThemedView>
  );
}

export default WelcomeScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flexGrow: 1,
    minHeight: height,
  },
  background: {
    flex: 1,
    width: '100%',
    height: undefined,
    aspectRatio: 1,
    minHeight: height,
  },
  safeArea: {
    flex: 1,
  },
  gradient: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '70%',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: SPACING.xl,
    paddingBottom: Platform.OS === 'ios' ? SPACING.xxl : SPACING.xl,
  },
  header: {
    marginTop: Platform.OS === 'ios' ? height * 0.1 : height * 0.05,
  },
  title: {
    ...TYPOGRAPHY.h2,
    fontSize: width > 380 ? 36 : 32,
    color: COLORS.dark.text,
    marginBottom: SPACING.lg,
  },
  subtitle: {
    ...TYPOGRAPHY.body1,
    color: COLORS.dark.text,
    opacity: 0.8,
  },
  buttons: {
    gap: SPACING.md,
  },
  buttonContainer: {
    borderRadius: SPACING.lg,
    overflow: 'hidden',
  },
  button: {
    paddingVertical: SPACING.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    ...TYPOGRAPHY.h3,
    color: COLORS.dark.text,
  },
  secondaryButton: {
    backgroundColor: 'transparent',
  },
  secondaryButtonText: {
    color: COLORS.dark.text,
    opacity: 0.9,
  },
});
