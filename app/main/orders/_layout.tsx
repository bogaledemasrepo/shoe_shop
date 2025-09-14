import { Stack } from "expo-router";
import { ReactNode } from "react";

function OrderLayout({children}:{children:ReactNode}) {
    return <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="[orderId]"/>
    </Stack>
}

export default OrderLayout;