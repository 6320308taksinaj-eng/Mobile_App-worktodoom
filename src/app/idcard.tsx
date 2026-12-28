import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { students } from '@/data'

const IdCard = () => {
    const student = students[0];

    return(
        <View style={styles.container}>
            <View style={styles.card}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{student.name.charAt(0)}</Text>
                </View>
                <View style={styles.info}>
                    <Text style={styles.name}>{student.name}</Text>
                    <Text style={styles.detail}>อายุ{student.age}ปี</Text>
                    <Text style={styles.detail}>{student.major}</Text>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 16, backgroundColor: "#f8fafc" },
  card: {
    // TODO 1 : ให้วงกลมกับข้อความเรียงกันแนวนอน และอยู่กึ่งกลางในแนวตั้ง
    gap: 14,
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 14,
    elevation: 2,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#2563eb",
    // TODO 2 : ให้ตัวอักษรย่ออยู่กึ่งกลางวงกลม ทั้งแนวตั้งและแนวนอน
  },
  avatarText: { color: "#fff", fontSize: 28, fontWeight: "bold" },
  info: { flex: 1 },
  name: { fontSize: 18, fontWeight: "bold" },
  detail: { color: "#64748b" },
})