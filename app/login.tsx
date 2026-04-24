// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { useRouter } from "expo-router";
// import React, { useRef, useState } from "react";
// import {
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import FormInput from "@/components/formInput";
// import OtpBottomSheet from "@/components/OtpBottomSheet";
// import { Colors } from "@/constants/theme";

// const C = Colors.light;

// export default function Login() {
//   const router = useRouter();

//   const [phone, setPhone] = useState("");
//   const [focused, setFocused] = useState<string | null>(null);

//   const bottomSheetRef = useRef<any>(null);

// const openSheet = () => {
//   if (bottomSheetRef.current) {
//     bottomSheetRef.current.snapToIndex(0);

//     // 🔥 Ensures first-time open works (very important)
//     setTimeout(() => {
//       bottomSheetRef.current?.expand?.();
//     }, 100);
//   } else {
//     console.log("BottomSheet ref not ready");
//   }
// };

//   return (
//     <>
//       <LinearGradient
//         colors={[C.gradientStart, C.gradientEnd]}
//         style={styles.container}
//       >
//         {/* Branding */}
//         <View style={styles.brandBlock}>
//           <Ionicons name="medkit-outline" size={64} color={C.primary} />
//           <Text style={styles.appName}>
//             <Text style={styles.appNameDark}>Health</Text>
//             <Text style={styles.appNameAccent}>Bridge</Text>
//           </Text>
//           <Text style={styles.tagline}>Your health, our priority.</Text>
//         </View>

//         {/* Content */}
//         <View style={styles.content}>

//           <View style={styles.headingBlock}>
//             <Text style={styles.title}>Welcome Back!</Text>
//             <Text style={styles.subtitle}>Log in to your account</Text>
//           </View>

//           {/* Glass Input */}
//           <View >
//             <FormInput
//               placeholder="Mobile Number"
//               keyboardType="phone-pad"
//               value={phone}
//               onChangeText={setPhone}
//               isFocused={focused === "phone"}
//               onFocus={() => setFocused("phone")}
//               onBlur={() => setFocused(null)}
//             />
//           </View>

//           <TouchableOpacity style={styles.primaryBtn} onPress={openSheet}>
//             <Text style={styles.primaryText}>Send OTP</Text>
//           </TouchableOpacity>

//           <TouchableOpacity onPress={() => router.push("/register")}>
//             <Text style={styles.footer}>
//               Don't have an account?{" "}
//               <Text style={styles.footerLink}>Register</Text>
//             </Text>
//           </TouchableOpacity>

//         </View>
//       </LinearGradient>

//       {/* 🔥 Modular Bottom Sheet */}
//       <OtpBottomSheet ref={bottomSheetRef} />
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },

//   brandBlock: {
//     alignItems: "center",
//     paddingTop: 72,
//     paddingBottom: 16,
//   },

//   appName: {
//     fontSize: 36,
//     fontWeight: "800",
//     marginTop: 12,
//   },

//   appNameDark: { color: C.textPrimary },
//   appNameAccent: { color: C.primaryDark },

//   tagline: {
//     fontSize: 13,
//     color: C.textSecondary,
//     marginTop: 4,
//   },

//   content: {
//     flex: 1,
//     paddingHorizontal: 28,
//     paddingTop: 24,
//   },

//   headingBlock: {
//     alignItems: "center",
//     marginBottom: 20,
//   },

//   title: {
//     fontSize: 26,
//     fontWeight: "700",
//     color: C.textInverse,
//   },

//   subtitle: {
//     fontSize: 13,
//     color: "rgba(255,255,255,0.8)",
//   },

//   /* Glass input */
//   glassInput: {
//     backgroundColor: "rgba(255,255,255,0.25)",
//     borderRadius: 14,
//     paddingHorizontal: 6,
//     marginBottom: 16,
//   },

//   primaryBtn: {
//     backgroundColor: C.primary,
//     paddingVertical: 15,
//     borderRadius: 12,
//     alignItems: "center",
//   },

//   primaryText: {
//     color: C.textInverse,
//     fontWeight: "600",
//   },

//   footer: {
//     textAlign: "center",
//     marginTop: 24,
//     color: C.textInverse,
//   },

