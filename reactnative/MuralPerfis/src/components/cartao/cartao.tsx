import { View } from "react-native"
import {style} from "./style";

export default function Cartao ({children}: any) {
    return <View style={style.card}>{children} </View>
    
};