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
      <Header title="Home">
        {/* CONTENT */}
        <View style={styles.content}>
          <Text style={styles.bodyText}>
            Home Screen Content
          </Text>
        </View>

        {/* FOOTER */}
        <Footer
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </Header>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  container: {
    flex: 1,
  },

  bodyText: {
    fontSize: 16,
    color: Colors.light.textPrimary,
  },
});
