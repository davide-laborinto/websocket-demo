# WebSocket Chat Demo

Un semplice progetto frontend per testare l'integrazione con WebSocket AWS API Gateway.

## Funzionalità

- ✅ Connessione automatica al WebSocket AWS
- ✅ Interfaccia di chat semplice e intuitiva
- ✅ Invio e ricezione messaggi in tempo reale
- ✅ Indicatore di stato della connessione
- ✅ Riconnessione automatica in caso di disconnessione
- ✅ Design responsive

## Configurazione

Il progetto è già configurato per funzionare con il tuo WebSocket AWS:

- **WebSocket URL**: `wss://1337.amazon.com/production`
- **Connection URL**: `https://1337123.execute-api.eu-west-1.amazonaws.com/production/@connections`

## Utilizzo

1. Apri `index.html` nel tuo browser web
2. Attendi la connessione al WebSocket (vedrai "Connessione: Connesso")
3. Scrivi un messaggio nel campo di input
4. Premi "Invia" o usa Enter per inviare il messaggio

## Struttura del Progetto

```
websocket-demo/
├── index.html      # Pagina principale
├── styles.css      # Stili CSS
├── script.js       # Logica JavaScript
└── README.md       # Questo file
```

## Formato del Payload

Il client invia messaggi nel formato:

```json
{
  "action": "sendMessage",
  "message": "Il tuo messaggio qui"
}
```

## Caratteristiche Tecniche

- **WebSocket**: Utilizza l'API WebSocket nativa del browser
- **Gestione errori**: Include gestione degli errori e riconnessione automatica
- **Interfaccia utente**: Design moderno e responsive
- **Timestamp**: Ogni messaggio mostra l'orario di invio
- **Accessibilità**: Supporta l'invio tramite tasto Enter

## Personalizzazione

Puoi facilmente personalizzare:

- **Stili**: Modifica `styles.css` per cambiare l'aspetto
- **Endpoint**: Aggiorna le costanti in `script.js` per usare endpoint diversi
- **Payload**: Modifica la struttura del messaggio inviato

## Browser Support

Funziona con tutti i browser moderni che supportano WebSocket:
- Chrome 16+
- Firefox 11+
- Safari 6+
- Edge 12+

## Troubleshooting

Se la connessione non funziona:

1. Verifica che l'endpoint WebSocket sia corretto
2. Controlla la console del browser per errori
3. Assicurati che il WebSocket AWS sia attivo e funzionante
4. Verifica le policy CORS se necessario

## Sviluppo

Per modifiche future, puoi:

1. Aprire il progetto in un editor di codice
2. Modificare i file necessari
3. Ricaricare la pagina per vedere le modifiche
