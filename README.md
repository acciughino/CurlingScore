# CurlingScore

All'inizio della partita compila i nomi e i colori delle squadre, quattro
giocatori per squadra nell'ordine di lancio con i rispettivi ruoli (uno skip e
un viceskip per squadra), il numero di end e il martello iniziale. Per ogni end inserisci
il punteggio a mano e, facoltativamente, scegli una foto da conservare insieme
al risultato. La foto è solo per archivio: non viene analizzata.

La partita corrente, comprese le foto, è salvata nel database locale del browser
(IndexedDB) e rimane disponibile dopo la chiusura o il ricaricamento. I dati
non sono condivisi tra dispositivi o browser e possono essere eliminati
cancellando i dati del sito. Una nuova partita sostituisce quella corrente.
Se lo spazio disponibile non basta, il salvataggio viene segnalato e l'end
rimane da registrare.

Quando è disponibile un aggiornamento, l'app mostra **Clicca per aggiornare**.
L'aggiornamento ricarica la pagina senza cancellare la partita salvata: registra
prima l'eventuale end in corso. Per ricevere questa funzione da una versione più
vecchia può essere necessario ricaricare la pagina manualmente.

Al termine apri **Verbale di fine partita** per vedere formazioni, risultati e
foto disponibili; usa **Stampa / Salva PDF** per stamparlo o salvarlo come PDF.
Le partite precedenti all'introduzione delle formazioni restano utilizzabili,
ma il loro verbale non può contenere nomi e foto non registrati in precedenza.