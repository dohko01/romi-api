# ROMI API – Reto Técnico

## Descripción
API REST para registrar pacientes y consultar pacientes registrados.

## Instalación
```bash

git clone <repo_url>
cd romi-api
npm install
```

## Ejecución
```bash

npm start
```

## Endpoints
Se requiere que los síntomas sean de tipo array, se deben enviar en formato JSON.

```
{
  "name": "Sergio Álvares",
  "age": 20,
  "symptoms": ["Fiebre", "Tos", "ojos demasiado hinchados"]
}
```

O si es una descripción en texto de muchos sintomas, se puede hacer de la siguiente manera:
```
{
  "name": "Sergio Álvares",
  "age": 20,
  "symptoms": ["Tiene fiebre, tos y viene con los ojos demasiado hinchados"]
}
```