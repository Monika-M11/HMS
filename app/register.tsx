// import { Ionicons } from "@expo/vector-icons";
// import DateTimePicker from "@react-native-community/datetimepicker";
// import { BlurView } from "expo-blur";
// import { LinearGradient } from "expo-linear-gradient";
// import { useRouter } from "expo-router";
// import React, { useState } from "react";
// import {
//     KeyboardAvoidingView,
//     Platform,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TouchableOpacity,
//     View,
// } from "react-native";

// import FormInput from "@/components/formInput";
// import { Colors } from "@/constants/theme";

// const C = Colors.light;

// export default function Register() {
//   const router = useRouter();

//   const [form, setForm] = useState({
//     name: "",
//     phone: "",
//     gender: "",
//     dob: "",
//     age: "",
//     address: "",
//     state: "",
//     pincode: "",
//   });

//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [showPicker, setShowPicker] = useState(false);
//   const [focused, setFocused] = useState<string | null>(null);
//   const [showGender, setShowGender] = useState(false);

//   // 🔥 Age Calculation
//   const calculateAge = (date: Date) => {
//     const today = new Date();
//     let age = today.getFullYear() - date.getFullYear();
//     const m = today.getMonth() - date.getMonth();

//     if (m < 0 || (m === 0 && today.getDate() < date.getDate())) {
//       age--;
//     }

//     return age.toString();
//   };

// const onDateChange = (event: any, date?: Date) => {
//   setShowPicker(false);

//   if (date) {
//     setSelectedDate(date);

//     setForm((prev) => ({
//       ...prev,
//       dob: date.toDateString(),
//       age: calculateAge(date),
//     }));
//   }
// };
//   return (
//     <LinearGradient
//       colors={[C.gradientStart, C.gradientEnd]}
//       style={styles.container}
//     >
//       <KeyboardAvoidingView
//         style={{ flex: 1 }}
//         behavior={Platform.OS === "ios" ? "padding" : undefined}
//       >
//         <ScrollView
//           showsVerticalScrollIndicator={false}
//           contentContainerStyle={{ paddingBottom: 40 }}
//         >
//           {/* Branding */}
//           <View style={styles.brandBlock}>
//             <Ionicons
//               name="person-add-outline"
//               size={40}
//               color={C.primary}
//             />
//             <Text style={styles.appName}>Create Account</Text>
//             <Text style={styles.subtitle}>
//               Fill in your details to continue
//             </Text>
//           </View>

//           <View style={styles.content}>
//             {/* 🔥 GLASS CARD */}
//             <BlurView intensity={60} tint="default" style={styles.formCard}>
              
//               <FormInput
//                 placeholder="Full Name"
//                 value={form.name}
//                 onChangeText={(t) => setForm({ ...form, name: t })}
//                 isFocused={focused === "name"}
//                 onFocus={() => setFocused("name")}
//                 onBlur={() => setFocused(null)}
//               />

//               <FormInput
//                 placeholder="Mobile Number"
//                 keyboardType="phone-pad"
//                 value={form.phone}
//                 onChangeText={(t) => setForm({ ...form, phone: t })}
//                 isFocused={focused === "phone"}
//                 onFocus={() => setFocused("phone")}
//                 onBlur={() => setFocused(null)}
//               />

//               {/* 🔽 Gender */}
//               <FormInput
//                 mode="select"
//                 placeholder="Select Gender"
//                 value={form.gender}
//                 onPress={() => setShowGender(!showGender)}
//               />

//               {showGender && (
//                 <View style={styles.dropdown}>
//                   {["Male", "Female", "Other"].map((item) => (
//                     <TouchableOpacity
//                       key={item}
//                       style={styles.option}
//                       onPress={() => {
//                         setForm({ ...form, gender: item });
//                         setShowGender(false);
//                       }}
//                     >
//                       <Text style={styles.optionText}>{item}</Text>
//                     </TouchableOpacity>
//                   ))}
//                 </View>
//               )}

//               {/* 📅 DOB */}
//               <FormInput
//                 mode="select"
//                 placeholder="Select Date of Birth"
//                 value={form.dob}
//                 onPress={() => setShowPicker(true)}
//               />

//               {showPicker && (
//                 <DateTimePicker
//                   value={selectedDate}
//                   mode="date"
//                   display="default"
//                   onChange={onDateChange}
//                 />
//               )}

