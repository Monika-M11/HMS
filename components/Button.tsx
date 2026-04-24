
import { Colors } from "@/constants/theme";
import React from "react";
import { ActivityIndicator, Pressable, StyleSheet, Text } from "react-native";

interface PrimaryButtonProps {
  onPress: () => void;
  children: string | React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  style?: object;
  variant?: "primary" | "secondary";
}

export default function PrimaryButton({
  onPress,
  children,
  loading = false,
  disabled = false,
  style,
  variant = "primary",
}: PrimaryButtonProps) {

    const C = Colors.light;


const buttonStyle = [
  styles.button,
  {
    backgroundColor:
      variant === "secondary"
        ? C.primary + "66"
        : C.primary,
  },
  disabled && styles.disabled,
  style,
];

  return (
    <Pressable
      style={buttonStyle}
      onPress={onPress}
      disabled={loading || disabled}
    >
      {loading ? (
        <ActivityIndicator color="#fff" size="small" />
      ) : (
        <Text style={styles.text}>{children}</Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  disabled: {
    opacity: 0.6,
  },
  text: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});