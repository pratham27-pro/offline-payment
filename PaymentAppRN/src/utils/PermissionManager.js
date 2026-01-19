import { PermissionsAndroid, Platform } from 'react-native';

/**
 * Permission Manager for handling phone-related permissions
 */
class PermissionManager {
  /**
   * Request CALL_PHONE permission
   * @returns {Promise<boolean>} true if granted, false otherwise
   */
  async requestCallPermission() {
    if (Platform.OS !== 'android') {
      console.log('Call permission only needed on Android');
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CALL_PHONE,
        {
          title: 'Phone Call Permission',
          message: 'This app needs access to make phone calls for USSD payments',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Call permission granted');
        return true;
      } else {
        console.log('Call permission denied');
        return false;
      }
    } catch (err) {
      console.warn('Error requesting call permission:', err);
      return false;
    }
  }

  /**
   * Request READ_PHONE_STATE permission
   * @returns {Promise<boolean>} true if granted, false otherwise
   */
  async requestReadPhoneStatePermission() {
    if (Platform.OS !== 'android') {
      console.log('Read phone state permission only needed on Android');
      return true;
    }

    try {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE,
        {
          title: 'Read Phone State Permission',
          message: 'This app needs access to read phone state for USSD payments',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        }
      );

      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log('Read phone state permission granted');
        return true;
      } else {
        console.log('Read phone state permission denied');
        return false;
      }
    } catch (err) {
      console.warn('Error requesting read phone state permission:', err);
      return false;
    }
  }

  /**
   * Request all required permissions
   * @returns {Promise<{callPermission: boolean, readPhoneStatePermission: boolean}>}
   */
  async requestAllPermissions() {
    const callPermission = await this.requestCallPermission();
    const readPhoneStatePermission = await this.requestReadPhoneStatePermission();

    return {
      callPermission,
      readPhoneStatePermission,
    };
  }

  /**
   * Check if all permissions are granted
   * @returns {Promise<boolean>}
   */
  async checkAllPermissions() {
    if (Platform.OS !== 'android') {
      return true;
    }

    try {
      const callPermission = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.CALL_PHONE
      );
      const readPhoneStatePermission = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.READ_PHONE_STATE
      );

      return callPermission && readPhoneStatePermission;
    } catch (err) {
      console.warn('Error checking permissions:', err);
      return false;
    }
  }
}

export default new PermissionManager();