//   footerLink: {
//     color: C.secondary,
//     fontWeight: "600",
//   },
// });


// import { Ionicons } from "@expo/vector-icons";
// import { LinearGradient } from "expo-linear-gradient";
// import { useRouter } from "expo-router";
// import React, { useRef, useState } from "react";
// import {
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from "react-native";

// import FormInput from "@/components/formInput";
// import OtpBottomSheet from "@/components/OtpBottomSheet";
// import { Colors } from "@/constants/theme";

// const C = Colors.light;

// export default function Login() {
//   const router = useRouter();
//   const [phone, setPhone] = useState("");
//   const [focused, setFocused] = useState<string | null>(null);
//   const bottomSheetRef = useRef<any>(null);

//   const openSheet = () => {
//     bottomSheetRef.current?.snapToIndex(0);
//   };

//   return (
//     <>
//       <LinearGradient
//         colors={[C.gradientStart, C.gradientEnd]}
//         style={styles.container}
//       >
//         {/* ── Branding — floats in gradient ── */}
//         <View style={styles.brandBlock}>
//           <Ionicons name="medkit-outline" size={64} color={C.primary} />
//           <Text style={styles.appName}>
//             <Text style={styles.appNameDark}>Health</Text>
//             <Text style={styles.appNameAccent}>Bridge</Text>
//           </Text>
//           <Text style={styles.tagline}>Your health, our priority.</Text>
//         </View>

//         {/* ── White card anchored to bottom ── */}
//         <View style={styles.card}>

//           <View style={styles.headingBlock}>
//             <Text style={styles.title}>Welcome Back!</Text>
//             <Text style={styles.subtitle}>Log in to your account</Text>
//           </View>

//           <View style={styles.formBox}>
//             <FormInput
//               placeholder="Mobile Number"
//               keyboardType="phone-pad"
//               value={phone}
//               onChangeText={setPhone}
//               isFocused={focused === "phone"}
//               onFocus={() => setFocused("phone")}
//               onBlur={() => setFocused(null)}
//             />

//             <TouchableOpacity style={styles.primaryBtn} onPress={openSheet}>
//               <Text style={styles.primaryText}>Send OTP</Text>
//             </TouchableOpacity>
//           </View>

//           <TouchableOpacity onPress={() => router.push("/get-started")}>
//             <Text style={styles.footer}>
//               Don't have an account?{" "}
//               <Text style={styles.footerLink}>Register</Text>
//             </Text>
//           </TouchableOpacity>

//         </View>
//       </LinearGradient>

//       <OtpBottomSheet ref={bottomSheetRef} />
//     </>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "flex-end",   // card sticks to bottom
//   },

//   /* Gradient zone — branding centered */
//   brandBlock: {
//     position: "absolute",         // floats above card
//     top: 0,
//     left: 0,
//     right: 0,
//     bottom: 0,
//     alignItems: "center",
//     justifyContent: "center",
//     paddingBottom: 320,           // push branding up, away from card
//   },

//   appName: {
//     fontSize: 36,
//     fontWeight: "800",
//     marginTop: 12,
//   },
//   appNameDark:   { color: C.textPrimary },
//   appNameAccent: { color: C.primaryDark },

//   tagline: {
//     fontSize: 13,
//     color: C.textSecondary,
//     marginTop: 4,
//   },

//   /* White card */
//   card: {
//     backgroundColor: "#fff",
//     borderTopLeftRadius: 32,
//     borderTopRightRadius: 32,
//     paddingHorizontal: 28,
//     paddingTop: 32,
//     paddingBottom: 48,
//     shadowColor: "#000",
//     shadowOffset: { width: 0, height: -4 },
//     shadowOpacity: 0.07,
//     shadowRadius: 12,
//     elevation: 10,
//   },

//   headingBlock: {
//     alignItems: "center",
//     marginBottom: 24,
//   },
//   title: {
//     fontSize: 26,
//     fontWeight: "700",
//     color: C.textPrimary,
//   },
//   subtitle: {
//     fontSize: 13,
//     color: C.textSecondary,
//     marginTop: 4,
//   },

//   formBox: {
//     gap: 14,
//   },

