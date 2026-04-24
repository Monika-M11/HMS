// // // import { LinearGradient } from "expo-linear-gradient";
// // // import React, { useState } from "react";
// // // import { StyleSheet, Text, View } from "react-native";

// // // import { Colors } from "@/constants/theme";
// // // import Footer from "../components/Footer";
// // // import Header from "../components/Header";

// // // export default function Home() {
// // //   const [activeTab, setActiveTab] = useState("home");

// // //   const handleMenuPress = () => {
// // //     console.log("Menu pressed");
// // //   };

// // //   return (
// // //     <Header title="Home" onMenuPress={handleMenuPress}>
// // //       {/* Gradient Body */}
// // //       <LinearGradient
// // //         colors={[Colors.light.gradientStart, Colors.light.gradientEnd]}
// // //         style={styles.body}
// // //       >
// // //         <View style={styles.content}>
// // //           <Text style={styles.bodyText}>
// // //             Home Screen Content
// // //           </Text>
// // //         </View>
// // //       </LinearGradient>

// // //       {/* Footer */}
// // //       <Footer activeTab={activeTab} onTabChange={setActiveTab} />
// // //     </Header>
// // //   );
// // // }

// // // const styles = StyleSheet.create({
// // //   body: {
// // //     flex: 1,
// // //   },

// // //   content: {
// // //     flex: 1,
// // //     justifyContent: "center",
// // //     alignItems: "center",
// // //   },

// // //   bodyText: {
// // //     fontSize: 16,
// // //     color: Colors.light.textInverse,
// // //   },
// // // });


// // import { LinearGradient } from "expo-linear-gradient";
// // import React, { useState } from "react";
// // import { StyleSheet, Text, View } from "react-native";

// // import { Colors } from "@/constants/theme";
// // import Footer from "../components/Footer";
// // import Header from "../components/Header";

// // const C = Colors.light;

// // export default function Home() {
// //   const [activeTab, setActiveTab] = useState("home");

// //   return (
// //    <LinearGradient
// //     colors={[
// //       C.gradientStart,     // 🔵 strong blue
// //           // 🔵 extend blue (important)
// //       "#ffffff",           // ⚪ white
// //       "#ffffff",           // ⚪ extend white
// //       `${C.gradientEnd}40` // 🌸 soft pink (slightly visible)
// //     ]}
// //     locations={[0, 0.25, 0.45, 0.85, 1]} 
// //     start={{ x: 0.2, y: 0 }}
// //     end={{ x: 0.8, y: 1 }}
// //     style={{ flex: 1 }}
// //   >
// //       <Header title="Home">
// //         {/* CONTENT */}
// //         <View style={styles.content}>
// //           <Text style={styles.bodyText}>
// //             Home Screen Content
// //           </Text>
// //         </View>

// //         {/* FOOTER */}
// //         <Footer
// //           activeTab={activeTab}
// //           onTabChange={setActiveTab}
// //         />
// //       </Header>
// //     </LinearGradient>
// //   );
// // }

// // const styles = StyleSheet.create({
// //   content: {
// //     flex: 1,
// //     justifyContent: "center",
// //     alignItems: "center",
// //   },
// //   container: {
// //     flex: 1,
// //   },

// //   bodyText: {
// //     fontSize: 16,
// //     color: Colors.light.textPrimary,
// //   },
// // });


// import * as Location from "expo-location";
// import React, { useEffect, useState } from "react";
// import { StyleSheet, Text, View } from "react-native";

// import Toast from "@/components/Toaster";
// import { Colors } from "@/constants/theme";
// import Footer from "../components/Footer";
// import Header from "../components/Header";
// import Loader from "../components/Loader";

// const C = Colors.light;

// // ✅ global cache (fetch only once)
// let cachedLocation: any = null;

// export default function Home() {
//   const [activeTab, setActiveTab] = useState("home");
//   const [loading, setLoading] = useState(false);

//   const [toast, setToast] = useState<{
//     visible: boolean;
//     title: string;
//     message: string;
//     type: "success" | "error" | "info";
//   }>({
//     visible: false,
//     title: "",
//     message: "",
//     type: "info",
//   });

//   useEffect(() => {
//     handleFetchLocation();
//   }, []);

//   const showToast = (title: string, message: string, type: any) => {
//     setToast({ visible: true, title, message, type });

//     setTimeout(() => {
//       setToast((prev) => ({ ...prev, visible: false }));
//     }, 2500);
//   };

