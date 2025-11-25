import { useGetApi } from "@/src/services/use-api";
import React, { useEffect, useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Library() {
  const [dataset, setDataSet] = useState<any>([]);
  const { data, error } = useGetApi(
    "https://jsonplaceholder.typicode.com/posts",
    { fetch: true }
  );
  
  console.log("🚀 ~ Library ~ data:", data)
  
  useEffect(() => {
    if (data) {
      setDataSet(data);
    }
  }, [data]);
  return (
    <View>
      <Text>Library</Text>
      {dataset.map((item: any) => {
        return <Text key={item.id}>{item.title}</Text>;
      })}
    </View>
  );
}

const styles = StyleSheet.create({});
