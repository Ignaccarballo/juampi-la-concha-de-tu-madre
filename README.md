{
  "name": "Focus Gaming - News Shorts (READY)",
  "active": true,
  "nodes": [
    {
      "id": "node-webhook",
      "name": "Webhook",
      "type": "n8n-nodes-base.webhook",
      "position": [-100, 100],
      "parameters": {
        "httpMethod": "POST",
        "path": "focus-news",
        "responseMode": "onReceived",
        "options": {}
      }
    },
    {
      "id": "node-config-env",
      "name": "Config & Env",
      "type": "n8n-nodes-base.set",
      "position": [100,100],
      "parameters": {
        "values": [
          {"name":"TMP_DIR","value":"data"},
          {"name":"OPENAI_API_KEY","value":"YOUR_OPENAI_API_KEY"},
          {"name":"PEXELS_API_KEY","value":"YOUR_PEXELS_API_KEY"},
          {"name":"GDRIVE_FOLDER_ID","value":"1_x-Placeholder_For_Pablo_Folder_ID"},
          {"name":"TOPIC","value":"={{ $json.body?.topic || 'gaming' }}"}
        ]
      }
    },
    {
      "id": "node-get-news",
      "name": "Obtener Noticias",
      "type": "n8n-nodes-base.httpRequest",
      "position": [300,100],
      "parameters": {
        "url": "https://newsapi.org/v2/everything?q={{ $node[\"Config & Env\"].json[\"TOPIC\"] }}&language=es",
        "method": "GET",
        "headerParameters": {"parameters":[{"name":"Authorization","value":"Bearer {{ $node[\"Config & Env\"].json[\"NEWSAPI_KEY\"] || \"YOUR_NEWSAPI_KEY\" }}"}]}
      }
    },
    {
      "id": "node-summarize",
      "name": "Resumen + Script",
      "type": "n8n-nodes-base.openAi",
      "position": [500,100],
      "parameters": {
        "model": "gpt-4o-mini",
        "prompt": "Resume la noticia y genera un guion de 30‑40 seg para un short de video."
      }
    },
    {
      "id": "node-tts",
      "name": "OpenAI TTS (Default)",
      "type": "n8n-nodes-base.httpRequest",
      "position": [700,100],
      "parameters": {
        "url": "https://api.openai.com/v1/audio/speech",
        "method": "POST",
        "headerParameters": {"parameters":[{"name":"Authorization","value":"Bearer {{ $node[\"Config & Env\"].json[\"OPENAI_API_KEY\"] }}"}]},
        "jsonBody": "={\"model\":\"tts-1\",\"voice\":\"alloy\",\"input\":\"{{ $json.script }}\"}"
      }
    },
    {
      "id": "node-save-audio",
      "name": "Save Audio",
      "type": "n8n-nodes-base.writeBinaryFile",
      "position": [900,100],
      "parameters": {
        "filePath": "={{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/audio.mp3",
        "binaryPropertyName": "data"
      }
    },
    {
      "id": "node-pexels",
      "name": "Pexels Search (Default)",
      "type": "n8n-nodes-base.httpRequest",
      "position": [500,300],
      "parameters": {
        "url": "https://api.pexels.com/v1/search?query=gaming&per_page=1",
        "method": "GET",
        "headerParameters": {"parameters":[{"name":"Authorization","value":"Bearer {{ $node[\"Config & Env\"].json[\"PEXELS_API_KEY\"] }}"}]}
      }
    },
    {
      "id": "node-save-image",
      "name": "Save Image",
      "type": "n8n-nodes-base.writeBinaryFile",
      "position": [700,300],
      "parameters": {
        "filePath": "={{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/image.jpg",
        "binaryPropertyName": "data"
      }
    },
    {
      "id": "node-ffmpeg",
      "name": "FFmpeg Local",
      "type": "n8n-nodes-base.executeCommand",
      "position": [1100,200],
      "parameters": {
        "command": "=ffmpeg -y -loop 1 -i {{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/image.jpg -i {{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/audio.mp3 -c:v libx264 -c:a aac -shortest {{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/short_final.mp4",
        "workingDirectory": "={{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}",
        "output": "stdout"
      }
    },
    {
      "id": "node-save-video",
      "name": "Save Video",
      "type": "n8n-nodes-base.moveBinaryData",
      "position": [1300,200],
      "parameters": {
        "destination": "={{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/short_final.mp4"
      }
    },
    {
      "id": "node-gdrive",
      "name": "Google Drive Upload",
      "type": "n8n-nodes-base.googleDrive",
      "position": [1500,200],
      "parameters": {
        "operation": "upload",
        "filePath": "={{ $node[\"Config & Env\"].json[\"TMP_DIR\"] }}/short_final.mp4",
        "folderId": "={{ $node[\"Config & Env\"].json[\"GDRIVE_FOLDER_ID\"] }}",
        "mimeType": "video/mp4"
      },
      "credentials": {"googleDriveOAuth2": {"id": "google-drive-cred", "name": "Google Drive OAuth2"}}
    },
    {
      "id": "node-log-sheet",
      "name": "Log en Sheets",
      "type": "n8n-nodes-base.googleSheets",
      "position": [1700,200],
      "parameters": {
        "operation": "append",
        "spreadsheetId": "{{ $env.GOOGLE_SHEET_ID }}",
        "range": "Logs!A:F",
        "valueInputOption": "USER_ENTERED",
        "values": [["{{ $now }}","{{ $json.from }}","{{ $json.name }}","{{ $json.messageText }}","{{ $json.aiResponseText }}","{{ $json.action || 'NONE' }}"]]
      },
      "credentials": {"googleSheetsOAuth2": {"id": "google-sheets-cred", "name": "Google Sheets OAuth2"}}
    },
    {
      "id": "node-telegram",
      "name": "Telegram Notify",
      "type": "n8n-nodes-base.telegram",
      "position": [1900,200],
      "parameters": {
        "chatId": "{{ $env.TELEGRAM_CHAT_ID }}",
        "text": "✅ Short generado y subido a Drive: {{ $json.fileUrl }}",
        "disableNotification": true
      },
      "credentials": {"telegramApi": {"id": "telegram-cred", "name": "Telegram Bot Token"}}
    },
    {
      "id": "node-final-response",
      "name": "Respuesta Final 200",
      "type": "n8n-nodes-base.respondToWebhook",
      "position": [2100,200],
      "parameters": {
        "respondWith": "json",
        "responseBody": "{ \"status\":\"ok\",\"videoUrl\":\"{{ $json.fileUrl }}\" }",
        "options": {"responseCode": 200}
      }
    }
  ],
  "connections": {
    "Webhook": {"main": [[{"node":"Config & Env","type":"main","index":0}]]},
    "Config & Env": {"main": [[{"node":"Obtener Noticias","type":"main","index":0}]]},
    "Obtener Noticias": {"main": [[{"node":"Resumen + Script","type":"main","index":0}]]},
    "Resumen + Script": {"main": [[{"node":"OpenAI TTS (Default)","type":"main","index":0}]]},
    "OpenAI TTS (Default)": {"main": [[{"node":"Save Audio","type":"main","index":0}]]},
    "Save Audio": {"main": [[{"node":"FFmpeg Local","type":"main","index":0}]]},
    "Pexels Search (Default)": {"main": [[{"node":"Save Image","type":"main","index":0}]]},
    "Save Image": {"main": [[{"node":"FFmpeg Local","type":"main","index":0}]]},
    "FFmpeg Local": {"main": [[{"node":"Save Video","type":"main","index":0}]]},
    "Save Video": {"main": [[{"node":"Google Drive Upload","type":"main","index":0}]]},
    "Google Drive Upload": {"main": [[{"node":"Log en Sheets","type":"main","index":0}]]},
    "Log en Sheets": {"main": [[{"node":"Telegram Notify","type":"main","index":0}]]},
    "Telegram Notify": {"main": [[{"node":"Respuesta Final 200","type":"main","index":0}]]}
  }
}