//   primaryBtn: {
//     backgroundColor: C.primary,
//     paddingVertical: 15,
//     borderRadius: 12,
//     alignItems: "center",
//   },
//   primaryText: {
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 15,
//   },

//   footer: {
//     textAlign: "center",
//     marginTop: 24,
//     fontSize: 13,
//     color: C.textSecondary,
//   },
//   footerLink: {
//     color: C.secondaryDark,
//     fontWeight: "600",
//   },
// });




import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import Button from "@/components/Button";
import FormInput from "@/components/formInput";
import Loader from "@/components/Loader";
import OtpBottomSheet from "@/components/OtpBottomSheet";
import { Colors } from "@/constants/theme";



const C = Colors.light;

export default function Login() {
  const router = useRouter();
  

  const [phone, setPhone] = useState("");
 
  const [focused, setFocused] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

const bottomSheetRef = useRef<any>(null);

const openSheet = () => {
  if (bottomSheetRef.current) {
    bottomSheetRef.current.snapToIndex(0);

    setTimeout(() => {
      bottomSheetRef.current?.expand?.();
    }, 100);
  }
};

  const handleLogin = async () => {
  try {
    if (!phone) return;

    setLoading(true);

    // simulate API / OTP delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // 👉 open OTP sheet (or directly navigate if needed)
    openSheet();

    // 👉 OR if login success → go Home
    // router.replace("/home");

  } catch (err) {
    console.log(err);
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <LinearGradient
        colors={[
          C.gradientStart, // 🔵 top
          "#ffffff",       // ⚪ middle fade
          C.gradientEnd,   // 🌸 bottom
        ]}
        locations={[0, 0.5, 2]}
        start={{ x: 0.2, y: 0 }}
        end={{ x: 0.8, y: 1 }}
        style={styles.container}
      >
        {/* Soft overlay for premium look */}
        <View style={styles.overlay} />

        {/* Branding */}
        <View style={styles.brandBlock}>
          <Ionicons name="medkit-outline" size={64} color={C.primary} />
          <Text style={styles.appName}>
            <Text style={styles.appNameDark}>Health</Text>
            <Text style={styles.appNameAccent}>Bridge</Text>
          </Text>
          <Text style={styles.tagline}>Your health, our priority.</Text>
        </View>

        {/* Content */}
        <View style={styles.content}>
          <View style={styles.headingBlock}>
            <Text style={styles.title}>Welcome Back!</Text>
            <Text style={styles.subtitle}>Log in to your account</Text>
          </View>

          {/* Input */}
          <FormInput
            placeholder="Mobile Number"
            keyboardType="phone-pad"
            value={phone}
            onChangeText={setPhone}
            isFocused={focused === "phone"}
            onFocus={() => setFocused("phone")}
            onBlur={() => setFocused(null)}
          />

          <Button onPress={handleLogin}>
  Send OTP
</Button>

          {/* Footer */}
          <TouchableOpacity onPress={() => router.push("/register")}>
            <Text style={styles.footer}>
              Don't have an account?{" "}
              <Text style={styles.footerLink}>Register</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Bottom Sheet */}
      <OtpBottomSheet ref={bottomSheetRef} />
      {loading && <Loader />}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(255,255,255,0.15)",
  },

  brandBlock: {
    alignItems: "center",
    paddingTop: 72,
    paddingBottom: 16,
  },

  appName: {
    fontSize: 36,
    fontWeight: "800",
    marginTop: 12,
  },

  appNameDark: {
    color: C.textPrimary,
  },

  appNameAccent: {
    color: C.primaryDark,
  },

  tagline: {
    fontSize: 13,
    color: C.textSecondary,
    marginTop: 4,
  },

  content: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 24,
  },

  headingBlock: {
    alignItems: "center",
    marginBottom: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "700",
    color: C.textPrimary, // changed from white
  },

  subtitle: {
    fontSize: 13,
    color: C.textSecondary,
  },

  primaryBtn: {
    backgroundColor: C.primary,
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  primaryText: {
    color: "#fff",
    fontWeight: "600",
  },

  footer: {
    textAlign: "center",
    marginTop: 24,
    color: C.textPrimary,
  },

  footerLink: {
    color: C.secondary,
    fontWeight: "600",
  },
});