import { View, Text, Pressable,} from 'react-native'
import React from "react"
import { styles } from './estilos-globales'

interface Props 
{
    texto: string,
    posicion?: "izquierda" | "derecha",
    presionar?: () => void,
}

export default function Boton({texto, presionar, posicion = "derecha" }: Props) 
{
    return (
        <Pressable style={({pressed}) => [styles.botonFlotante,
        posicion === "derecha" ? styles.botonDerecha : styles.botonIzquierda, 
        pressed ? {opacity: 0.5} : {opacity: 1}]}
        onPress={presionar}
        ><Text>{texto}</Text>
        </Pressable>
    );
}
