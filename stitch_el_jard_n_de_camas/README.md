# Floristería El Jardín de Camas

Sitio web estático preparado para GitHub y Vercel.

## Desarrollo

```bash
npm install
npm run dev
```

## Producción

```bash
npm run build
npm run preview
```

La compilación genera el sitio listo para publicar en `dist/`. En Vercel se usa `npm run build` como comando de compilación y `dist` como directorio de salida.

## Publicar en Vercel

1. Sube esta carpeta a un repositorio de GitHub.
2. En Vercel, selecciona **Add New Project** e importa ese repositorio.
3. En **Root Directory**, selecciona `stitch_el_jard_n_de_camas`.
4. Mantén el comando de compilación `npm run build` y el directorio de salida `dist`.
5. Pulsa **Deploy**.
