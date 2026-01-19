import { Linking, Platform } from 'react-native';

/**
 * USSD Service for handling USSD code invocation
 * Note: This is a simplified implementation. For production, you'll need to:
 * 1. Create a custom native module using Expo modules API
 * 2. Or use a library like react-native-ussd (requires ejecting from Expo Go)
 */
class USSDService {
  /**
   * Invoke USSD code
   * @param {string} ussdCode - The USSD code to invoke (e.g., "*123#")
   * @param {function} onSuccess - Callback for successful invocation
   * @param {function} onError - Callback for errors
   */
  async invokeUSSD(ussdCode, onSuccess, onError) {
    if (Platform.OS !== 'android') {
      const error = 'USSD is only supported on Android devices';
      console.error(error);
      if (onError) onError(error);
      return;
    }

    try {
      // Encode the USSD code for URL
      const encodedCode = encodeURIComponent(ussdCode);
      const url = `tel:${encodedCode}`;

      // Check if we can open the URL
      const supported = await Linking.canOpenURL(url);

      if (!supported) {
        const error = 'Cannot open USSD dialer';
        console.error(error);
        if (onError) onError(error);
        return;
      }

      // Open the dialer with USSD code
      await Linking.openURL(url);

      if (onSuccess) {
        onSuccess('USSD code invoked successfully');
      }

      // Note: This basic implementation opens the dialer but doesn't capture the response
      // For full USSD functionality with response capture, you need a custom native module
      console.warn(
        'Note: This implementation opens the USSD dialer but does not capture responses. ' +
        'For full functionality, implement a custom native module using Expo modules API.'
      );

    } catch (error) {
      console.error('Error invoking USSD:', error);
      if (onError) onError(error.message || 'Failed to invoke USSD');
    }
  }

  /**
   * Send data to USSD session (requires custom native module)
   * This is a placeholder for the native implementation
   */
  sendUSSDData(data, callback) {
    console.warn(
      'sendUSSDData requires a custom native module. ' +
      'Please implement using Expo modules API or react-native-ussd library.'
    );

    if (callback) {
      callback({
        success: false,
        message: 'Native module not implemented',
      });
    }
  }

  /**
   * Create response map similar to Android implementation
   */
  createResponseMap() {
    return {
      KEY_LOGIN: new Set(['espere', 'waiting', 'loading', 'esperando']),
      KEY_ERROR: new Set(['problema', 'problem', 'error', 'null']),
    };
  }
}

export default new USSDService();
