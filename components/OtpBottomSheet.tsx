// import FormInput from '@/components/formInput';
// import { Colors } from '@/constants/theme';
// import BottomSheet, { BottomSheetBackdrop, BottomSheetScrollView } from '@gorhom/bottom-sheet';
// import React, { useCallback, useMemo, useState } from 'react';
// import {
//   KeyboardAvoidingView,
//   Platform,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';

// const C = Colors.light;

// const OtpBottomSheet = React.forwardRef<any>((_, ref) => {
//   const [otp, setOtp] = useState('');
//   const [focused, setFocused] = useState<string | null>(null);
//   const snapPoints = useMemo(() => ['45%'], []);

//   const renderBackdrop = useCallback(
//     (props: any) => (
//       <BottomSheetBackdrop
//         {...props}
//         disappearsOnIndex={-1}
//         appearsOnIndex={0}
//         opacity={0.5}
//         pressBehavior="close"
//       />
//     ),
//     []
//   );

//   return (
//     <BottomSheet
//       ref={ref}
//       index={-1}
//       snapPoints={snapPoints}
//       enablePanDownToClose
//       enableDynamicSizing={false}
//       backdropComponent={renderBackdrop}
//       backgroundStyle={styles.sheetBg}
//       handleIndicatorStyle={styles.handle}
//       style={styles.shadow}
//     >
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
//       >
//         <BottomSheetScrollView
//           contentContainerStyle={styles.content}
//           keyboardShouldPersistTaps="handled"
//         >
//           <Text style={styles.title}>Enter OTP</Text>
//           <Text style={styles.subtitle}>
//             We've sent a 6-digit code to your number
//           </Text>

//           <View style={{ marginTop: 20 }}>
//             <FormInput
//               placeholder="Enter OTP"
//               keyboardType="number-pad"
//               value={otp}
//               onChangeText={setOtp}
//               isFocused={focused === 'otp'}
//               onFocus={() => setFocused('otp')}
//               onBlur={() => setFocused(null)}
//             />
//           </View>

//           <TouchableOpacity style={styles.primaryBtn}>
//             <Text style={styles.primaryText}>Sign In</Text>
//           </TouchableOpacity>

//           <TouchableOpacity style={styles.resendRow}>
//             <Text style={styles.resendText}>
//               Didn't receive?{' '}
//               <Text style={styles.resendLink}>Resend OTP</Text>
//             </Text>
//           </TouchableOpacity>
//         </BottomSheetScrollView>
//       </KeyboardAvoidingView>
//     </BottomSheet>
//   );
// });

// export default OtpBottomSheet;

// const styles = StyleSheet.create({
//   sheetBg: { backgroundColor: '#fff' },
//   handle: { backgroundColor: '#E5E7EB', width: 40, height: 4 },
//   shadow: {
//     shadowColor: '#000',
//     shadowOffset: { width: 0, height: -3 },
//     shadowOpacity: 0.1,
//     shadowRadius: 8,
//     elevation: 16,
//   },
//   content: {
//     paddingHorizontal: 24,
//     paddingTop: 8,
//     paddingBottom: 40,
//   },
//   title: {
//     fontSize: 20,
//     fontWeight: '700',
//     color: C.textPrimary,
//     textAlign: 'center',
//   },
//   subtitle: {
//     fontSize: 13,
//     color: C.textSecondary,
//     textAlign: 'center',
//     marginTop: 6,
//   },
//   primaryBtn: {
//     backgroundColor: C.primary,
//     paddingVertical: 15,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 16,
//   },
//   primaryText: { color: '#fff', fontWeight: '600', fontSize: 15 },
//   resendRow: { marginTop: 16, alignItems: 'center' },
//   resendText: { fontSize: 13, color: C.textSecondary },
//   resendLink: { color: C.primary, fontWeight: '600' },
// });



import FormInput from '@/components/formInput';
import { Colors } from '@/constants/theme';
import BottomSheet, {
  BottomSheetBackdrop,
  BottomSheetView,
} from '@gorhom/bottom-sheet';

import { useRouter } from "expo-router";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Keyboard,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const C = Colors.light;

const OtpBottomSheet = React.forwardRef<any>((_, ref) => {
  const [otp, setOtp] = useState('');
  const [focused, setFocused] = useState<string | null>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);

  const snapPoints = useMemo(() => ['45%'], []);
  const router = useRouter();

  // ✅ Backdrop
  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
        opacity={0.4}
        pressBehavior="close"
      />
    ),
    []
  );

  
  useEffect(() => {
    const showSub = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardHeight(e.endCoordinates.height);
    });

    const hideSub = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardHeight(0);
    });

    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return (
    <BottomSheet
      ref={ref}
      index={-1}
      snapPoints={snapPoints}
      enablePanDownToClose
      backdropComponent={renderBackdrop}
      backgroundStyle={{ backgroundColor: "#f5ebeb" }}
      handleIndicatorStyle={styles.handle}
      style={styles.shadow}

      keyboardBehavior="interactive"
      keyboardBlurBehavior="restore"
      android_keyboardInputMode="adjustResize"
    >
      {/* 🔥 GLASS UI */}

        
        {/* ✅ CONTENT WITH DYNAMIC PUSH */}
        <BottomSheetView
          style={[
            styles.content,
            { paddingBottom: keyboardHeight + 40 }, // 🔥 KEY FIX
          ]}
        >
          <Text style={styles.title}>Enter OTP</Text>
          <Text style={styles.subtitle}>
            We've sent a 6-digit code to your number
          </Text>

          <View style={{ marginTop: 20 }}>
            <FormInput
              placeholder="Enter OTP"
              keyboardType="number-pad"
              value={otp}
              onChangeText={setOtp}
              isFocused={focused === 'otp'}
              onFocus={() => setFocused('otp')}
              onBlur={() => setFocused(null)}
            />
          </View>

          <TouchableOpacity
  style={styles.primaryBtn}
  onPress={() => router.replace("/HomeScreen")}
>
  <Text style={styles.primaryText}>Sign In</Text>
</TouchableOpacity>

          <TouchableOpacity style={styles.resendRow}>
            <Text style={styles.resendText}>
              Didn't receive?{' '}
              <Text style={styles.resendLink}>Resend OTP</Text>
            </Text>
          </TouchableOpacity>
        </BottomSheetView>

    
    </BottomSheet>
  );
});


const styles = StyleSheet.create({

  handle: {
    backgroundColor: 'rgba(255,255,255,0.6)',
    width: 40,
    height: 4,
  },

  shadow: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 20,
  },

  content: {
    paddingHorizontal: 24,
    paddingTop: 16,
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    color: C.textPrimary,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 13,
    color: C.textSecondary,
    textAlign: 'center',
    marginTop: 6,
  },

  primaryBtn: {
    backgroundColor: C.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },

  primaryText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },

  resendRow: {
    marginTop: 16,
    alignItems: 'center',
  },

  resendText: {
    fontSize: 13,
    color: C.textSecondary,
  },

  resendLink: {
    color: C.primary,
    fontWeight: '600',
  },
});
export default OtpBottomSheet;