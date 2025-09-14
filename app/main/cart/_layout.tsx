import { Stack } from "expo-router";

function CartLayout() {
    return <Stack screenOptions={{headerShown:false}}>
        <Stack.Screen name="index"/>
        <Stack.Screen name="Checkout"/>
    </Stack>
}

export default CartLayout;