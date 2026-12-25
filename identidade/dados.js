/* TUDO QUE SE EDITA FICA AQUI: textos, cores dos estilos, valores e WhatsApp */
window.DADOS={
 whatsapp:'5571999016925',
 exemplo:'Grão Torto',
 /* m = fundo da marca · c = fundo claro · e = fundo escuro
    p = cor principal · s = segunda cor · t = terceira cor */
 estilos:[
  {id:'direto',nome:'Direto',frase:'Preto, branco e certeza.',m:{bg:'#ffffff',p:'#0b0b0c'},c:{bg:'#ffffff',p:'#0b0b0c'},e:{bg:'#0b0b0c',p:'#ffffff'},cena:{camisa:'e',bone:'m',estudio:'#c9ccd2',sacola:'m',parede:'#b9bcc2',placa:'e'}},
  {id:'carimbo',nome:'Carimbo',frase:'Selo redondo, cara de feito à mão.',m:{bg:'#b23a20',p:'#fff0d8'},c:{bg:'#fff0d8',p:'#8f2a14'},e:{bg:'#2a0f09',p:'#fff0d8'},cena:{camisa:'c',bone:'m',estudio:'#e8b48c',sacola:'m',parede:'#d98a63',placa:'c'}},
  {id:'pop',nome:'Pop',frase:'Gordinho, alegre e impossível de ignorar.',m:{bg:'#ffc814',p:'#ff3d6b',s:'#2b0b3d'},c:{bg:'#fff8e6',p:'#ff3d6b',s:'#2b0b3d'},e:{bg:'#2b0b3d',p:'#ffc814',s:'#ff3d6b'},cena:{camisa:'m',bone:'e',estudio:'#ff7d9b',sacola:'m',parede:'#ff9db4',placa:'m'}},
  {id:'premium',nome:'Premium',frase:'Fino, dourado, sem gritar.',m:{bg:'#0f0f11',p:{g:['#fff0c4','#d9a84e','#8a5a1c','#f3d28c']}},c:{bg:'#f6f1e7',p:'#8a5a1c'},e:{bg:'#0f0f11',p:{g:['#fff0c4','#d9a84e','#8a5a1c','#f3d28c']}},cena:{camisa:'m',bone:'m',estudio:'#a98a5c',sacola:'m',parede:'#8c7150',placa:'m'}},
  {id:'veloz',nome:'Veloz',frase:'Inclinado, pronto para correr.',m:{bg:'#c8ff1a',p:'#0c0d0a'},c:{bg:'#ffffff',p:'#0c0d0a'},e:{bg:'#0c0d0a',p:'#c8ff1a'},cena:{camisa:'e',bone:'m',estudio:'#dfe5cf',sacola:'e',parede:'#a9b392',placa:'e'}},
  {id:'letreiro',nome:'Letreiro',frase:'Letra de placa antiga, com sombra.',m:{bg:'#0d5a55',p:'#fff1d6',s:'#ff6a35'},c:{bg:'#fff1d6',p:'#d9431a',s:'#0d5a55'},e:{bg:'#062e2b',p:'#fff1d6',s:'#ff6a35'},cena:{camisa:'c',bone:'m',estudio:'#f0a27f',sacola:'m',parede:'#e8b08f',placa:'m'}},
  {id:'mosaico',nome:'Mosaico',frase:'Formas simples que viram estampa.',m:{bg:'#1636d8',p:'#ffffff',s:'#ffb300',t:'#ff5a1f'},c:{bg:'#f6f3ea',p:'#1636d8',s:'#ffb300',t:'#ff5a1f'},e:{bg:'#0a1440',p:'#ffffff',s:'#ffb300',t:'#ff5a1f'},cena:{camisa:'c',bone:'m',estudio:'#ffc34d',sacola:'m',parede:'#f3b46a',placa:'m'}},
  {id:'linha',nome:'Linha fina',frase:'Leve, calmo, com muito respiro.',m:{bg:'#dfe9dc',p:'#123d2b'},c:{bg:'#ffffff',p:'#123d2b'},e:{bg:'#123d2b',p:'#e9f3e6'},cena:{camisa:'e',bone:'m',estudio:'#c6d6c4',sacola:'m',parede:'#a9bfa6',placa:'c'}}
 ],
 motion:[
  {id:'traco',nome:'Traço',frase:'A logo se desenha na sua frente.'},
  {id:'encaixe',nome:'Encaixe',frase:'Cada letra chega e encaixa.'},
  {id:'impacto',nome:'Impacto',frase:'Bate na tela com força.'},
  {id:'giro',nome:'Giro 3D',frase:'Ganha volume e gira.'},
  {id:'particulas',nome:'Partículas',frase:'Mil pontos viram a marca.'},
  {id:'brilho',nome:'Luz',frase:'Sai do escuro com um facho.'}
 ],
 /* oficial:true = valor que já está publicado em rizeroficial.com/identidade-visual.html
    preco:null   = aparece "a combinar" */
 pacotes:[
  {id:'vetor',nome:'Só vetorizar',para:'Sua logo é boa, o arquivo é que é ruim.',preco:'R$ 100',nota:'',prazo:'Prazo combinado no WhatsApp',itens:['A mesma logo, redesenhada à mão em vetor','Fundo transparente','Arquivos para gráfica e para internet']},
  {id:'variacoes',nome:'Vetor + variações',para:'Para usar a logo em qualquer lugar sem improviso.',preco:'R$ 150',nota:'',prazo:'Prazo combinado no WhatsApp',itens:['Tudo de “Só vetorizar”','Versão principal e símbolo','Versão em uma cor','Versões para fundo claro e escuro']},
  {id:'identidade',nome:'Identidade completa',para:'Para sair com a marca pronta.',niveis:[
    {id:'essencial',nome:'Essencial',preco:'R$ 997',nota:'no Pix ou 10x de R$ 119',prazo:'3 a 5 dias úteis',oficial:true,itens:['Símbolo e logotipo em vetor','Paleta de cores e tipografia','Manual rápido da marca em PDF','Bio e capas de destaque','Template de apresentação']},
    {id:'premium',nome:'Premium',preco:'R$ 1.797',nota:'no Pix ou 10x de R$ 215',prazo:'5 a 8 dias úteis',oficial:true,motion:true,itens:['Nome, história e tom de voz da marca','Símbolo e variações em vetor','Cores, tipografia e manual completo','Mockups de aplicação','Templates de posts, stories e apresentação','Animação da logo com IA']},
    {id:'elite',nome:'Elite',preco:'R$ 2.497',nota:'no Pix ou 12x de R$ 249',prazo:'8 a 12 dias úteis',oficial:true,motion:true,itens:['Tudo do Premium, com tipografia personalizada','Papelaria completa','Site institucional e link na bio','O que gravar e postar','Análise de mercado e concorrentes','Suporte estendido depois da entrega']}]},
  {id:'motion',nome:'Só o motion',para:'Você já tem a logo e quer ela em movimento.',preco:'R$ 200',nota:'',prazo:'Prazo combinado no WhatsApp',itens:['Logo animada no estilo que você escolheu','Para abrir vídeo, reel e apresentação','Com som, se quiser']}
 ]
};
