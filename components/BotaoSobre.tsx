import { useRouter } from "expo-router";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function BotaoSobre() {
  const router = useRouter();

  return (
    <TouchableOpacity onPress={() => router.push("/sobre")}>
      <Text style={styles.icon}>ℹ</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  icon: {
    fontSize: 32,
  },
});