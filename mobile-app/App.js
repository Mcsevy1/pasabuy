import React, { useEffect } from 'react';
import { Text, View } from 'react-native';
import { db } from './config/firebaseConfig';
import { collection, addDoc } from 'firebase/firestore';

export default function App() {
  useEffect(() => {
    const testFirestore = async () => {
      try {
        await addDoc(collection(db, 'testCollection'), {
          message: 'Pasabuy Firebase connected!',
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
