# Práctica 26 - Mi credencial del gimnasio

**1. ¿Qué hace Ionic y qué hace Capacitor? ¿Por qué se necesitan los dos?**

Ionic nomás hace que la página se vea como app de celular, con sus botones y tarjetas. Capacitor es el que la mete en una app de Android y deja usar cosas del cel como la cámara, así que sin uno se ve bien pero no se instala, y sin el otro se instala pero se ve como página.

**2. ¿Qué hace Preferences.set en el navegador y qué hace en Android?**

En el navegador guarda la credencial en el localStorage y en Android la guarda dentro del teléfono, por eso sigue ahí aunque cierres la app.

**3. ¿En qué se diferencia esta app de la de React Native?**

Esta es una página web metida dentro de una app, y la de React Native usa componentes de Android de verdad, sin página web de por medio.

**4. ¿Qué hay en android/app/src/main/assets/public/ y de dónde salió?**

Ahí está la app ya compilada, con el index.html y los .js. Salió de lo que generó ng build y Capacitor la copió ahí.

**5. ¿Por qué hay que correr npx cap sync después de cambiar el código?**

Porque el APK usa la copia que está en Android y no tu código, entonces si no haces sync se queda con la versión vieja.
