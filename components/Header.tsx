import { Colors } from "@/constants/theme";
import { StatusBar } from "expo-status-bar";
import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface Props {
  title: string;
  onMenuPress?: () => void;
  children: React.ReactNode;
}

export default function Header({ title, onMenuPress, children }: Props) {
  return (
    <SafeAreaView style={styles.container} edges={["top"]}>

       <StatusBar style="light" backgroundColor={Colors.light.primary} />
      
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{title}</Text>
      </View>

      {/* CONTENT */}
      <View style={styles.content}>{children}</View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    
  },

  header: {
    height: 60,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.light.primary,
    paddingTop: 0,
    marginTop: 0,

   
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: Colors.light.textInverse,
  },

  content: {
    flex: 1,
  },
});
