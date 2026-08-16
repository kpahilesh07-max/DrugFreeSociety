// File: src/utils/navigationHelpers.ts
// Small shared helpers used across navigation/screens.

import { Linking, Alert } from 'react-native';

/** Opens the phone dialer with the given number, with basic error handling. */
export async function callNumber(number: string): Promise<void> {
  const url = `tel:${number}`;
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Unable to place call', `Please dial ${number} manually.`);
    }
  } catch (error) {
    Alert.alert('Something went wrong', `Please dial ${number} manually.`);
  }
}

/** Opens an external URL safely, showing an alert if it fails. */
export async function openExternalLink(url: string): Promise<void> {
  try {
    const supported = await Linking.canOpenURL(url);
    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Unable to open link', url);
    }
  } catch (error) {
    Alert.alert('Something went wrong opening that link.');
  }
}
