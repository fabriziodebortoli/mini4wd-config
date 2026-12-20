# Analisi del configuratore di riferimento

Sito analizzato: un simulatore di setup Mini 4WD in giapponese (con traduzione inglese), dedicato
**solo al telaio MS**. Analisi fatta a dicembre 2026 osservando l'interfaccia e il codice JavaScript pubblico.

> Il codice e i dati geometrici del sito restano di chi li ha fatti: li usiamo solo come
> riferimento funzionale. Misure di telai e piastre vanno raccolte da noi (schede tecniche, rilievi, scansioni).

## Layout dell'interfaccia

| Zona | Contenuto |
|---|---|
| Barra in alto | Logo, annulla/ripeti, pulsante AR, aiuto, **Salva** |
| Colonna sinistra | Scelta della stay/piastra con anteprima (n°, dimensioni, numero fori), pulsante **Aggiungi**; elenco **livelli** (una riga per piastra, con "copia specchiata"); **gruppi**; **gomme**; scheda del telaio ("MS, base / 26 fori") |
| Centro | Disegno tecnico vista dall'alto su griglia millimetrata, FRONT/REAR, riquadro tratteggiato 105 × 165 mm, zoom e pan, interruttore **aggancio** (snap ai fori), spostamento del riquadro |
| Colonna destra | **Controllo misure** (larghezza e lunghezza con barra e margine residuo, badge "nei limiti"), **strumenti** (sposta/ruota, taglio paraurti, taglio carbonio, nuovo foro, rulli), pannello della piastra selezionata (rotazione ±90°, angolo libero, "allinea al foro", duplica, elimina), legenda |

## Funzioni

- **Catalogo piastre**: 28 stay/piastre FRP e carbonio Tamiya, con ricerca per nome, numero, numero di fori, larghezza.
- **Aggancio ai fori**: trascinando una piastra, il foro più vicino si allinea a un foro del telaio o di un'altra piastra. I fori coincidenti diventano verdi.
- **Allinea al foro**: si sceglie un foro della piastra e uno di destinazione.
- **Rotazione**: ±90° o angolo libero. Duplica, elimina, copia specchiata destra/sinistra.
- **Gruppi**: più piastre che si muovono e ruotano insieme.
- **Gomme**: diametro (22–28 mm) e distanza interna (43,5–48 mm), uguali per le 4 ruote. Mostra la distanza minima gomma-piastra e segnala in rosso le sovrapposizioni.
- **Rulli**: Ø 9 / 13 / 17 / 19 mm su qualunque foro, con distanza dalla gomma e righelli di carreggiata (larghezza anteriore/posteriore, passo dx/sx).
- **Taglio paraurti**: accorcia il telaio davanti/dietro, i fori oltre il taglio spariscono.
- **Taglio carbonio**: taglio dritto (direzione, angolo, distanza da un foro di riferimento) o taglio a L, con opzione simmetrica.
- **Nuovo foro**: tondo (Ø 0,5–10), rettangolare o quadrato, posizionato rispetto a un foro di riferimento.
- **Controllo misure**: ingombro totale = telaio tagliato + gomme + rulli + piastre. Confronto con 105 × 165 mm, riquadro spostabile e allineabile ai rulli.
- **Salvataggio**: autosalvataggio nel browser, 10 setup con nome, esportazione e importazione JSON, annulla/ripeti (80 passi).
- **Output**:
  - PDF A4 in scala 1:1 come dima di taglio
  - PDF "scheda di lavorazione" con coordinate di fori e tagli
  - Modello 3D (GLB) con anteprima e AR su smartphone
- **Lingue**: giapponese e inglese, con traduzione fatta sostituendo i testi a valle (fragile).

## Come è fatto

- **HTML, CSS e JavaScript puro** in 17 file, senza framework né build. Unica libreria esterna: `model-viewer` per l'AR.
- **Disegno in SVG**: 1 unità = 1 mm, origine al centro del telaio, Y positiva verso il retro. Zoom e pan cambiano la `viewBox`. L'SVG viene ricostruito per intero a ogni modifica.
- **Piastra** = contorno (poligono in mm, archi già spezzati in segmenti) + asole (poligoni) + fori tondi `[x, y, raggio]`. Non c'è un id: l'indice nell'array fa da identificativo, quindi i salvataggi dipendono dall'ordine.
- **Posizione di una piastra nel setup**: indice, x, y, angolo, tagli (semipiani), fori aggiunti, rettangoli, tagli a L, rulli, specchiatura, gruppo.
- **Telaio MS sparso nel codice**:
  - contorno (curve di Bézier specchiate)
  - 13 fori × 2 = 26
  - assi a ±40 mm (passo 80)
  - limiti del taglio paraurti
  - disegno decorativo
  - scatole 3D

  Non c'è un modello "telaio": aggiungerne un secondo vorrebbe dire toccare 6-7 file.
- **Semplificazioni**: piastre tutte spesse 1,5 mm, nessuna quota in altezza, gomme come rettangoli larghi 10 mm in pianta.

## Cosa ci insegna

1. Il flusso di lavoro è buono e va mantenuto: catalogo → aggiungi → aggancia ai fori → taglia/fora → rulli → controllo misure → stampa.
2. Il punto debole per il nostro obiettivo è che **il telaio è cablato nel codice**. Noi dobbiamo renderlo un **dato**.
3. La traduzione va fatta con chiavi i18n vere, non sostituendo testi giapponesi.
4. Le piastre hanno bisogno di un **id stabile** e di un campo di compatibilità con i telai.
