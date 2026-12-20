---
title: "Guía Completa: Crear un Bot de Telegram con C# (.NET)"
date: "2026-05-03T00:00:00+02:00"
author: "Fco. Javier Cousiño"
categories:
  - "dotnet"
tags:
  - ".NET"
  - "Telegram"
  - "C#"
description: "🤖 Guía Completa: Crear un Bot de Telegram con C# (.NET) 📌 Introducción Telegram ofrece una API muy potente para crear bots que pueden automatizar tareas, responder usuarios, integrarse con servicios externos y mucho más. En esta guía aprenderás paso a paso cómo crear un bot usando C# con .NET, desde cero hasta un nivel práctico. 🧰 Requisitos .NET SDK instalado (recomendado .NET 6 o superior) Conocimientos básicos de C# Cuenta de Telegram 🧑‍💻 1. Crear el bot y obtener el TOKEN Paso 1: Abrir BotFather En Telegram, busca: @BotFather Inicia una conversación Paso 2: Crear el bot Escribe:"
---
# 🤖 Complete Guide: Create a Telegram Bot with C# (.NET)

## 📌 Introduction

Telegram offers a [API](../../otro/conceptos-tecnicos.md#api-interfaz-de-programacion-de-aplicaciones) very powerful for creating bots that can automate tasks, respond to users, integrate with external services, and much more. In this guide, you will learn step by step how to create a bot using [C#](../../otro/conceptos-tecnicos.md#c) with .NET, from zero to a practical level.

---

## 🧰 Requirements

- .NET SDK installed (recommended .NET 6 or higher)
- Basic knowledge of [C#](../../otro/conceptos-tecnicos.md#c)
- Telegram account

---

## 🧑‍💻 1. Create the bot and obtain the TOKEN

### Step 1: Open BotFather

1. In Telegram, search for: `@BotFather`
2. Start a conversation

### Step 2: Create the bot

Type:

```
    /newbot
```

BotFather will ask for:

- Bot name (e.g. `Mi Bot`)
- Unique username (must end in `bot`, e.g. `mi_bot_123_bot`)

### Step 3: Obtain the TOKEN

You will receive something like:

```
    123456789:ABCdefGhIJKlmNoPQRsTUVwxyZ
```

⚠️ **IMPORTANT:** This [token](../../otro/conceptos-tecnicos.md#token) is private. Do not share it.

---

## 🆔 2. Obtain the CHAT ID

The `chat_id` is necessary to send messages to users or groups.

### Method 1: Using an auxiliary bot

1. Send a message to your newly created bot
2. Open in the browser:

`https://api.telegram.org/bot<TU_TOKEN>/getUpdates`

Example:

<__I18N_URL_26__>

3. You will see a [JSON](../../otro/conceptos-tecnicos.md#json-notacion-de-objetos-de-javascript) like this:

```
{
  "result": [
    {
      "message": {
        "chat": {
          "id": 123456789,  // Chat id
          "first_name": "TuNombre"
        }
      }
    }
  ]
}
```

### Method 2: Use a "userinfobot" type bot

Simply search for a bot that tells you your ID and you're done.

---

## 🏗️ 3. Create the project in C#

1. Open your terminal and create a new project:

```
dotnet new console -n TelegramBot
cd TelegramBot
```

2. Add the NuGet package for Telegram.Bot:

```
dotnet add package Telegram.Bot
```

## 🧑‍💻 4. Code to send a message

Open the file `Program.cs` and replace it with the following code:

```
using System;
using System.Threading.Tasks;
using Telegram.Bot;

class Program
{
    static async Task Main(string[] args)
    {
        var botClient = new TelegramBotClient("TU_TOKEN_AQUI");

        var chatId = "TU_CHAT_ID_AQUI";
        var message = "¡Hola, mundo!";

        await botClient.SendTextMessageAsync(chatId, message);

        Console.WriteLine("Mensaje enviado.");
    }
}
```

### Replace `TU_TOKEN_AQUI` and `TU_CHAT_ID_AQUI` with the values you obtained earlier.

## 🚀 5. Run the bot

In the terminal, run:

```
dotnet run
```

If everything is correct, you should receive the message “¡Hola, mundo!” in your Telegram.

---

## 🧑‍💻 6. Improvements and additional features

- Respond to incoming messages
- Send images, documents, etc.
- Integrate with external APIs
- Handle custom commands

---

## 🔁 7. Long Polling vs Webhooks

✔ Long Polling (recommended for starting out)

- The bot [queries](../../otro/conceptos-tecnicos.md#query-consulta) constantly with Telegram
- Easy to implement
- Does not require a public server

✔ Webhooks (production)

- Telegram sends events to your server
- More efficient
- Requires HTTPS

### 🧠 Basic commands

```
if (text.StartsWith("/start"))
{
    await bot.SendTextMessageAsync(chatId, "Bienvenido!");
}
else if (text.StartsWith("/help"))
{
    await bot.SendTextMessageAsync(chatId, "Comandos disponibles: /start, /help");
}
```

---

## 📊 8. Error handling and best practices

- Handle exceptions
- Validate inputs
- Log entries
- Implement retries

---

## 🛠️ 9. Deployment

For production, you can deploy your bot on services such as:

- Azure
- AWS
- Heroku
- Own VPS
- [Docker](../../otro/conceptos-tecnicos.md#docker)
- etc.

---

## 📚 Additional Resources

- [Telegram Bot API Documentation](https://core.telegram.org/bots/api)
- [Telegram.Bot NuGet Package](https://www.nuget.org/packages/Telegram.Bot/)