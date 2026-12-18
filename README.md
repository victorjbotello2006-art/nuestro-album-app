# Nuestro álbum · PWA

Esta app instala una interfaz que abre el álbum existente de Google Apps Script dentro de una ventana. Los recuerdos y las fotos siguen en Drive. El enlace del álbum se configura en el primer uso y se guarda en el dispositivo.

## Publicar en GitHub Pages

1. Crea un repositorio para la app, por ejemplo `nuestro-album-app`.
2. Descomprime el paquete y sube **todos los archivos** de `album-pwa` a la raíz del repositorio. Deben quedar `index.html`, `app.js`, `app.css`, `manifest.webmanifest`, `sw.js`, `icon-192.png` e `icon-512.png` juntos.
3. En GitHub entra en Settings → Pages. En Build and deployment elige Deploy from a branch, rama `main`, carpeta `/(root)` y guarda.
4. Abre la dirección HTTPS que aparece en Pages. En el primer inicio pega la URL `/exec` de tu aplicación de Apps Script.
5. En Android usa el botón Instalar si aparece o el menú de Chrome. En iPhone abre en Safari y usa Compartir → Añadir a pantalla de inicio.

La URL de Apps Script se guarda localmente en cada dispositivo. La app carga el álbum remoto y necesita internet para ver y guardar recuerdos. Si Google bloquea el inicio de sesión dentro del marco, usa «Abrir aparte» para acceder al álbum directamente. La implementación de Apps Script debe permitir su inserción y el usuario debe tener acceso.
