import React from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { useSelector } from 'react-redux'

export default function Home() {
  const User = useSelector(state => state)
  console.log("🚀 ~ Home ~ User:", User)
  return (
    <View>
      <Text className="text-blue-500 text-4xl">Home</Text>
    </View>
  )
}

const styles = StyleSheet.create({})