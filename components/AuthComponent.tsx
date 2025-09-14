import { useAuth } from "@/hooks/useAuth";
import { router } from "expo-router";
import { View } from "react-native";

function AuthComponent() {
    const {user}=useAuth();
    if(user) router.navigate("/main/shoes");
    return (<View></View> );
}

export default AuthComponent;