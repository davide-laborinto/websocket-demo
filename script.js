// Configurazione WebSocket AWS
const WEBSOCKET_URL = 'wss://1337.amazon.com/production';
const CONNECTION_URL = 'https://1337123.execute-api.eu-west-1.amazonaws.com/production/@connections';

// Elementi DOM
const statusElement = document.getElementById('status');
const messagesElement = document.getElementById('messages');
const messageInput = document.getElementById('messageInput');
const sendButton = document.getElementById('sendButton');

// Variabili WebSocket
let websocket = null;
let isConnected = false;

// Funzione per aggiornare lo stato della connessione
function updateConnectionStatus() {
    if (isConnected) {
        statusElement.textContent = 'Connessione: Connesso';
        statusElement.className = 'connection-status connected';
        sendButton.disabled = false;
    } else {
        statusElement.textContent = 'Connessione: Disconnesso';
        statusElement.className = 'connection-status disconnected';
        sendButton.disabled = true;
    }
}

// Funzione per aggiungere un messaggio all'interfaccia
function addMessage(message, type = 'sent') {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;

    const timestamp = new Date().toLocaleTimeString('it-IT', {
        hour: '2-digit',
        minute: '2-digit'
    });

    messageElement.innerHTML = `
        <div>${message}</div>
        <div class="message-timestamp">${timestamp}</div>
    `;

    messagesElement.appendChild(messageElement);
    messagesElement.scrollTop = messagesElement.scrollHeight;
}

// Funzione per connettersi al WebSocket
function connect() {
    try {
        websocket = new WebSocket(WEBSOCKET_URL);

        websocket.onopen = function(event) {
            console.log('WebSocket connesso');
            isConnected = true;
            updateConnectionStatus();
            addMessage('Connesso al server WebSocket', 'received');
        };

        websocket.onmessage = function(event) {
            console.log('Messaggio ricevuto:', event.data);
            try {
                const data = JSON.parse(event.data);
                addMessage(data.message || event.data, 'received');
            } catch (e) {
                addMessage(event.data, 'received');
            }
        };

        websocket.onclose = function(event) {
            console.log('WebSocket disconnesso');
            isConnected = false;
            updateConnectionStatus();
            addMessage('Disconnesso dal server', 'received');

            // Tentativo di riconnessione dopo 3 secondi
            setTimeout(connect, 3000);
        };

        websocket.onerror = function(error) {
            console.error('Errore WebSocket:', error);
            isConnected = false;
            updateConnectionStatus();
        };

    } catch (error) {
        console.error('Errore durante la connessione:', error);
        isConnected = false;
        updateConnectionStatus();
    }
}

// Funzione per inviare un messaggio
function sendMessage() {
    const message = messageInput.value.trim();

    if (!message || !isConnected || !websocket) {
        return;
    }

    try {
        // Crea il payload per AWS WebSocket
        const payload = {
            action: 'sendMessage',
            message: message
        };

        // Invia il messaggio tramite WebSocket
        websocket.send(JSON.stringify(payload));

        // Aggiungi il messaggio all'interfaccia
        addMessage(message, 'sent');

        // Pulisci l'input
        messageInput.value = '';

        console.log('Messaggio inviato:', payload);

    } catch (error) {
        console.error('Errore durante l\'invio del messaggio:', error);
        addMessage('Errore durante l\'invio del messaggio', 'received');
    }
}

// Event listeners
sendButton.addEventListener('click', sendMessage);

messageInput.addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

// Inizializza la connessione quando la pagina è caricata
document.addEventListener('DOMContentLoaded', function() {
    console.log('Inizializzazione chat WebSocket...');
    connect();
});

// Gestione chiusura pagina
window.addEventListener('beforeunload', function() {
    if (websocket) {
        websocket.close();
    }
});