//               <FormInput
//   placeholder="Age"
//   value={form.age}
//   editable={false}
// />

// console.log("DOB:", date);
// console.log("AGE:", calculateAge(date));

//               <FormInput
//                 placeholder="Address"
//                 value={form.address}
//                 onChangeText={(t) =>
//                   setForm({ ...form, address: t })
//                 }
//               />

//               <FormInput
//                 placeholder="State"
//                 value={form.state}
//                 onChangeText={(t) =>
//                   setForm({ ...form, state: t })
//                 }
//               />

//               <FormInput
//                 placeholder="Pincode"
//                 keyboardType="number-pad"
//                 value={form.pincode}
//                 onChangeText={(t) =>
//                   setForm({ ...form, pincode: t })
//                 }
//               />

//               <TouchableOpacity
//                 style={styles.primaryBtn}
//                 onPress={() => router.replace("/login")}
//               >
//                 <Text style={styles.primaryText}>Sign Up</Text>
//               </TouchableOpacity>

//             </BlurView>
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>
//     </LinearGradient>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1 },

//   brandBlock: {
//     alignItems: "center",
//     paddingTop: 50,
//     paddingBottom: 10,
//   },

//   appName: {
//     fontSize: 22,
//     fontWeight: "700",
//     color: C.textPrimary,
//     marginTop: 8,
//   },

//   subtitle: {
//     fontSize: 13,
//     color: C.textSecondary,
//     marginTop: 4,
//   },

//   content: {
//     paddingHorizontal: 20,
//   },

//   formCard: {
//     borderRadius: 22,
//     padding: 20,
//     backgroundColor: "rgba(255,255,255,0.12)",
//     borderWidth: 1,
//     borderColor: "rgba(255,255,255,0.2)",
//      overflow: "hidden",
//   },

//   /* 🔽 Dropdown */
//   dropdown: {
//     backgroundColor: "rgba(255,255,255,0.25)",
//     borderRadius: 12,
//     marginTop: -10,
//     marginBottom: 10,
//     overflow: "hidden",
//   },

//   option: {
//     paddingVertical: 12,
//     paddingHorizontal: 14,
//     borderBottomWidth: 0.5,
//     borderColor: "rgba(255,255,255,0.3)",
//   },

//   optionText: {
//     fontSize: 14,
//     color: C.textPrimary,
//   },

//   primaryBtn: {
//     backgroundColor: C.primary,
//     paddingVertical: 16,
//     borderRadius: 14,
//     alignItems: "center",
//     marginTop: 8,
//   },

//   primaryText: {
//     color: "#fff",
//     fontWeight: "600",
//     fontSize: 15,
//   },
// });

import { Ionicons } from "@expo/vector-icons";
import DateTimePicker from "@react-native-community/datetimepicker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

import FormInput from "@/components/formInput";
import { Colors } from "@/constants/theme";

const C = Colors.light;

