import { Stack } from "expo-router";
import { ReactNode } from "react";

function ShoeLayout({children}:{children:ReactNode}) {
    return <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="[shoesId]"/>
    </Stack>
}

export default ShoeLayout;