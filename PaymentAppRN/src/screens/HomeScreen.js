import { LinearGradient } from 'expo-linear-gradient';
import { useEffect, useState } from 'react';
import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    ScrollView,
    StatusBar,
    StyleSheet,
    Text,
    View,
} from 'react-native';
import SubmitButton from '../components/SubmitButton';
import USSDInput from '../components/USSDInput';
import ApiService from '../services/ApiService';
import USSDService from '../services/USSDService';
import PermissionManager from '../utils/PermissionManager';

/**
 * Home Screen - Main payment screen
 * Converted from MainActivity.java
 */
const HomeScreen = () => {
  const [ussdCode, setUssdCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [permissionsGranted, setPermissionsGranted] = useState(false);

  useEffect(() => {
    checkPermissions();
  }, []);

  /**
   * Check if permissions are already granted
   */
  const checkPermissions = async () => {
    const granted = await PermissionManager.checkAllPermissions();
    setPermissionsGranted(granted);
  };

  /**
   * Request all required permissions
   */
  const requestPermissions = async () => {
    const { callPermission, readPhoneStatePermission } =
      await PermissionManager.requestAllPermissions();

    if (callPermission && readPhoneStatePermission) {
      setPermissionsGranted(true);
      Alert.alert('Success', 'All permissions granted!');
      return true;
    } else {
      Alert.alert(
        'Permissions Required',
        'Please grant all permissions to use USSD payment functionality.',
        [{ text: 'OK' }]
      );
      return false;
    }
  };

  /**
   * Validate USSD code
   */
  const validateUSSDCode = (code) => {
    if (!code || code.trim().length === 0) {
      return 'Please enter a USSD code';
    }

    // Basic USSD format validation (should start with * and end with #)
    if (!code.startsWith('*') || !code.endsWith('#')) {
      return 'USSD code should start with * and end with #';
    }

    return null;
  };

  /**
   * Handle submit button press
   */
  const handleSubmit = async () => {
    // Clear previous errors
    setError('');

    // Validate input
    const validationError = validateUSSDCode(ussdCode);
    if (validationError) {
      setError(validationError);
      return;
    }

    // Check and request permissions if needed
    if (!permissionsGranted) {
      const granted = await requestPermissions();
      if (!granted) return;
    }

    setLoading(true);

    try {
      // Log payment to backend (optional)
      try {
        await ApiService.processPayment(ussdCode);
        console.log('Payment logged to backend');
      } catch (apiError) {
        console.warn('Backend logging failed:', apiError.message);
        // Continue with USSD even if backend fails
      }

      // Invoke USSD code
      USSDService.invokeUSSD(
        ussdCode,
        (message) => {
          console.log('USSD Success:', message);
          Alert.alert('Success', 'USSD code invoked successfully!');
          setLoading(false);
          setUssdCode(''); // Clear input
        },
        (errorMessage) => {
          console.error('USSD Error:', errorMessage);
          Alert.alert('Error', errorMessage);
          setLoading(false);
        }
      );

      // Note: The loading state will be cleared by the callbacks above
      // But we'll add a timeout as a safety measure
      setTimeout(() => {
        setLoading(false);
      }, 3000);

    } catch (err) {
      console.error('Error:', err);
      Alert.alert('Error', err.message || 'An unexpected error occurred');
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" />
      <LinearGradient
        colors={['#667eea', '#764ba2', '#f093fb']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.container}>
              {/* Header */}
              <View style={styles.header}>
                <Text style={styles.title}>Payment App</Text>
                <Text style={styles.subtitle}>
                  Enter USSD code to make a payment
                </Text>
              </View>

              {/* Input Section */}
              <View style={styles.inputSection}>
                <USSDInput
                  value={ussdCode}
                  onChangeText={(text) => {
                    setUssdCode(text);
                    setError(''); // Clear error on input change
                  }}
                  placeholder="Enter USSD Code (e.g., *123#)"
                  error={error}
                />

                <SubmitButton
                  onPress={handleSubmit}
                  loading={loading}
                  disabled={loading}
                  title="SUBMIT"
                />
              </View>

              {/* Info Section */}
              <View style={styles.infoSection}>
                <Text style={styles.infoText}>
                  {permissionsGranted
                    ? '✓ Permissions granted'
                    : '⚠ Permissions required'}
                </Text>
                {!permissionsGranted && (
                  <Text style={styles.infoSubtext}>
                    Tap submit to grant permissions
                  </Text>
                )}
              </View>

              {/* Note */}
              <View style={styles.noteSection}>
                <Text style={styles.noteText}>
                  Note: USSD functionality is only available on Android devices.
                  Make sure you have an active SIM card.
                </Text>
              </View>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  gradient: {
    flex: 1,
  },
  keyboardView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  inputSection: {
    marginBottom: 40,
  },
  infoSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  infoText: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 4,
  },
  infoSubtext: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  noteSection: {
    marginTop: 'auto',
    padding: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  },
  noteText: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
    lineHeight: 18,
  },
});

export default HomeScreen;
