import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { EnumViews } from '../../../App'

const BackButton = ({ onPress }: { onPress: () => void }) => {
  return (
    <TouchableOpacity style={styles.backButton} onPress={onPress}>
      <Text style={styles.backButtonText}>Back</Text>
    </TouchableOpacity>
  )
}

export default BackButton

const styles = StyleSheet.create({
    backButton: {
        backgroundColor: "#000",
        marginVertical: 5,
        marginHorizontal: 10,
    },
    backButtonText: {
        fontSize: 16,
        fontWeight: "bold",
        color: "#fff",
        padding: 10,
    }
})