export default function Register() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    gender: "",
    dob: "",
    address: "",
    state: "",
    pincode: "",
  });

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [showGender, setShowGender] = useState(false);

  const calculateAge = (date: Date) => {
    const today = new Date();
    let age = today.getFullYear() - date.getFullYear();
    const m = today.getMonth() - date.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < date.getDate())) {
      age--;
    }

    return age.toString();
  };

  const onDateChange = (event: any, date?: Date) => {
    setShowPicker(false);

    if (date) {
      setSelectedDate(date);
      setForm((prev) => ({
        ...prev,
        dob: `${date.getDate().toString().padStart(2, "0")}/${
  (date.getMonth() + 1).toString().padStart(2, "0")
}/${date.getFullYear()}`,
      }));
    }
  };

  return (
 <LinearGradient
  colors={[
    C.gradientStart,     // 🔵 strong blue
        // 🔵 extend blue (important)
    "#ffffff",           // ⚪ white
    "#ffffff",           // ⚪ extend white
    `${C.gradientEnd}40` // 🌸 soft pink (slightly visible)
  ]}
  locations={[0, 0.25, 0.45, 0.85, 1]} 
  start={{ x: 0.2, y: 0 }}
  end={{ x: 0.8, y: 1 }}
  style={{ flex: 1 }}
>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 40 : 0}
      >
        <ScrollView
          contentContainerStyle={{ paddingBottom: 60 }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Branding */}
          <View style={styles.brandBlock}>
            <Ionicons name="person-add-outline" size={40} color={C.primary} />
            <Text style={styles.appName}>Create Account</Text>
            <Text style={styles.subtitle}>
              Fill in your details to continue
            </Text>
          </View>

          {/* 🔥 GLASS CONTAINER */}
          <View style={styles.content}>
            

              <FormInput
                placeholder="Full Name"
                value={form.name}
                onChangeText={(t) => setForm({ ...form, name: t })}
                isFocused={focused === "name"}
                onFocus={() => setFocused("name")}
                onBlur={() => setFocused(null)}
              />

              <FormInput
                placeholder="Mobile Number"
                keyboardType="phone-pad"
                value={form.phone}
                onChangeText={(t) => setForm({ ...form, phone: t })}
                isFocused={focused === "phone"}
                onFocus={() => setFocused("phone")}
                onBlur={() => setFocused(null)}
              />

              <FormInput
                mode="select"
                placeholder="Select Gender"
                value={form.gender}
                onPress={() => setShowGender(!showGender)}
              />

              {showGender && (
                <View style={styles.dropdown}>
                  {["Male", "Female", "Other"].map((item) => (
                    <TouchableOpacity
                      key={item}
                      style={styles.option}
                      onPress={() => {
                        setForm({ ...form, gender: item });
                        setShowGender(false);
                      }}
                    >
                      <Text style={styles.optionText}>{item}</Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}

              <FormInput
                mode="select"
                placeholder="Select Date of Birth"
                value={form.dob}
                onPress={() => setShowPicker(true)}
              />

              {showPicker && (
                <DateTimePicker
                  value={selectedDate}
                  mode="date"
                  display="default"
                  onChange={onDateChange}
                />
              )}

              {form.dob !== "" && (
  <Text style={styles.ageText}>
    Your age is {calculateAge(selectedDate)}
  </Text>
)}

          

            <FormInput
  placeholder="Address"
  value={form.address}
  isFocused={focused === "address"}
  onFocus={() => setFocused("address")}
  onBlur={() => setFocused(null)}
  onChangeText={(t) =>
    setForm({ ...form, address: t })
  }
/>

<FormInput
  placeholder="State"
  value={form.state}
  isFocused={focused === "state"}
  onFocus={() => setFocused("state")}
  onBlur={() => setFocused(null)}
  onChangeText={(t) =>
    setForm({ ...form, state: t })
  }
/>

<FormInput
  placeholder="Pincode"
  keyboardType="number-pad"
  value={form.pincode}
  isFocused={focused === "pincode"}
  onFocus={() => setFocused("pincode")}
  onBlur={() => setFocused(null)}
  onChangeText={(t) =>
    setForm({ ...form, pincode: t })
  }
/>

              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => router.replace("/login")}
              >
                <Text style={styles.primaryText}>Sign Up</Text>
              </TouchableOpacity>

          
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  brandBlock: {
    alignItems: "center",
    paddingTop: 70,
    paddingBottom: 10,
  },

  appName: {
    fontSize: 22,
    fontWeight: "700",
    color: C.textPrimary,
    marginTop: 8,
  },

  subtitle: {
    fontSize: 13,
    color: C.textSecondary,
    marginTop: 4,
  },

  content: {
    paddingHorizontal: 20,
  },

  glassCard: {
    borderRadius: 24,
    padding: 20,
    backgroundColor: "rgba(255,255,255,0.25)",

    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",

    overflow: "hidden",

    // shadow
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },

  dropdown: {
    backgroundColor: "#fff",
    borderRadius: 12,
    marginTop: -10,
    marginBottom: 10,
    overflow: "hidden",
  },

  option: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderBottomWidth: 0.5,
    borderColor: "rgba(0,0,0,0.1)",
  },

  optionText: {
    fontSize: 14,
    color: C.textPrimary,
  },

  ageText: {
  fontSize: 13,
  color: C.textSecondary,
  marginTop: -8,
  marginBottom: 10,
  marginLeft: 4,
},

  primaryBtn: {
    backgroundColor: C.primary,
    paddingVertical: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  primaryText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },
});