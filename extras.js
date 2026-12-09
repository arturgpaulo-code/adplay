/* AD PLAY - extras.js */
(function(){
'use strict';
var WA='https://wa.me/5519990154516?text=';
var APP='Digite os dados de acesso que enviamos no WhatsApp.';
var SUP='O suporte confirma o aplicativo ideal para o seu modelo. É só mandar uma foto da etiqueta da TV.';
var D={
canais:{i:'📡',t:'Canais ao vivo',p:'Canais organizados por categoria dentro do aplicativo, como notícias, variedades, documentários, esportes, infantis e canais de outros países.',l:['Guia de programação, conforme o aplicativo','Favoritos para achar seus canais rápido','A grade pode mudar com o tempo: confira tudo no teste grátis']},
futebol:{i:'⚽',t:'Futebol',p:'Canais esportivos com transmissão de jogos. A programação depende de cada canal.',l:['Teste no dia de um jogo para ver como fica na sua internet','Para a imagem ficar estável, prefira cabo de rede ou Wi-Fi 5 GHz','Pode haver pequeno atraso em relação à TV tradicional']},
filmes:{i:'🎬',t:'Filmes',p:'Catálogo sob demanda para assistir quando quiser, com capa e sinopse na maioria dos aplicativos.',l:['Pause e continue de onde parou','Opções dublado e legendado, quando disponíveis','Pesquise pelo nome do filme no aplicativo']},
series:{i:'📺',t:'Séries',p:'Temporadas organizadas por episódio, ótimas para maratonar com a família.',l:['Escolha a temporada e o episódio','Retome de onde parou','Novos conteúdos entram com o tempo']},
infantil:{i:'🧸',t:'Infantil',p:'Canais e desenhos para a criançada se divertir.',l:['A maioria dos aplicativos permite bloquear categorias com senha (controle parental)','Dica: crie uma lista de favoritos só com os canais infantis']},
esportes:{i:'🏁',t:'Esportes',p:'Além do futebol, há canais com lutas, automobilismo, basquete, tênis e outras modalidades.',l:['Disponibilidade conforme a programação de cada canal','Teste no horário do evento que você quer assistir']},
smarttv:{i:'📺',t:'Smart TV',p:'Escolha a marca da sua TV:',tabs:[
['Samsung',['Conecte a TV à internet.','Aperte Home e abra a loja de aplicativos (Apps).','Procure o aplicativo de IPTV indicado pelo suporte (como IBO Player ou SS IPTV).','Abra o app e '+APP.toLowerCase(),'Aguarde carregar e escolha o que assistir.'],SUP],
['LG',['Conecte a TV à internet.','Abra a LG Content Store.','Procure o aplicativo de IPTV indicado pelo suporte (como IBO Player ou SS IPTV).','Abra o app e '+APP.toLowerCase(),'Aguarde carregar e escolha o que assistir.'],SUP],
['Roku',['A Roku tem poucas opções de aplicativos de IPTV, então o caminho mais comum é espelhar a tela.','Nas configurações da Roku, ative o espelhamento de tela.','No Android use Smart View ou Transmitir. No Windows, aperte Win + K.','Abra o aplicativo de IPTV no celular ou computador e entre com seus dados.'],'Um Fire Stick ou TV Box ligado na HDMI costuma ser mais estável. Fale com o suporte informando o modelo da sua Roku.'],
['Google TV / Android TV',['Abra a Google Play Store na TV.','Procure o aplicativo indicado pelo suporte (como IPTV Smarters, XCIPTV ou TiviMate).','Instale e abra o app.',APP,'Escolha canais, filmes ou séries.'],'Costuma ser o tipo de TV mais simples de configurar.']
]},
box:{i:'📦',t:'TV Box e Fire Stick',p:'Escolha o seu aparelho:',tabs:[
['TV Box Android',['Conecte a TV Box na HDMI e na internet.','Abra a Google Play Store.','Instale o aplicativo indicado pelo suporte (como IPTV Smarters ou XCIPTV).',APP],'Se a sua TV Box não tiver Play Store, o suporte orienta outra forma de instalar.'],
['Fire Stick',['Na tela inicial, abra Buscar e instale o aplicativo Downloader.','Vá em Configurações > Minha Fire TV > Opções do desenvolvedor e permita instalar apps desconhecidos para o Downloader.','Abra o Downloader e digite o código ou link que o suporte enviar.','Instale e abra o aplicativo.',APP],'Os menus mudam um pouco entre versões do Fire OS. O suporte guia você.']
]},
celular:{i:'📱',t:'Smartphone',p:'Escolha o seu sistema:',tabs:[
['iPhone / iPad',['Abra a App Store.','Procure o aplicativo indicado pelo suporte (como IPTV Smarters Pro).','Instale e abra o app.',APP],'Prefira Wi-Fi: em dados móveis o consumo é alto.'],
['Android',['Abra a Google Play Store.','Procure o aplicativo indicado pelo suporte (como IPTV Smarters ou XCIPTV).','Instale e abra o app.',APP],'Prefira Wi-Fi: em dados móveis o consumo é alto.']
]},
pc:{i:'💻',t:'Computador',p:'Escolha o seu sistema:',tabs:[
['Windows',['Baixe o VLC no site oficial: videolan.org.','Abra o VLC e aperte Ctrl + N.','Cole o link da lista que enviamos no WhatsApp e clique em Reproduzir.'],'Se preferir, o suporte indica um aplicativo de IPTV para Windows.'],
['Mac',['Baixe o VLC no site oficial: videolan.org.','Abra o VLC e aperte Cmd + N (Arquivo > Abrir Rede).','Cole o link da lista que enviamos no WhatsApp e clique em Reproduzir.'],'Se preferir, o suporte indica um aplicativo de IPTV para Mac.']
]},
semsmart:{i:'🔌',t:'TV sem Smart',p:'Dá para assistir mesmo em TV comum:',tabs:[
['Fire Stick ou TV Box',['Ligue o aparelho na entrada HDMI da TV.','Conecte na tomada e na internet.','Instale o aplicativo conforme o guia do aparelho.'],'É a opção mais prática para transformar uma TV comum em Smart.'],
['Notebook por HDMI',['Ligue o notebook na TV com um cabo HDMI.','Selecione a entrada HDMI na TV.','Abra o VLC ou o aplicativo de IPTV e assista.'],'']
]}
};
var dlg=document.getElementById('modal'),body=document.getElementById('m-body');
if(!dlg||!body)return;
function li(a){return a.map(function(x){return '<li>'+x+'</li>'}).join('')}
function render(k){
 var d=D[k];if(!d)return;
 var h='<div class="m-in"><div class="m-ico">'+d.i+'</div><h3 id="m-title">'+d.t+'</h3><p>'+d.p+'</p>';
 if(d.l)h+='<ul>'+li(d.l)+'</ul>';
 if(d.tabs){
  h+='<div class="m-tabs" role="tablist">'+d.tabs.map(function(t,n){return '<button role="tab" data-tab="'+n+'" class="'+(n?'':'on')+'">'+t[0]+'</button>'}).join('')+'</div>';
  h+=d.tabs.map(function(t,n){return '<div class="m-panel"'+(n?' hidden':'')+' data-panel="'+n+'"><ol>'+li(t[1])+'</ol>'+(t[2]?'<div class="m-tip">'+t[2]+'</div>':'')+'</div>'}).join('');
 }
 var msg=d.tabs?'Olá! Quero testar a AD PLAY e preciso de ajuda para instalar: '+d.t:'Olá! Quero testar a AD PLAY. Tenho interesse em: '+d.t;
 h+='<a class="btn btn-primary" target="_blank" rel="noopener" href="'+WA+encodeURIComponent(msg)+'">Pedir teste grátis</a></div>';
 body.innerHTML=h;
}
body.addEventListener('click',function(e){
 var b=e.target.closest('[data-tab]');if(!b)return;
 body.querySelectorAll('[data-tab]').forEach(function(x){x.classList.toggle('on',x===b)});
 body.querySelectorAll('[data-panel]').forEach(function(p){p.hidden=p.dataset.panel!==b.dataset.tab});
});
document.addEventListener('click',function(e){
 var t=e.target.closest('[data-open]');
 if(t){render(t.dataset.open);dlg.showModal();document.body.classList.add('lock');dlg.scrollTop=0;return}
 if(e.target===dlg||e.target.closest('#m-close'))dlg.close();
});
dlg.addEventListener('close',function(){document.body.classList.remove('lock')});
})();