//   const handleFetchLocation = async () => {
//     try {
//       // ✅ already fetched → skip
//       if (cachedLocation) {
//         console.log("Using Cached Location:", cachedLocation);
//         return;
//       }

//       setLoading(true);

//       const { status } =
//         await Location.requestForegroundPermissionsAsync();

//       if (status !== "granted") {
//         showToast(
//           "Permission Denied",
//           "Location permission is required",
//           "error"
//         );
//         return;
//       }

//       const pos = await Location.getCurrentPositionAsync({
//         accuracy: Location.Accuracy.High,
//       });

//       const [geo] = await Location.reverseGeocodeAsync({
//         latitude: pos.coords.latitude,
//         longitude: pos.coords.longitude,
//       });

//       const finalLocation = {
//         latitude: pos.coords.latitude,
//         longitude: pos.coords.longitude,
//         accuracy: pos.coords.accuracy,
//         address: geo
//           ? `${geo.street ?? ""} ${geo.city ?? ""}, ${
//               geo.region ?? ""
//             }`.trim()
//           : "Address not found",
//       };

//       // ✅ store once
//       cachedLocation = finalLocation;

//       console.log("Fetched Location:", finalLocation);

//       showToast("Location Fetched", finalLocation.address, "success");
//     } catch (error) {
//       console.log("Location Error:", error);
//       showToast("Error", "Failed to fetch location", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <Header title="Home">
//         <View style={styles.content}>
//           <Text style={styles.bodyText}>Home Screen Content</Text>
//         </View>

//         <Footer
//           activeTab={activeTab}
//           onTabChange={setActiveTab}
//         />
//       </Header>

//       {/* ✅ Loader */}
//       {loading && <Loader />}

//       {/* ✅ Toast */}
//       {toast.visible && (
//         <View style={styles.toastWrapper}>
//           <Toast
//             title={toast.title}
//             message={toast.message}
//             type={toast.type}
//           />
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: "#fff",
//   },
//   content: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   bodyText: {
//     fontSize: 16,
//     color: C.textPrimary,
//   },
//   toastWrapper: {
//     position: "absolute",
//     bottom: 50,
//     left: 0,
//     right: 0,
// });

import * as Location from "expo-location";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

import Toast from "@/components/Toaster";
import { Colors } from "@/constants/theme";
import Footer from "../components/Footer";
import Header from "../components/Header";
import Loader from "../components/Loader";

const C = Colors.light;

// ✅ global cache (fetch only once)
let cachedLocation: any = null;

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [loading, setLoading] = useState(false);

  const [toast, setToast] = useState<{
    visible: boolean;
    title: string;
    message: string;
    type: "success" | "error" | "info";
  }>({
    visible: false,
    title: "",
    message: "",
    type: "info",
  });

  useEffect(() => {
    handleFetchLocation();
  }, []);

  const showToast = (title: string, message: string, type: any) => {
    setToast({ visible: true, title, message, type });

    setTimeout(() => {
      setToast((prev) => ({ ...prev, visible: false }));
    }, 2500);
  };

  const handleFetchLocation = async () => {
    try {
      // ✅ already fetched → skip
      if (cachedLocation) {
        console.log("Using Cached Location:", cachedLocation);
        return;
      }

      setLoading(true);

      const { status } =
        await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        showToast(
          "Permission Denied",
          "Location permission is required",
          "error"
        );
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const [geo] = await Location.reverseGeocodeAsync({
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
      });

      const finalLocation = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        address: geo
          ? `${geo.street ?? ""} ${geo.city ?? ""}, ${
              geo.region ?? ""
            }`.trim()
          : "Address not found",
      };

      // ✅ store once
      cachedLocation = finalLocation;

      console.log("Fetched Location:", finalLocation);

      showToast("Location Fetched", finalLocation.address, "success");
    } catch (error) {
      console.log("Location Error:", error);
      showToast("Error", "Failed to fetch location", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Header title="Home">
        <View style={styles.content}>
          <Text style={styles.bodyText}>Home Screen Content</Text>
        </View>

        <Footer
          activeTab={activeTab}
          onTabChange={setActiveTab}
        />
      </Header>

      {/* ✅ Loader */}
      {loading && <Loader />}

      {/* ✅ Toast */}
      {toast.visible && (
        <View style={styles.toastWrapper}>
          <Toast
            title={toast.title}
            message={toast.message}
            type={toast.type}
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  bodyText: {
    fontSize: 16,
    color: C.textPrimary,
  },
  toastWrapper: {
    position: "absolute",
    bottom: 50,
    left: 0,
    right: 0,
  },
});