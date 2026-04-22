// import { LinearGradient } from "expo-linear-gradient";
// import React, { useState } from "react";
// import { StyleSheet, Text, View } from "react-native";

// import { Colors } from "@/constants/theme";
// import Footer from "../components/Footer";
// import Header from "../components/Header";

// export default function Home() {
//   const [activeTab, setActiveTab] = useState("home");

//   const handleMenuPress = () => {
//     console.log("Menu pressed");
//   };

//   return (
//     <Header title="Home" onMenuPress={handleMenuPress}>
//       {/* Gradient Body */}
//       <LinearGradient
//         colors={[Colors.light.gradientStart, Colors.light.gradientEnd]}
//         style={styles.body}
//       >
//         <View style={styles.content}>
//           <Text style={styles.bodyText}>
//             Home Screen Content
//           </Text>
//         </View>
//       </LinearGradient>

//       {/* Footer */}
//       <Footer activeTab={activeTab} onTabChange={setActiveTab} />
//     </Header>
//   );
// }

// const styles = StyleSheet.create({
//   body: {
//     flex: 1,
//   },

//   content: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },

//   bodyText: {
//     fontSize: 16,
//     color: Colors.light.textInverse,
//   },
// });


import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";
import Footer from "../components/Footer";
import Header from "../components/Header";

const C = Colors.light;

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");

  const handleMenuPress = () => {
    console.log("Menu pressed");
  };

  return (
    <LinearGradient
      colors={[
        C.gradientStart,
        C.gradientStart,
        "#ffffff",
        "#ffffff",
        `${C.gradientEnd}40`,
      ]}
      locations={[0, 0.25, 0.45, 0.85, 1]}
      start={{ x: 0.2, y: 0 }}
      end={{ x: 0.8, y: 1 }}
      style={{ flex: 1 }}
    >
      <Header title="Home" onMenuPress={handleMenuPress} />

      {/* Body */}
      <View style={styles.body}>
        <Text style={styles.bodyText}>
          Home Screen Content
        </Text>
      </View>

      <Footer activeTab={activeTab} onTabChange={setActiveTab} />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  body: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  bodyText: {
    fontSize: 16,
    color: Colors.light.textPrimary,
  },
});
