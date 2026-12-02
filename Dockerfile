# Usa una imagen oficial y ligera de Node.js
FROM node:22-alpine

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /app

# Copia los archivos de definición de dependencias
COPY package*.json ./

# Instala dependencias (si llegas a agregar alguna)
RUN npm install

# Copia el resto del código de tu proyecto
COPY . .

# Comando para ejecutar la aplicación
CMD ["node", "index.js"]
