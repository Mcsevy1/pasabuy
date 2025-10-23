import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { db } from '../../config/firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

export default function HomeScreen() {
  useEffect(() => {
    const testFirestore = async () => {
      try {
        console.log('🟡 Attempting to write to Firestore...');
        await addDoc(collection(db, 'testCollection'), {
          message: 'Pasabuy Firebase connected via Expo Tabs!',
          timestamp: new Date(),
        });
        console.log('✅ Firestore connection successful');
      } catch (error) {
        console.error('❌ Firestore connection failed:', error);
      }
    };
    testFirestore();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Pasabuy App Connected to Firebase 🔥</Text>
    </View>
  );
}
