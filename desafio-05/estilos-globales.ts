import { View, Text, StyleSheet } from 'react-native'
import React from 'react'       

export const styles = StyleSheet.create(
    {
        container:
        {
            flex: 1,
            backgroundColor: 'white',
            alignItems: 'center',
            justifyContent: 'center',
        },
        fuente: 
        {
            fontWeight: 'bold',
            fontSize: 80,
        },
        botonFlotante:
        {
            position: "absolute",
            bottom: 55,
            backgroundColor: 'red',
            padding: 20,
            borderRadius: 15,
            shadowColor: 'black',
            elevation: 10,
        },
        botonDerecha:
        {
            right: 20,
        },
        botonIzquierda:
        {
            left: 20,
        }
    }
);