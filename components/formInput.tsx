import React from "react";
import {
    StyleSheet,
    Text,
    TextInput,
    TextInputProps,
    TouchableOpacity,
} from "react-native";

type Props = TextInputProps & {
  isFocused?: boolean;
  mode?: "input" | "select";
  value?: string;
  onPress?: () => void;
};

export default function FormInput({
  isFocused,
  mode = "input",
  value,
  onPress,
  placeholder,
  onChangeText,
  editable = true,
  ...props
}: Props) {
  return (
    <TouchableOpacity
      activeOpacity={mode === "select" ? 0.7 : 1}
      onPress={mode === "select" ? onPress : undefined}
      style={[
        styles.inputContainer,
        isFocused && styles.focused,
      ]}
    >
      {mode === "input" ? (
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}                 // ✅ IMPORTANT
          onChangeText={onChangeText}   // ✅ IMPORTANT
          editable={editable}
          {...props}
        />
      ) : (
        <Text
          style={[
            styles.text,
            !value && styles.placeholder,
          ]}
        >
          {value || placeholder}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  inputContainer: {
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 52,
    justifyContent: "center",
    paddingHorizontal: 14,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: "rgba(105, 103, 103, 0.3)",
  },

  input: {
    fontSize: 14,
    color: "#111827",
  },

  text: {
    fontSize: 14,
    color: "#111827",
  },

  placeholder: {
    color: "#9CA3AF",
  },

  focused: {
    borderColor: "#0E7FAB",
    backgroundColor: "rgba(255,255,255,0.4)",
  },
});

