/*
 _Este bot foi criado pelo Rony caso vá usar_
  ⚠️ _Não retire os créditos do canal_ ⚠️
  🌐 Canal 🌐
  Rony / Spectrum : https://youtube.com/@Spectrum_bots
*/

const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion, Browsers, DisconnectReason } = require('@whiskeysockets/baileys')
const pino = require('pino')
const readline = require('readline')

const prefix = '!'
let jaPareou = false

const esperar = async (tempo) => new Promise(res => setTimeout(res, tempo))
const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
const question = (text) => new Promise((resolve) => rl.question(text, resolve))

async function ligarbot() {
  const { state, saveCreds } = await useMultiFileAuthState('./sessao')
  const { version } = await fetchLatestBaileysVersion()

  const client = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    browser: Browsers.ubuntu('Chrome'),
    printQRInTerminal: false
  })

  client.ev.on('creds.update', saveCreds)

  // 🎉 BOAS-VINDAS - FORA do messages.upsert
  client.ev.on('group-participants.update', async (atualizacao) => {
    const { id, participants, action } = atualizacao
    if (action !== 'add') return
    try {
      const grupoInfo = await client.groupMetadata(id)
      for (const pRaw of participants) {
   const participante = (typeof pRaw === 'string' ? pRaw : (pRaw.id || pRaw.lid || pRaw.pn || ''));
   if (!participante) continue;
        if (participante === client.user.id) continue
        const numero = String(participante).split('@')[0]
        await client.sendMessage(id, {
          text: `🎉 *BEM-VINDO!* 🎉\n\nOlá @${numero}! 👋\n\nSeja muito bem-vindo ao *${grupoInfo.subject}*! 🥳\n\nPor favor, respeite as regras e aproveite! ✨\n\n— 👑 REIS`,
          mentions: [participante]
        })
      }
    } catch (err) { console.log('Erro boas-vindas:', err) }
  })

  client.ev.on('messages.upsert', async ({ messages }) => {
    try {
      const infoMsg = messages[0]
      if (!infoMsg.message) return
      if (infoMsg.key.fromMe) return
      if (infoMsg.key.remoteJid == 'status@broadcast') return

      const from = infoMsg.key.remoteJid
const sender = infoMsg.key.participant || infoMsg.key.remoteJid
      const body = infoMsg.message.conversation || infoMsg.message.extendedTextMessage?.text || infoMsg.message.imageMessage?.caption || infoMsg.message.videoMessage?.caption || ''
let args = (body||'').split(' ').slice(1);
      if(!body.startsWith(prefix) && !body.toLowerCase().includes('http')) return

      const comando = body.slice(1).trim().split(/ +/).shift().toLowerCase()

      const enviar = (texto) => client.sendMessage(from, { text: texto }, { quoted: infoMsg })
      async function escrever(texto) {
        await client.sendPresenceUpdate('composing', from)
        await esperar(1000)
        client.sendMessage(from, { text: texto }, { quoted: infoMsg })
      }

  const matchP=(p,v)=>{let n=v.split('@')[0].split(':')[0]; return [p.id,p.lid,p.jid].filter(Boolean).some(x=>x.split('@')[0].split(':')[0]===n)};
// ANTILINK_ATIVO
  try{
    let isGroup=from.endsWith('@g.us');
    let txtLink=(body||'').toLowerCase();
    let temLink=txtLink.includes('http')||txtLink.includes('wa.me')||txtLink.includes('.com');
    let cfgL={}; try{cfgL=JSON.parse(require('fs').readFileSync('antilink.json','utf8'));}catch(e){}
    const msg = (typeof m !== 'undefined' ? m : messages[0]);
if(isGroup && temLink && cfgL[from]){
      let metaG=await client.groupMetadata(from);
      let eu=metaG.participants.find(p=>p.id===client.user.id);
      let botPN = String(client.user.id).split(':')[0].split('@')[0]; let botLID = String(client.user.lid||'').split(':')[0].split('@')[0]; let euG = metaG.participants.find(p=>{ let pid=String(p.id||'').split('@')[0]; let plid=String(p.lid||'').split('@')[0]; let ppn=String(p.pn||'').split('@')[0]; return pid===botPN||pid===botLID||plid===botPN||plid===botLID||ppn===botPN; }); let euAdmin = !!euG?.admin;
      let sAdmin = metaG.participants.find(p=>matchP(p, sender));
      let senderAdmin = !!sAdmin?.admin;
      console.log('DBG', {meuId: client.user.id, sender, euAchado: !!euG, euAdmin, sAchado: !!sAdmin, senderAdmin});
if(!senderAdmin && euAdmin){
        await client.sendMessage(from,{delete:{remoteJid:from,fromMe:false,id:msg.key.id,participant:sender}});
        await client.sendMessage(from,{text:'Link nao permitido! @'+sender.split('@')[0]+' removido.',mentions:[sender]});
        await client.groupParticipantsUpdate(from,[sender],'remove');
      }
    }
  }catch(e){console.log('ERRO ANTILINK',e.message);}
      switch(comando) {
  case 'antilink': { let args=(body||'').split(' ').slice(1); if(!from.endsWith('@g.us')){enviar('So em grupo!');break;} const metaA=await client.groupMetadata(from); const euA=metaA.participants.find(p=>p.id.split('@')[0].split(':')[0]===(infoMsg.key.participant||'').split('@')[0].split(':')[0]); if(!euA?.admin){enviar('❌ Só admin pode usar!'); break;}
  let c2={}; try{c2=JSON.parse(require('fs').readFileSync('antilink.json','utf8'));}catch(e){} if(args[0]==='on'){c2[from]=true;require('fs').writeFileSync('antilink.json',JSON.stringify(c2));enviar('Antilink ATIVADO!');} else if(args[0]==='off'){delete c2[from];require('fs').writeFileSync('antilink.json',JSON.stringify(c2));enviar('Antilink DESATIVADO!');} else{enviar('Use: !antilink on / off');} break; }
        case 'abrir': case 'open': {
          if (!from.endsWith('@g.us')) { enviar('❌ Só funciona em grupo!'); break }
          const meta = await client.groupMetadata(from)
          const eu = meta.participants.find(p => p.id === infoMsg.key.participant)
          if (!eu?.admin) { enviar('❌ Só admin pode usar!'); break }
          await client.groupSettingUpdate(from, 'not_announcement')
          enviar('✅ Grupo ABERTO! Todos podem mandar mensagem.')
          break
        }
        case 'fechar': case 'close': {
          if (!from.endsWith('@g.us')) { enviar('❌ Só funciona em grupo!'); break }
          const meta = await client.groupMetadata(from)
          const eu = meta.participants.find(p => p.id === infoMsg.key.participant)
          if (!eu?.admin) { enviar('❌ Só admin pode usar!'); break }
          await client.groupSettingUpdate(from, 'announcement')
          enviar('🔒 Grupo FECHADO! Só admins podem mandar mensagem.')
          break
        }
        case 'ban': case 'remover': case 'kick': {
          if (!from.endsWith('@g.us')) { enviar('❌ Só funciona em grupo!'); break }
          const meta = await client.groupMetadata(from)
          const eu = meta.participants.find(p => p.id === infoMsg.key.participant)
          if (!eu?.admin) { enviar('❌ Só admin pode usar!'); break }
          const ctx = infoMsg.message?.extendedTextMessage?.contextInfo
          const alvo = ctx?.mentionedJid?.[0] || ctx?.participant
          if (!alvo) { enviar('❌ Marca alguém! Ex: !ban @pessoa'); break }
          if (alvo === infoMsg.key.participant) { enviar('❌ Tu não pode banir tu mesmo!'); break }
          await client.groupParticipantsUpdate(from, [alvo], 'remove')
          enviar('✅ Banido!')
          break
        }
        case 'grupoinfo': case 'infogrupo': case 'grupoid': {
          if (!from.endsWith('@g.us')) { enviar('⚠️ Este comando só funciona dentro de grupos!'); break }
          try {
            const g = await client.groupMetadata(from)
            const total = g.participants.length
            const admins = g.participants.filter(p => p.admin !== null).length
            const criado = g.creation ? new Date(g.creation * 1000).toLocaleDateString('pt-BR') : 'Não disponível'
            enviar(`👑 𝗜𝗡𝗙𝗢𝗥𝗠𝗔ÇÕ𝗘𝗦 𝗗𝗢 𝗚𝗥𝗨𝗣𝗢 👑\n\n📌 Nome: ${g.subject}\n🆔 ID: ${from}\n👥 Membros: ${total}\n👑 Administradores: ${admins}\n📅 Criado em: ${criado}\n📝 Descrição: ${g.desc || 'Sem descrição'}`)
          } catch { enviar('❌ Não consegui carregar as informações.') }
          break
        }
        case 'escrever': escrever('ola, estou escrevendo como humano'); break
        case 'responda': enviar('ola'); break
        case 'menu': escrever(`👑 BOT REIS 👑\n\n✨ MENU DE COMANDOS ✨\n\n📌 | MODERAÇÃO\n➜ ${prefix}regras → Regras do grupo\n➜ ${prefix}aviso → Aviso importante\n➜ ${prefix}limpeza → Mantenha o grupo limpo\n\n📌 | SAUDAÇÕES\n➜ ${prefix}bomdia\n➜ ${prefix}boatarde\n➜ ${prefix}boanoite\n\n📌 | DIVERSÃO & ÚTEIS\n➜ ${prefix}sorte → Número da sorte\n➜ ${prefix}piada → Uma piada\n➜ ${prefix}versiculo → Palavra de Deus\n➜ ${prefix}motivacao → Força e foco\n\n📌 | GERAIS\n➜ ${prefix}menu → Mostra este menu\n➜ ${prefix}info → Sobre o bot\n➜ ${prefix}dono → Criador\n\n📌 Prefixo: ${prefix}\n👤 Criador: REIS\n⚡ Versão: 3.0.0`); break
        case 'ping': enviar(`🏓 Pong`); break
        case 'info': escrever(`👑INFO REIS👑\n🤖 Nome: REISDOURO 💛\n⚡ Versão: 2.0.0\n👨‍💻 Criador: REISDOURO7️⃣\n🧠 Linguagem: Node.js\nMELHORANDO O GRUPO`); break
        case 'dono': escrever(`👑 DONO DO BOT 👑\n👑 Nome: REIS 👑\n💻 Função: Desenvolvedor\n📞 WhatsApp: wa.me/5599984928867\n"Criador da máquina 🤖 ⚡"`); break
        case 'regras': enviar(`📋 REGRAS DO GRUPO:\n✅ Respeite todos os membros\n❌ Sem brigas ou discussões\n❌ Sem spam ou links repetidos\n❌ Proibido conteúdo inadequado\n✅ Divirta-se e colabore! 😊`); break
        case 'aviso': enviar('📢 ⚠️ AVISO IMPORTANTE: Respeitem as regras e mantenham o grupo organizado! Obrigado! 🙏'); break
        case 'limpeza': enviar('🧹 LEMBRETE: Evitem mensagens desnecessárias. Mantenham o grupo limpo! 💚'); break
        case 'bemvindo': enviar('🎉 Bem-vindo ao grupo, espero que nosso atendimento o ajude!✨'); break
        case 'grupo': enviar('SEJAM TODOS BEM VINDO, ESSE É UM GRUPO DE VENDAS E TRAMPOS'); break
        case 'bomdia': enviar('🌅 Bom dia a todos! Que Deus abençoe o dia de vocês! 🙏✨'); break
        case 'boatarde': enviar('☀️ Boa tarde! Continuem firmes e fortes! Um abraço! 💪😊'); break
        case 'boanoite': enviar('🌙 Boa noite! Que todos tenham um descanso abençoado! Até amanhã! 😴⭐'); break
        case 'obrigado': enviar('🤝 De nada! Sempre que precisar, estamos aqui! 💚'); break
        case 'parabens': enviar('🎉🎊 Parabéns! Muitas felicidades, saúde e muito sucesso! 🎂🥳'); break
        case 'forca': enviar('💪 Força! Você é capaz! Acredite nos seus sonhos e nunca desista! 🔥🚀'); break
        case 'sorte': { const num = Math.floor(Math.random()*100)+1; enviar(`🎲 Seu número da sorte hoje é: ${num} 🍀`); break }
        case 'moeda': { const lado = Math.random()<0.5?'🟡 Cara':'🔵 Coroa'; enviar(`🪙 Jogando a moeda... ${lado}!`); break }
        case 'piada': enviar('😂 Por que o livro de matemática se suicidou? Porque tinha muitos problemas! 📚🤣'); break
        case 'versiculo': enviar('📖 "Tudo posso naquele que me fortalece." — Filipenses 4:13 🙏✨'); break
        case 'motivacao': enviar('🔥 O sucesso não cai do céu. É construído com esforço, dedicação e fé! Vai lá! 💪🚀'); break
        case 'ajuda': enviar(`📌 Digite ${prefix}menu para ver todos os comandos disponíveis! Estou aqui para ajudar! 😊`); break
      }
    } catch (erro) { console.log(erro) }
  })

  client.ev.on('connection.update', async (update) => {
    const { connection, lastDisconnect, qr } = update
    if (qr && !client.authState.creds.registered && !jaPareou) {
      jaPareou = true
      const Pergunta = await question('Por Favor Me diga Seu número\n')
      const Numero = Pergunta.replace(/[^0-9]/g, '')
      try {
        let codigo = await client.requestPairingCode(Numero)
        codigo = codigo?.match(/.{1,4}/g)?.join("-") || codigo
        console.log(`Codigo de Pareamento: ${codigo}`)
      } catch(e){ console.log('Erro pareamento:', e.message) }
    }
    if (connection === 'open') console.log('✅ Bot conectado com sucesso')
    if (connection === 'close') {
      const statusCode = lastDisconnect?.error?.output?.statusCode
      console.log('❌ Conexão fechada. Código:', statusCode)
      if (statusCode !== DisconnectReason.loggedOut) {
        console.log('🔄 Reconectando...')
        setTimeout(() => ligarbot(), 5000)
      } else {
        console.log('🚪 Deslogado. Apague a pasta sessao e pareie novamente.')
      }
    }
  })
}
ligarbot()