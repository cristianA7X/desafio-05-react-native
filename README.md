# Contador Interactivo - Desafío 5

Este proyecto consiste en el desarrollo de una aplicación de contador funcional como parte del **"Desafío 5"** de la cursada de Desarrollo Móvil. El objetivo principal es profundizar en el manejo de estados dinámicos con React Hooks y la creación de componentes reutilizables en **React Native** utilizando **Expo**.

## 🚀 Objetivo del Desafío

La consigna se centra en construir una interfaz de contador que permita interactuar con el usuario de forma fluida, integrando:
* **Gestión de Estado**: Uso del hook `useState` para controlar el valor del contador en tiempo real.
* **Componentización**: Creación de un componente personalizado `Boton.tsx` que recibe propiedades (props) para definir su etiqueta y comportamiento.
* **Lógica de Interacción**: Implementación de funciones para incrementar el valor y una función de "Reset" mediante eventos de presión prolongada.
* **Diseño Responsivo**: Uso de `SafeAreaView` para asegurar que los elementos se posicionen correctamente en cualquier dispositivo móvil.

## 🛠️ Tecnologías y Conceptos Clave

* **React Native / Expo**: Framework y herramientas para el desarrollo de la aplicación móvil.
* **TypeScript**: Tipado estricto para asegurar la integridad de las props y el estado.
* **Hooks (`useState`)**: Motor de la lógica para la actualización de la interfaz de usuario.
* **Separación de Intereses**: Organización del código dividiendo la lógica de negocio, los componentes visuales y la capa de estilos.

## 📱 Funcionalidades de la App

La aplicación presenta una interfaz limpia y funcional con las siguientes características:

* **Visualizador de Contador**: Una zona central que muestra el número actual con una tipografía destacada.
* **Botones Flotantes**: 
    * **Botón +5**: Ubicado estratégicamente para facilitar el incremento del contador.
    * **Botón Reset**: Al mantener presionado el botón (onLongPress), el contador vuelve a su estado inicial (0).
* **Feedback Visual**: Implementación de componentes `Pressable` que proporcionan retroalimentación al usuario al interactuar con los botones.
* **StatusBar**: Configuración personalizada de la barra de estado del sistema para integrarse estéticamente con la app.

## 📂 Estructura de Archivos Clave

* `App.tsx`: Archivo raíz que gestiona el estado global del contador y orquestra los componentes.
* `components/Boton.tsx`: Componente atómico reutilizable que encapsula la lógica táctil y el diseño de los botones.
* `estilos-globales.ts`: Centralización de la identidad visual de la aplicación (colores, tamaños de fuente y posicionamiento absoluto).

## 🎓 Contexto Académico

* **Institución**: Centro Regional Universitario de Ituzaingó (CRUI)
* **Asignatura**: Desarrollo de Aplicativos Móviles
* **Docente**: Joaquín Delgado
* **Clase**: 08 - Componentes y Estados

## ⚙️ Instalación

1.  Cloná el repositorio.
2.  Instalá las dependencias de Node:
    ```bash
    npm install
    ```
3.  Iniciá el servidor de Expo:
    ```bash
    npx expo start
    ```
4.  Escaneá el código QR desde la app **Expo Go** en tu celular para probar el contador.