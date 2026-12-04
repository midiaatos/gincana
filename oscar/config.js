/* =========================================================================
   Oscar ATOS ONE 2026 — configuração do Firebase
   -------------------------------------------------------------------------
   O Oscar tem um projeto do Firebase só dele. Não use o da gincana.

   Console do Firebase > Configurações do projeto > Seus apps > App da Web.
   Copie o objeto firebaseConfig e cole abaixo NO LUGAR do null, mantendo o
   ponto e vírgula no final. Confira se veio a linha databaseURL; se não vier,
   copie o endereço que aparece no topo da tela do Realtime Database.

   Enquanto ficar null, as páginas rodam em MODO DEMONSTRAÇÃO: os votos ficam
   só no navegador de quem abriu (bom para ver o visual, não para votar).

   A apiKey do Firebase para web não é senha. Quem protege os dados são as
   regras (database.rules.json) e o login do painel.
   ========================================================================= */

window.OSCAR_FIREBASE = {
  apiKey: "AIzaSyCpH18ybnlT8376NJRxXg1ay57pRUGPlgI",
  authDomain: "oscar-atos-one.firebaseapp.com",
  databaseURL: "https://oscar-atos-one-default-rtdb.firebaseio.com",
  projectId: "oscar-atos-one",
  storageBucket: "oscar-atos-one.firebasestorage.app",
  messagingSenderId: "276899861772",
  appId: "1:276899861772:web:c98a9ce825550c76a9e529"
};

/* Exemplo de como fica depois de colar:
window.OSCAR_FIREBASE = {
  apiKey: "AIza...",
  authDomain: "oscar-atos-one.firebaseapp.com",
  databaseURL: "https://oscar-atos-one-default-rtdb.firebaseio.com",
  projectId: "oscar-atos-one",
  storageBucket: "oscar-atos-one.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "1:000000000000:web:0000000000000000"
};
*/
