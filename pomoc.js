/* =====================================================================
   INSTRUKCJA W APLIKACJI  (plik do edycji) - same filmy, bez tekstu

   JAK DODAĆ FILM
   1. Nagraj krótki film w formacie MP4. Najlepiej do 25 MB (taki limit ma wgrywanie na GitHub).
   2. W repozytorium wgraj plik do folderu  videos  pod nazwą z listy poniżej:
        videos/wprowadzanie.mp4
        videos/oznakowanie.mp4
        videos/tabela-glowna.mp4
   3. W aplikacji: Pomoc -> przy filmie dotknij "Pobierz film".
      Od tej pory film działa bez internetu.

   JAK ZMIENIĆ FILM NA YOUTUBE (działa tylko z internetem)
   Zamień  video:{type:'file', src:'...'}  na  video:{type:'youtube', id:'KOD_FILMU'}
   Kod filmu to końcówka adresu, np. youtube.com/watch?v=ABC123xyz -> ABC123xyz
   ===================================================================== */
const HELP=[
{t:'Jak wprowadzić informacje?',video:{type:'file',src:'videos/wprowadzanie.mp4'}},
{t:'Jak zaznaczyć, że obiekt jest oznakowany?',video:{type:'file',src:'videos/oznakowanie.mp4'}},
{t:'Co po wprowadzeniu informacji? Kopiowanie do tabeli głównej',video:{type:'file',src:'videos/tabela-glowna.mp4'}}
];
