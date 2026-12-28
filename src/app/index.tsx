import { Text, View, StyleSheet, Pressable } from "react-native";
import { Link } from "expo-router";

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/profile" asChild>
      <Pressable>
        <text>Profile</text>
      </Pressable>
      </Link>
      <Link href="/students" asChild>
      <Pressable>
        <Text>Student</Text>
      </Pressable>
      </Link>
      <Link href="/tasks" asChild>
      <Pressable>
        <Text>Tasks</Text>
      </Pressable>
      </Link>
      <Link href="/idcard" asChild>
      <Pressable style={styles.link}>
      <Text style={styles.linkText}>10. บัตรนักศึกษา</Text>
      </Pressable>
      </Link>
      <Link href="/checkin" asChild>
      <Pressable style={styles.link}>
      <Text style={styles.linkText}>11. เช็กชื่อ</Text>
      </Pressable>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
