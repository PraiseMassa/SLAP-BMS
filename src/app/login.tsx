import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

export default function LoginScreen() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSignIn = () => {
    if (!email.trim() || !password.trim()) {
      alert("Please enter your email and password.");
      return;
    }

    // Demonstration navigation only.
    router.replace("/(tabs)");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StatusBar barStyle="dark-content" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.brandSection}>
          <View style={styles.logoBox}>
            <Ionicons name="shield-checkmark" size={38} color="#FFFFFF" />
          </View>
          <Text style={styles.brandName}>SLAP-BMS</Text>
          <Text style={styles.brandSubtitle}>BMS SECURITY SYSTEM</Text>
        </View>

        <View style={styles.headingSection}>
          <Text style={styles.title}>Welcome back!</Text>
          <Text style={styles.subtitle}>
            Sign in to access your secure building management dashboard.
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={styles.label}>Email Address</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="mail-outline" size={20} color="#8795A9" />
            <TextInput
              style={styles.input}
              placeholder="Enter your email"
              placeholderTextColor="#A0AABC"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons name="lock-closed-outline" size={20} color="#8795A9" />
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#A0AABC"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
            />
            <Pressable onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={21}
                color="#8795A9"
              />
            </Pressable>
          </View>

          <Pressable style={styles.forgotButton}>
            <Text style={styles.forgotText}>Forgot password?</Text>
          </Pressable>

          <Pressable
            style={({ pressed }) => [
              styles.signInButton,
              pressed && styles.pressed,
            ]}
            onPress={handleSignIn}
          >
            <Text style={styles.signInText}>Sign In</Text>
            <Ionicons name="arrow-forward" size={21} color="#FFFFFF" />
          </Pressable>
        </View>

        <Pressable
          style={styles.createAccountLink}
          onPress={() => router.push("/create-account")}
        >
          <Text style={styles.createAccountText}>
            New to SLAP-BMS?{" "}
            <Text style={styles.createAccountHighlight}>Create Account</Text>
          </Text>
        </Pressable>

        <View style={styles.securityNote}>
          <Ionicons name="shield-checkmark-outline" size={21} color="#1D4E89" />
          <View style={styles.securityTextContainer}>
            <Text style={styles.securityTitle}>Secure Access</Text>
            <Text style={styles.securityDescription}>
              This is a research demonstration. Login credentials are not
              checked against a real account.
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>SLAP-BMS · Research Demonstration</Text>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F4F7FC",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 26,
    paddingTop: 25,
    paddingBottom: 25,
    justifyContent: "center",
  },
  brandSection: {
    alignItems: "center",
    marginBottom: 38,
  },
  logoBox: {
    width: 68,
    height: 68,
    borderRadius: 20,
    backgroundColor: "#1D4E89",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  brandName: {
    color: "#193B68",
    fontSize: 26,
    fontWeight: "900",
    letterSpacing: 2,
  },
  brandSubtitle: {
    color: "#7889A3",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 3,
    marginTop: 6,
  },
  headingSection: {
    marginBottom: 28,
  },
  title: {
    fontSize: 29,
    fontWeight: "800",
    color: "#172F53",
    marginBottom: 10,
  },
  subtitle: {
    color: "#7889A3",
    fontSize: 14,
    lineHeight: 22,
  },
  form: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 21,
    borderWidth: 1,
    borderColor: "#E4EAF3",
  },
  label: {
    color: "#263D5D",
    fontSize: 13,
    fontWeight: "700",
    marginBottom: 10,
  },
  inputContainer: {
    height: 55,
    borderWidth: 1,
    borderColor: "#E0E7F0",
    borderRadius: 11,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 22,
    backgroundColor: "#FBFCFE",
    gap: 10,
  },
  input: {
    flex: 1,
    color: "#193B68",
    fontSize: 14,
  },
  forgotButton: {
    alignSelf: "flex-end",
    marginTop: -10,
    marginBottom: 24,
  },
  forgotText: {
    color: "#1D5A9E",
    fontSize: 12,
    fontWeight: "700",
  },
  signInButton: {
    height: 55,
    borderRadius: 11,
    backgroundColor: "#193F70",
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },
  signInText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "700",
  },
  pressed: {
    opacity: 0.8,
  },
  createAccountLink: {
    alignItems: "center",
    marginTop: 22,
  },
  createAccountText: {
    fontSize: 13,
    color: "#7889A3",
  },
  createAccountHighlight: {
    color: "#193B68",
    fontWeight: "800",
  },
  securityNote: {
    flexDirection: "row",
    backgroundColor: "#E9F1FC",
    padding: 16,
    borderRadius: 13,
    marginTop: 24,
    gap: 12,
    alignItems: "flex-start",
  },
  securityTextContainer: {
    flex: 1,
  },
  securityTitle: {
    color: "#1D4E89",
    fontSize: 13,
    fontWeight: "800",
    marginBottom: 5,
  },
  securityDescription: {
    color: "#667C98",
    fontSize: 11,
    lineHeight: 17,
  },
  footer: {
    textAlign: "center",
    color: "#9AA8BA",
    fontSize: 11,
    marginTop: 30,
  },
});
