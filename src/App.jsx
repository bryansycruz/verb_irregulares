import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, PenTool, MessageSquare, Volume2, ArrowRight, ArrowLeft, Check, X, ChevronLeft, Trophy, RotateCcw, Lightbulb, Zap, HelpCircle, Settings2, Play, Compass, Info, Filter } from 'lucide-react';

// --- BASE DE DATOS COMPLETA: 120 IRREGULARES + 32 REGULARES ---
const verbGroups = [
  // --- IRREGULARES ---
  {
    id: 'group1', type: 'irregular', title: 'Grupo 1: Sin cambios', description: 'Verbos que son iguales en sus tres formas.', color: 'bg-blue-100 text-blue-800 border-blue-200',
    verbs: [
      { inf: 'cost', past: 'cost', part: 'cost', es: 'costar', esPast: 'costó', esPart: 'costado', emoji: '💰', tip: 'Costo fijo: ¡nunca cambia en ningún tiempo!', examples: ['The new laptop cost a lot of money.', 'It cost me five dollars.', 'How much did the ticket cost?'] },
      { inf: 'cut', past: 'cut', part: 'cut', es: 'cortar', esPast: 'cortó', esPart: 'cortado', emoji: '✂️', tip: 'Corte rápido: siempre se queda igual (cut, cut, cut).', examples: ['She cut the paper with scissors.', 'He accidentally cut his finger.', 'They cut the company budget.'] },
      { inf: 'hit', past: 'hit', part: 'hit', es: 'golpear', esPast: 'golpeó', esPart: 'golpeado', emoji: '🥊', tip: 'Un golpe seco no cambia (hit, hit, hit).', examples: ['He hit the baseball over the fence.', 'The car hit a tree.', 'Don\'t hit your brother!'] },
      { inf: 'let', past: 'let', part: 'let', es: 'dejar / permitir', esPast: 'dejó / permitió', esPart: 'dejado / permitido', emoji: '🚪', tip: 'Déjalo ser ("Let it be"). Nunca lo cambies.', examples: ['Please let me go to the party.', 'My parents didn\'t let me watch TV.', 'Let her finish her sentence.'] },
      { inf: 'put', past: 'put', part: 'put', es: 'poner', esPast: 'puso', esPart: 'puesto', emoji: '📥', tip: 'Ponlo ahí y no lo toques: put, put, put.', examples: ['I put the keys on the kitchen table.', 'Where did you put my phone?', 'Put your jacket on, it is cold.'] },
      { inf: 'read', past: 'read', part: 'read', es: 'leer', esPast: 'leyó', esPart: 'leído', emoji: '📖', tip: 'Se escribe igual, pero en pasado se lee como el color "red" (rojo).', examples: ['I read a great book last night.', 'She reads the newspaper every day.', 'Have you read this article?'], note: 'Se pronuncia "red" en pasado y participio' },
      { inf: 'set', past: 'set', part: 'set', es: 'establecer / colocar', esPast: 'estableció', esPart: 'establecido', emoji: '⚙️', tip: 'Un "set" completo: no cambia.', examples: ['He set the alarm for 6 AM.', 'They set a new world record.', 'The sun has set.'] },
      { inf: 'shut', past: 'shut', part: 'shut', es: 'cerrar', esPast: 'cerró', esPart: 'cerrado', emoji: '🤐', tip: 'Cierra fuerte: no cambia la U.', examples: ['Shut the door, please.', 'He shut his eyes tightly.', 'The store is shut on Sundays.'] },
      { inf: 'hurt', past: 'hurt', part: 'hurt', es: 'herir / doler', esPast: 'hirió / dolió', esPart: 'herido / dolido', emoji: '🤕', tip: 'El dolor no cambia: hurt, hurt, hurt.', examples: ['My back hurts today.', 'He fell and hurt his knee.', 'No one was hurt in the accident.'] },
      { inf: 'split', past: 'split', part: 'split', es: 'dividir / separar', esPast: 'dividió', esPart: 'dividido', emoji: '🍕', tip: 'La división es equitativa: no cambia.', examples: ['We split the bill.', 'They split up last year.', 'The road splits here.'] },
      { inf: 'spread', past: 'spread', part: 'spread', es: 'esparcir / untar', esPast: 'esparció', esPart: 'esparcido', emoji: '🧈', tip: 'Se esparce igual por todos lados: spread.', examples: ['Spread the butter on the bread.', 'The news spread quickly.', 'The fire has spread.'] },
      { inf: 'upset', past: 'upset', part: 'upset', es: 'disgustar / alterar', esPast: 'disgustó', esPart: 'disgustado', emoji: '😠', tip: 'Termina en SET, así que sigue la regla de no cambiar.', examples: ['Don\'t upset your mother.', 'The news upset me.', 'She is visibly upset.'] }
    ]
  },
  {
    id: 'group2', type: 'irregular', title: 'Grupo 2: Vocal I - A - U', description: 'Cambian la vocal en cada tiempo.', color: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    verbs: [
      { inf: 'begin', past: 'began', part: 'begun', es: 'empezar', esPast: 'empezó', esPart: 'empezado', emoji: '🏁', tip: 'Sigue el ritmo de las vocales I-A-U.', examples: ['The movie began ten minutes ago.', 'I will begin working on Monday.', 'It has begun to rain.'] },
      { inf: 'drink', past: 'drank', part: 'drunk', es: 'beber', esPast: 'bebió', esPart: 'bebido', emoji: '🥤', tip: 'Sigue el ritmo I-A-U (Drink, Drank, Drunk).', examples: ['She drank a whole glass of water.', 'I don\'t drink coffee.', 'He has drunk three sodas today.'] },
      { inf: 'ring', past: 'rang', part: 'rung', es: 'sonar / llamar', esPast: 'sonó / llamó', esPart: 'sonado / llamado', emoji: '🔔', tip: 'Suena como I-A-U (Ring, Rang, Rung).', examples: ['The alarm rang at 6 AM.', 'Someone is ringing the bell.', 'Has the phone rung yet?'] },
      { inf: 'sing', past: 'sang', part: 'sung', es: 'cantar', esPast: 'cantó', esPart: 'cantado', emoji: '🎤', tip: 'Canta con el patrón I-A-U.', examples: ['They sang beautifully at the concert.', 'I love to sing in the shower.', 'She has sung in many choirs.'] },
      { inf: 'swim', past: 'swam', part: 'swum', es: 'nadar', esPast: 'nadó', esPart: 'nadado', emoji: '🏊‍♂️', tip: 'Nada por las vocales I-A-U.', examples: ['We swam in the ocean yesterday.', 'I swim twice a week.', 'He had never swum in a lake before.'] },
      { inf: 'sink', past: 'sank', part: 'sunk', es: 'hundirse', esPast: 'se hundió', esPart: 'hundido', emoji: '⚓', tip: 'Se hunde siguiendo I-A-U (sink, sank, sunk).', examples: ['The ship sank quickly.', 'Wood does not sink.', 'The boat has sunk.'] },
      { inf: 'shrink', past: 'shrank', part: 'shrunk', es: 'encoger', esPast: 'encogió', esPart: 'encogido', emoji: '👕', tip: 'Encoge siguiendo I-A-U (shrink, shrank, shrunk).', examples: ['My sweater shrank in the wash.', 'Don\'t shrink away from challenges.', 'The market has shrunk.'] },
      { inf: 'spring', past: 'sprang', part: 'sprung', es: 'saltar / brotar', esPast: 'saltó / brotó', esPart: 'saltado / brotado', emoji: '🌱', tip: 'Brota con el patrón I-A-U.', examples: ['The cat sprang onto the table.', 'Flowers spring up in May.', 'A new issue has sprung up.'] }
    ]
  },
  {
    id: 'group3', type: 'irregular', title: 'Grupo 3: Terminación -ought / -aught', description: 'El pasado y participio terminan igual.', color: 'bg-amber-100 text-amber-800 border-amber-200',
    verbs: [
      { inf: 'bring', past: 'brought', part: 'brought', es: 'traer', esPast: 'trajo', esPart: 'traído', emoji: '🤲', tip: 'Trae la O: Termina en -ought.', examples: ['He brought some snacks for the trip.', 'Can you bring me a glass of water?', 'I have brought my laptop.'] },
      { inf: 'buy', past: 'bought', part: 'bought', es: 'comprar', esPast: 'compró', esPart: 'comprado', emoji: '🛍️', tip: 'Compra con O: Termina en -ought.', examples: ['They bought a new house last year.', 'I want to buy a new car.', 'She has bought too many shoes.'] },
      { inf: 'catch', past: 'caught', part: 'caught', es: 'atrapar', esPast: 'atrapó', esPart: 'atrapado', emoji: '⚾', tip: 'Atrapa la A: Usa la terminación -aught.', examples: ['The dog caught the frisbee.', 'I need to catch the next train.', 'He caught a cold.'] },
      { inf: 'fight', past: 'fought', part: 'fought', es: 'pelear', esPast: 'peleó', esPart: 'peleado', emoji: '🤼', tip: 'Pelea con O: Termina en -ought.', examples: ['The soldiers fought bravely.', 'Don\'t fight with your sister.', 'They have fought for their rights.'] },
      { inf: 'teach', past: 'taught', part: 'taught', es: 'enseñar', esPast: 'enseñó', esPart: 'enseñado', emoji: '👨‍🏫', tip: 'Enseña con A: Usa la terminación -aught.', examples: ['My mother taught me how to cook.', 'He teaches English at the university.', 'I was taught to be polite.'] },
      { inf: 'think', past: 'thought', part: 'thought', es: 'pensar', esPast: 'pensó', esPart: 'pensado', emoji: '💭', tip: 'Piensa con O: Termina en -ought.', examples: ['I thought you were coming with us.', 'What do you think about this?', 'I have thought about it carefully.'] },
      { inf: 'seek', past: 'sought', part: 'sought', es: 'buscar', esPast: 'buscó', esPart: 'buscado', emoji: '🕵️', tip: 'Busca la O y termina en -ought.', examples: ['He sought help from a professional.', 'They are seeking a new manager.', 'The solution was sought by everyone.'] }
    ]
  },
  {
    id: 'group4', type: 'irregular', title: 'Grupo 4: Terminación -ew / -own', description: 'Patrón muy común en verbos de acción.', color: 'bg-purple-100 text-purple-800 border-purple-200',
    verbs: [
      { inf: 'blow', past: 'blew', part: 'blown', es: 'soplar', esPast: 'sopló', esPart: 'soplado', emoji: '🌬️', tip: 'Sopla la O y cámbiala por E (blew).', examples: ['The wind blew the leaves away.', 'Blow out the candles!', 'The roof was blown off in the storm.'] },
      { inf: 'draw', past: 'drew', part: 'drawn', es: 'dibujar', esPast: 'dibujó', esPart: 'dibujado', emoji: '🎨', tip: 'Cambia la A por E: draw -> drew.', examples: ['She drew a beautiful portrait.', 'I like to draw in my free time.', 'He has drawn a map for us.'] },
      { inf: 'fly', past: 'flew', part: 'flown', es: 'volar', esPast: 'voló', esPart: 'volado', emoji: '✈️', tip: 'Vuela la Y por una E: fly -> flew.', examples: ['We flew to Paris for our honeymoon.', 'Birds fly south in the winter.', 'I have never flown in a helicopter.'] },
      { inf: 'grow', past: 'grew', part: 'grown', es: 'crecer / cultivar', esPast: 'creció / cultivó', esPart: 'crecido / cultivado', emoji: '🌱', tip: 'Crece de O a E: grow -> grew.', examples: ['The plants grew very fast this spring.', 'Children grow so quickly.', 'She has grown a lot this year.'] },
      { inf: 'know', past: 'knew', part: 'known', es: 'saber / conocer', esPast: 'supo / conoció', esPart: 'sabido / conocido', emoji: '🧠', tip: 'Saber es cambiar la O por E: know -> knew.', examples: ['I knew the answer to the question.', 'Do you know him?', 'I have known her for ten years.'] },
      { inf: 'throw', past: 'threw', part: 'thrown', es: 'lanzar', esPast: 'lanzó', esPart: 'lanzado', emoji: '🎯', tip: 'Lanza la O por una E: throw -> threw.', examples: ['He threw the ball to his friend.', 'Throw it away, it is broken.', 'She has thrown away the old papers.'] }
    ]
  },
  {
    id: 'group5', type: 'irregular', title: 'Grupo 5: Participio en -en', description: 'El participio siempre termina en "en".', color: 'bg-rose-100 text-rose-800 border-rose-200',
    verbs: [
      { inf: 'bite', past: 'bit', part: 'bitten', es: 'morder', esPast: 'mordió', esPart: 'mordido', emoji: '🦷', tip: 'Muerde y duplica la T al final: bitten.', examples: ['The dog bit the stranger.', 'Does your dog bite?', 'I was bitten by a mosquito.'] },
      { inf: 'break', past: 'broke', part: 'broken', es: 'romper', esPast: 'rompió', esPart: 'roto', emoji: '💔', tip: 'Rómpelo y añade -EN: broken.', examples: ['He accidentally broke the window.', 'Don\'t break my heart.', 'My phone is broken.'] },
      { inf: 'choose', past: 'chose', part: 'chosen', es: 'elegir', esPast: 'eligió', esPart: 'elegido', emoji: '👈', tip: 'Pierde una O en pasado: choose -> chose.', examples: ['She chose the red dress for the party.', 'You must choose a side.', 'I have chosen my career path.'] },
      { inf: 'eat', past: 'ate', part: 'eaten', es: 'comer', esPast: 'comió', esPart: 'comido', emoji: '🍽️', tip: 'Mezcla las letras en pasado (ate) y añade -EN.', examples: ['We ate pizza for dinner yesterday.', 'What did you eat?', 'I haven\'t eaten anything yet.'] },
      { inf: 'fall', past: 'fell', part: 'fallen', es: 'caer', esPast: 'cayó', esPart: 'caído', emoji: '🍂', tip: 'Cambia la A por E al caer: fall -> fell.', examples: ['The apple fell from the tree.', 'Be careful not to fall.', 'He has fallen asleep.'] },
      { inf: 'hide', past: 'hid', part: 'hidden', es: 'esconder', esPast: 'escondió', esPart: 'escondido', emoji: '🙈', tip: 'Esconde la E en el pasado: hide -> hid.', examples: ['The kids hid behind the couch.', 'Where did you hide the money?', 'The treasure is hidden in the cave.'] },
      { inf: 'give', past: 'gave', part: 'given', es: 'dar', esPast: 'dio', esPart: 'dado', emoji: '🎁', tip: 'Da una A en pasado: give -> gave.', examples: ['She gave me a nice present.', 'Give me a second.', 'I have given him my word.'] },
      { inf: 'forgive', past: 'forgave', part: 'forgiven', es: 'perdonar', esPast: 'perdonó', esPart: 'perdonado', emoji: '🤝', tip: 'Igual que give, con A en pasado.', examples: ['I forgave him for his mistake.', 'Please forgive me.', 'He is forgiven.'] },
      { inf: 'drive', past: 'drove', part: 'driven', es: 'conducir', esPast: 'condujo', esPart: 'conducido', emoji: '🚗', tip: 'Conduce la O, termina en EN.', examples: ['I drove to work today.', 'She drives too fast.', 'I have never driven a truck.'] },
      { inf: 'ride', past: 'rode', part: 'ridden', es: 'montar', esPast: 'montó', esPart: 'montado', emoji: '🚲', tip: 'Monta la O, doble D al final.', examples: ['He rode his bike to the park.', 'I like to ride horses.', 'Have you ever ridden a camel?'] },
      { inf: 'beat', past: 'beat', part: 'beaten', es: 'derrotar / latir', esPast: 'derrotó / latió', esPart: 'derrotado', emoji: '🥁', tip: 'El pasado es igual, pero el participio termina en EN.', examples: ['Our team beat the champions.', 'My heart beats fast.', 'He was badly beaten.'] },
      { inf: 'shake', past: 'shook', part: 'shaken', es: 'sacudir', esPast: 'sacudió', esPart: 'sacudido', emoji: '🫨', tip: 'Sacude la doble O en pasado y termina en EN.', examples: ['They shook hands.', 'Don\'t shake the bottle.', 'I was shaken by the earthquake.'] },
      { inf: 'mistake', past: 'mistook', part: 'mistaken', es: 'equivocarse', esPast: 'se equivocó', esPart: 'equivocado', emoji: '❌', tip: 'Misma regla que "take", solo añade mis-.', examples: ['I mistook you for someone else.', 'It is easy to make a mistake.', 'You are completely mistaken.'] },
      { inf: 'forbid', past: 'forbade', part: 'forbidden', es: 'prohibir', esPast: 'prohibió', esPart: 'prohibido', emoji: '🚫', tip: 'Participio famoso en EN: forbidden.', examples: ['They forbade us to leave.', 'Smoking is forbidden here.', 'I forbid you to go.'] },
      { inf: 'take', past: 'took', part: 'taken', es: 'tomar / llevar', esPast: 'tomó', esPart: 'tomado', emoji: '✋', tip: 'Toma la doble O en pasado y termina en EN: taken.', examples: ['She took the bus to work.', 'Take your time.', 'Have you taken your medicine?'] },
      { inf: 'overtake', past: 'overtook', part: 'overtaken', es: 'adelantar / superar', esPast: 'adelantó', esPart: 'superado', emoji: '🏎️', tip: 'Mismo patrón que take: overtook, overtaken.', examples: ['The car overtook us on the highway.', 'Don\'t overtake on a curve.', 'She has been overtaken by emotion.'] }
    ]
  },
  {
    id: 'group6', type: 'irregular', title: 'Grupo 6: Los "Mutantes"', description: 'Verbos esenciales de uso diario que cambian mucho.', color: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    verbs: [
      { inf: 'be', past: 'was/were', part: 'been', es: 'ser / estar', esPast: 'fue / estuvo', esPart: 'sido / estado', emoji: '🎭', tip: 'El rey de los irregulares: cambia en todo.', examples: ['I was at home yesterday.', 'They were very happy.', 'She has been to London twice.'] },
      { inf: 'do', past: 'did', part: 'done', es: 'hacer', esPast: 'hizo', esPart: 'hecho', emoji: '✅', tip: 'Hazlo fácil, cambia vocales: do, did, done.', examples: ['I did my homework last night.', 'What do you want to do?', 'Well done!'] },
      { inf: 'go', past: 'went', part: 'gone', es: 'ir', esPast: 'fue', esPart: 'ido', emoji: '🚀', tip: 'En pasado se va muy lejos y cambia a "went".', examples: ['They went to the beach on Sunday.', 'Let\'s go to the park.', 'He has gone to the store.'] },
      { inf: 'come', past: 'came', part: 'come', es: 'venir', esPast: 'vino', esPart: 'venido', emoji: '🚶‍♂️', tip: 'Viene con A (came) y regresa a la O (come).', examples: ['She came to the office early today.', 'Please come here.', 'They have come a long way.'] },
      { inf: 'become', past: 'became', part: 'become', es: 'convertirse', esPast: 'se convirtió', esPart: 'convertido', emoji: '🦋', tip: 'Sigue la misma regla que "come".', examples: ['He became a doctor.', 'The caterpillar became a butterfly.', 'She has become very successful.'] },
      { inf: 'make', past: 'made', part: 'made', es: 'hacer / fabricar', esPast: 'hizo / fabricó', esPart: 'hecho', emoji: '🔨', tip: 'Fabrica reemplazando la K con una D: made.', examples: ['He made a chocolate cake for her birthday.', 'Make sure you lock the door.', 'This car was made in Japan.'] },
      { inf: 'have', past: 'had', part: 'had', es: 'tener', esPast: 'tuvo', esPart: 'tenido', emoji: '🙌', tip: 'Tenlo muy simple, solo usa D: had, had.', examples: ['We had a great time at the festival.', 'I have a new idea.', 'She has had a busy day.'] }
    ]
  },
  {
    id: 'group7', type: 'irregular', title: 'Grupo 7: Terminación en -T', description: 'La D final cambia a T, o terminan en T.', color: 'bg-cyan-100 text-cyan-800 border-cyan-200',
    verbs: [
      { inf: 'build', past: 'built', part: 'built', es: 'construir', esPast: 'construyó', esPart: 'construido', emoji: '🏗️', tip: 'Construye cambiando la D por T: built.', examples: ['They built a new bridge in the city.', 'We need to build a better system.', 'Rome wasn\'t built in a day.'] },
      { inf: 'send', past: 'sent', part: 'sent', es: 'enviar', esPast: 'envió', esPart: 'enviado', emoji: '📨', tip: 'Envía cambiando la D por T al final: sent.', examples: ['I sent an email to my boss.', 'Send me the details.', 'The package was sent yesterday.'] },
      { inf: 'spend', past: 'spent', part: 'spent', es: 'gastar / pasar tiempo', esPast: 'gastó', esPart: 'gastado', emoji: '💸', tip: 'Gasta la D y cámbiala por T: spent.', examples: ['She spent all her money on clothes.', 'I spend a lot of time reading.', 'We have spent too much today.'] },
      { inf: 'feel', past: 'felt', part: 'felt', es: 'sentir', esPast: 'sintió', esPart: 'sentido', emoji: '❤️', tip: 'Siente menos E y añade T: felt.', examples: ['I felt very tired after the workout.', 'How do you feel?', 'She has felt sick all week.'] },
      { inf: 'keep', past: 'kept', part: 'kept', es: 'mantener / guardar', esPast: 'mantuvo', esPart: 'mantenido', emoji: '🔒', tip: 'Guarda menos E y añade T: kept.', examples: ['He kept the secret from everyone.', 'Keep the change.', 'I have kept this letter for years.'] },
      { inf: 'sleep', past: 'slept', part: 'slept', es: 'dormir', esPast: 'durmió', esPart: 'dormido', emoji: '😴', tip: 'Duerme menos E y añade T: slept.', examples: ['We slept for eight hours straight.', 'I need to sleep more.', 'He hasn\'t slept well lately.'] },
      { inf: 'bend', past: 'bent', part: 'bent', es: 'doblar', esPast: 'dobló', esPart: 'doblado', emoji: '🪃', tip: 'Dobla la D en T: bend -> bent.', examples: ['He bent the metal pipe.', 'Bend your knees.', 'The tree was bent by the wind.'] },
      { inf: 'lend', past: 'lent', part: 'lent', es: 'prestar', esPast: 'prestó', esPart: 'prestado', emoji: '🤝', tip: 'Presta la D por la T: lend -> lent.', examples: ['She lent me her car.', 'Can you lend me a pen?', 'I have lent him money before.'] },
      { inf: 'mean', past: 'meant', part: 'meant', es: 'significar', esPast: 'significó', esPart: 'significado', emoji: '🤔', tip: 'Añade la T, pero pronuncia con E corta (ment).', examples: ['What does this word mean?', 'I didn\'t mean to hurt you.', 'It was meant to be a surprise.'] },
      { inf: 'sweep', past: 'swept', part: 'swept', es: 'barrer', esPast: 'barrió', esPart: 'barrido', emoji: '🧹', tip: 'Barre una E y pon una T: sweep -> swept.', examples: ['She swept the floor yesterday.', 'I need to sweep the porch.', 'The leaves were swept away.'] },
      { inf: 'weep', past: 'wept', part: 'wept', es: 'llorar', esPast: 'lloró', esPart: 'llorado', emoji: '😭', tip: 'Llora una E y pon una T: weep -> wept.', examples: ['He wept when he heard the news.', 'She began to weep bitterly.', 'They have wept for their loss.'] },
      { inf: 'deal', past: 'dealt', part: 'dealt', es: 'lidiar / tratar', esPast: 'lidió', esPart: 'lidiado', emoji: '🗂️', tip: 'Lidia añadiendo una T al final: deal -> dealt.', examples: ['She dealt with the angry customer.', 'How do you deal with stress?', 'I have dealt with this before.'] },
      { inf: 'leave', past: 'left', part: 'left', es: 'salir / dejar', esPast: 'salió / dejó', esPart: 'salido / dejado', emoji: '🚪🏃‍♂️', tip: 'Sal rápido, quita vocales y pon T: left.', examples: ['They left the party very early.', 'What time do you leave work?', 'The train has just left the station.'] }
    ]
  },
  {
    id: 'group8', type: 'irregular', title: 'Grupo 8: Sonidos -aid / -old', description: 'Cambian Y por I, y E por O.', color: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-200',
    verbs: [
      { inf: 'pay', past: 'paid', part: 'paid', es: 'pagar', esPast: 'pagó', esPart: 'pagado', emoji: '💳', tip: 'Para pagar, cambia la Y por I latina: paid.', examples: ['He paid the dinner bill.', 'Can I pay with credit card?', 'The invoice has been paid.'] },
      { inf: 'say', past: 'said', part: 'said', es: 'decir', esPast: 'dijo', esPart: 'dicho', emoji: '🗣️', tip: 'Al decir algo, cambia la Y por I latina: said.', examples: ['She said she would call me later.', 'What did you say?', 'As I have said before...'] },
      { inf: 'lay', past: 'laid', part: 'laid', es: 'poner / recostar', esPast: 'puso / recostó', esPart: 'puesto / recostado', emoji: '🛏️', tip: 'Para recostar, cambia la Y por I latina: laid.', examples: ['He laid the baby gently on the bed.', 'Lay the books on the table.', 'The bird has laid three eggs.'] },
      { inf: 'sell', past: 'sold', part: 'sold', es: 'vender', esPast: 'vendió', esPart: 'vendido', emoji: '🏷️', tip: 'Para vender, cambia la E por O: sold.', examples: ['They sold their old car online.', 'We sell fresh vegetables.', 'The house was sold quickly.'] },
      { inf: 'tell', past: 'told', part: 'told', es: 'contar / decir', esPast: 'contó / dijo', esPart: 'contado / dicho', emoji: '💬', tip: 'Al contar algo, cambia la E por O: told.', examples: ['She told me a very funny story.', 'Tell me the truth.', 'I was told to wait here.'] },
      { inf: 'stand', past: 'stood', part: 'stood', es: 'estar de pie', esPast: 'se paró', esPart: 'estado de pie', emoji: '🧍‍♂️', tip: 'Párate en la doble O: stand -> stood.', examples: ['He stood by the window looking out.', 'Stand up when your name is called.', 'I stood waiting in the rain.'] },
      { inf: 'understand', past: 'understood', part: 'understood', es: 'entender', esPast: 'entendió', esPart: 'entendido', emoji: '💡', tip: 'Sigue la regla de stand: understood.', examples: ['Finally, I understood the math lesson.', 'I don\'t understand this word.', 'Am I making myself understood?'] }
    ]
  },
  {
    id: 'group9', type: 'irregular', title: 'Grupo 9: Fuerte sonido "O"', description: 'La vocal principal cambia a "O" en el pasado.', color: 'bg-teal-100 text-teal-800 border-teal-200',
    verbs: [
      { inf: 'get', past: 'got', part: 'gotten', es: 'obtener / conseguir', esPast: 'obtuvo', esPart: 'obtenido', emoji: '🎁', tip: 'Consigue la O: get -> got.', examples: ['I got a new job yesterday.', 'Did you get my message?', 'She has gotten much better at tennis.'], note: 'En UK participio es "got"' },
      { inf: 'forget', past: 'forgot', part: 'forgotten', es: 'olvidar', esPast: 'olvidó', esPart: 'olvidado', emoji: '🤷‍♂️', tip: 'Se conjuga exactamente igual que "get": forgot.', examples: ['I completely forgot your birthday!', 'Don\'t forget your umbrella.', 'I had forgotten how beautiful this city is.'] },
      { inf: 'find', past: 'found', part: 'found', es: 'encontrar', esPast: 'encontró', esPart: 'encontrado', emoji: '🔍', tip: 'Encuentra el "ound": find -> found.', examples: ['I found my lost keys under the sofa.', 'I need to find a new apartment.', 'They haven\'t found a solution yet.'] },
      { inf: 'lose', past: 'lost', part: 'lost', es: 'perder', esPast: 'perdió', esPart: 'perdido', emoji: '📉', tip: 'Pierde la E y añade T: lose -> lost.', examples: ['He lost his wallet at the mall.', 'Don\'t lose your ticket.', 'I have lost my mind!'] },
      { inf: 'shoot', past: 'shot', part: 'shot', es: 'disparar', esPast: 'disparó', esPart: 'disparado', emoji: '🔫', tip: 'Al disparar, pierde una O: shoot -> shot.', examples: ['The photographer shot an amazing picture.', 'Don\'t shoot!', 'The scene was shot in London.'] },
      { inf: 'hold', past: 'held', part: 'held', es: 'sostener', esPast: 'sostuvo', esPart: 'sostenido', emoji: '🤲', tip: 'Sostén la E en lugar de la O: hold -> held.', examples: ['She held the baby in her arms.', 'Hold my bag, please.', 'The election was held yesterday.'] },
      { inf: 'shine', past: 'shone', part: 'shone', es: 'brillar', esPast: 'brilló', esPart: 'brillado', emoji: '✨', tip: 'Brilla cambiando la I por la O: shine -> shone.', examples: ['The sun shone brightly.', 'Her eyes shine when she smiles.', 'He hasn\'t shone in his new job.'] },
      { inf: 'bind', past: 'bound', part: 'bound', es: 'atar / unir', esPast: 'ató', esPart: 'atado', emoji: '🔗', tip: 'Ata usando el sonido "ound" (como find/found).', examples: ['They bound his hands together.', 'The agreement binds both parties.', 'We are bound by the rules.'] },
      { inf: 'grind', past: 'ground', part: 'ground', es: 'moler', esPast: 'molió', esPart: 'molido', emoji: '☕', tip: 'Muele usando el sonido "ound".', examples: ['He ground the coffee beans.', 'Grind the spices finely.', 'The meat is freshly ground.'] },
      { inf: 'wind', past: 'wound', part: 'wound', es: 'enrollar', esPast: 'enrolló', esPart: 'enrollado', emoji: '🧶', tip: 'Enrolla con el sonido "ound".', examples: ['She wound the scarf around her neck.', 'Wind the clock before you sleep.', 'The road wound through the mountains.'] },
      { inf: 'slide', past: 'slid', part: 'slid', es: 'deslizar', esPast: 'deslizó', esPart: 'deslizado', emoji: '🛝', tip: 'Desliza quitando la E: slide -> slid.', examples: ['He slid on the ice.', 'Slide the door to open it.', 'The book slid off the table.'] }
    ]
  },
  {
    id: 'group10', type: 'irregular', title: 'Grupo 10: Fuerte sonido "U"', description: 'El pasado se forma con un sonido de "U" corta.', color: 'bg-lime-100 text-lime-800 border-lime-200',
    verbs: [
      { inf: 'dig', past: 'dug', part: 'dug', es: 'cavar', esPast: 'cavó', esPart: 'cavado', emoji: '⛏️', tip: 'Cava con la U: dig -> dug.', examples: ['The dog dug a hole in the garden.', 'We need to dig deeper.', 'They have dug a well.'] },
      { inf: 'hang', past: 'hung', part: 'hung', es: 'colgar', esPast: 'colgó', esPart: 'colgado', emoji: '🧥', tip: 'Cuelga con la U: hang -> hung.', examples: ['He hung his coat by the door.', 'Hang the picture on this wall.', 'The painting has hung there for years.'] },
      { inf: 'stick', past: 'stuck', part: 'stuck', es: 'pegar / atascar', esPast: 'pegó', esPart: 'pegado', emoji: '🩹', tip: 'Pégate a la U: stick -> stuck.', examples: ['The car got stuck in the mud.', 'Stick this note on the fridge.', 'The song is stuck in my head.'] },
      { inf: 'strike', past: 'struck', part: 'struck', es: 'golpear', esPast: 'golpeó', esPart: 'golpeado', emoji: '⚡', tip: 'Golpea fuerte con la U: strike -> struck.', examples: ['Lightning struck the old tree.', 'The workers decided to strike.', 'The clock struck midnight.'] },
      { inf: 'spin', past: 'spun', part: 'spun', es: 'girar', esPast: 'giró', esPart: 'girado', emoji: '🌀', tip: 'Gira hacia la U: spin -> spun.', examples: ['She spun around and got dizzy.', 'Spin the wheel to win a prize!', 'The spider has spun a web.'] },
      { inf: 'sting', past: 'stung', part: 'stung', es: 'picar (insecto)', esPast: 'picó', esPart: 'picado', emoji: '🐝', tip: 'Te pica la U: sting -> stung.', examples: ['A bee stung me on the arm.', 'Does it sting?', 'I was stung by a jellyfish.'] },
      { inf: 'swing', past: 'swung', part: 'swung', es: 'balancearse', esPast: 'se balanceó', esPart: 'balanceado', emoji: '🐒', tip: 'Balancéate a la U: swing -> swung.', examples: ['The monkey swung from tree to tree.', 'Swing the bat hard.', 'They have swung the vote in their favor.'] }
    ]
  },
  {
    id: 'group11', type: 'irregular', title: 'Grupo 11: Comunicación', description: 'Verbos para expresarte y percibir.', color: 'bg-sky-100 text-sky-800 border-sky-200',
    verbs: [
      { inf: 'speak', past: 'spoke', part: 'spoken', es: 'hablar', esPast: 'habló', esPart: 'hablado', emoji: '🗣️', tip: 'Habla con la O y termina en EN.', examples: ['She spoke to the manager about the issue.', 'Do you speak Spanish?', 'I haven\'t spoken to him yet.'] },
      { inf: 'write', past: 'wrote', part: 'written', es: 'escribir', esPast: 'escribió', esPart: 'escrito', emoji: '✍️', tip: 'Escribe con O y doble T en participio.', examples: ['He wrote a romantic letter.', 'Please write your name here.', 'The book was written in 1990.'] },
      { inf: 'hear', past: 'heard', part: 'heard', es: 'oír', esPast: 'oyó', esPart: 'oído', emoji: '👂', tip: 'Solo añade una D. Ojo, no es regular (no es "heared").', examples: ['I heard a strange noise outside.', 'Can you hear the music?', 'Have you heard the news?'] },
      { inf: 'see', past: 'saw', part: 'seen', es: 'ver', esPast: 'vio', esPart: 'visto', emoji: '👁️', tip: 'Viste una A en el pasado: see -> saw.', examples: ['I saw a shooting star in the sky.', 'I want to see that movie.', 'Have you seen my glasses?'] },
      { inf: 'meet', past: 'met', part: 'met', es: 'conocer / reunirse', esPast: 'conoció', esPart: 'conocido', emoji: '🤝', tip: 'Conoce a alguien y quita una E: meet -> met.', examples: ['We met at the coffee shop downtown.', 'Nice to meet you.', 'Have you ever met a celebrity?'] },
      { inf: 'show', past: 'showed', part: 'shown', es: 'mostrar', esPast: 'mostró', esPart: 'mostrado', emoji: '📺', tip: 'Pasado regular, pero participio irregular en N.', examples: ['He showed me his new car.', 'Show me the way.', 'The data has shown an increase.'] }
    ]
  },
  {
    id: 'group12', type: 'irregular', title: 'Grupo 12: Los Cortos (CVC)', description: 'Consonante-Vocal-Consonante de engañosa conjugación.', color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    verbs: [
      { inf: 'run', past: 'ran', part: 'run', es: 'correr', esPast: 'corrió', esPart: 'corrido', emoji: '🏃‍♂️', tip: 'Corre con la A y vuelve a la U: run -> ran -> run.', examples: ['He ran five miles this morning.', 'Don\'t run in the hallways.', 'I have run out of ideas.'] },
      { inf: 'win', past: 'won', part: 'won', es: 'ganar', esPast: 'ganó', esPart: 'ganado', emoji: '🏆', tip: 'Gana la O (pronunciado igual que "one" = 1).', examples: ['Our team won the championship match.', 'You can\'t win every time.', 'He has won many awards.'] },
      { inf: 'sit', past: 'sat', part: 'sat', es: 'sentarse', esPast: 'se sentó', esPart: 'sentado', emoji: '🪑', tip: 'Siéntate usando la A: sit -> sat.', examples: ['She sat on the comfortable sofa.', 'Please, sit down.', 'We sat there for hours.'] },
      { inf: 'fit', past: 'fit', part: 'fit', es: 'encajar / quedar bien', esPast: 'quedó bien', esPart: 'quedado bien', emoji: '🧩', tip: 'Si encaja bien, no lo cambies (fit, fit, fit).', examples: ['These shoes don\'t fit me.', 'The key fit perfectly in the lock.', 'He hasn\'t fit in with the group.'] },
      { inf: 'quit', past: 'quit', part: 'quit', es: 'renunciar / dejar', esPast: 'renunció', esPart: 'renunciado', emoji: '🚪', tip: 'Si renuncias, dejas todo igual (quit, quit, quit).', examples: ['He quit his job yesterday.', 'I want to quit smoking.', 'She has quit the team.'] },
      { inf: 'light', past: 'lit', part: 'lit', es: 'encender', esPast: 'encendió', esPart: 'encendido', emoji: '💡', tip: 'Enciende quitando la "gh": light -> lit.', examples: ['He lit a candle in the dark.', 'Light the fire, please.', 'The room was brightly lit.'] }
    ]
  },
  {
    id: 'group13', type: 'irregular', title: 'Grupo 13: Verbos Mutantes (O - EN)', description: 'El pasado usa "o" y el participio añade "-en".', color: 'bg-pink-100 text-pink-800 border-pink-200',
    verbs: [
      { inf: 'steal', past: 'stole', part: 'stolen', es: 'robar', esPast: 'robó', esPart: 'robado', emoji: '🦹‍♂️', tip: 'Roba con O y termina con EN: stole -> stolen.', examples: ['Someone stole my bicycle yesterday.', 'Don\'t steal my ideas.', 'My wallet was stolen!'] },
      { inf: 'wake', past: 'woke', part: 'woken', es: 'despertar', esPast: 'despertó', esPart: 'despertado', emoji: '⏰', tip: 'Despierta con O y termina con EN: woke -> woken.', examples: ['I woke up at 7 AM today.', 'Wake me up when September ends.', 'He has woken up early all week.'] },
      { inf: 'wear', past: 'wore', part: 'worn', es: 'usar (ropa)', esPast: 'usó', esPart: 'usado', emoji: '👕', tip: 'Usa ropa con O y termina en RN: wore -> worn.', examples: ['She wore a beautiful blue dress.', 'What are you going to wear?', 'This jacket is worn out.'] },
      { inf: 'tear', past: 'tore', part: 'torn', es: 'rasgar / romper', esPast: 'rasgó', esPart: 'rasgado', emoji: '📄✂️', tip: 'Rásgalo con O, igual que "wear": tore -> torn.', examples: ['He accidentally tore the document.', 'Be careful not to tear the paper.', 'My jeans are torn at the knees.'] },
      { inf: 'bear', past: 'bore', part: 'born', es: 'soportar / dar a luz', esPast: 'soportó', esPart: 'soportado / nacido', emoji: '🐻', tip: 'Regla de "wear": bore. Ojo, participio es BORN (nacer).', examples: ['She bore the huge responsibility alone.', 'I was born in 1995.', 'I can\'t bear this pain anymore.'] },
      { inf: 'swear', past: 'swore', part: 'sworn', es: 'jurar / maldecir', esPast: 'juró', esPart: 'jurado', emoji: '🤬', tip: 'Jura con O, regla de "wear": swore -> sworn.', examples: ['He swore to tell the whole truth.', 'I swear I didn\'t do it!', 'She is sworn to secrecy.'] },
      { inf: 'freeze', past: 'froze', part: 'frozen', es: 'congelar', esPast: 'congeló', esPart: 'congelado', emoji: '🧊', tip: 'Congela la O y termina en EN.', examples: ['The lake froze during the winter.', 'Don\'t let the water freeze.', 'I am freezing cold!'] },
      { inf: 'rise', past: 'rose', part: 'risen', es: 'subir / elevarse', esPast: 'subió', esPart: 'subido', emoji: '🌅', tip: 'Sube hacia la O y termina en EN.', examples: ['The sun rose at 6 AM.', 'Prices will rise next year.', 'The balloon has risen high.'] },
      { inf: 'arise', past: 'arose', part: 'arisen', es: 'surgir', esPast: 'surgió', esPart: 'surgido', emoji: '🌋', tip: 'Surge igual que rise: arose / arisen.', examples: ['A new problem arose yesterday.', 'If the opportunity arises, take it.', 'Complications have arisen.'] }
    ]
  },
  {
    id: 'group14', type: 'irregular', title: 'Grupo 14: Reducción de Vocal', description: 'Acortan su doble vocal en el pasado.', color: 'bg-red-100 text-red-800 border-red-200',
    verbs: [
      { inf: 'feed', past: 'fed', part: 'fed', es: 'alimentar', esPast: 'alimentó', esPart: 'alimentado', emoji: '🍼', tip: 'Alimenta quitando una E: feed -> fed.', examples: ['I fed the cat this morning.', 'Don\'t feed the animals.', 'Have you fed the baby?'] },
      { inf: 'bleed', past: 'bled', part: 'bled', es: 'sangrar', esPast: 'sangró', esPart: 'sangrado', emoji: '🩸', tip: 'Sangra quitando una E: bleed -> bled.', examples: ['His nose bled after the hit.', 'If you cut it, it will bleed.', 'The wound has bled a lot.'] },
      { inf: 'flee', past: 'fled', part: 'fled', es: 'huir', esPast: 'huyó', esPart: 'huido', emoji: '🏃‍♂️💨', tip: 'Huye quitando una E y poniendo D: flee -> fled.', examples: ['The robbers fled the scene.', 'They had to flee their country.', 'Many people fled the earthquake.'] },
      { inf: 'lead', past: 'led', part: 'led', es: 'guiar / liderar', esPast: 'guió', esPart: 'guiado', emoji: '🧭', tip: 'Guía quitando la A: lead -> led.', examples: ['She led the team to victory.', 'Lead the way, please.', 'His decisions led to success.'] },
      { inf: 'speed', past: 'sped', part: 'sped', es: 'acelerar', esPast: 'aceleró', esPart: 'acelerado', emoji: '🏎️', tip: 'Acelera quitando una E: speed -> sped.', examples: ['The car sped away.', 'You are speeding!', 'He has sped past the limit.'] }
    ]
  },

  {
    id: 'group_bonus', type: 'irregular', title: 'Grupo 15: Los Resistentes', description: 'Verbos clásicos con patrones únicos que debes conocer.', color: 'bg-orange-100 text-orange-800 border-orange-200',
    verbs: [
      { inf: 'creep', past: 'crept', part: 'crept', es: 'arrastrarse / reptar', esPast: 'se arrastró', esPart: 'arrastrado', emoji: '🐛', tip: 'Pierde las vocales dobles y añade T: creep -> crept.', examples: ['The cat crept silently through the grass.', 'Don\'t creep up on people.', 'Fear crept into her heart.'] },
      { inf: 'kneel', past: 'knelt', part: 'knelt', es: 'arrodillarse', esPast: 'se arrodilló', esPart: 'arrodillado', emoji: '🙏', tip: 'Pierde la EE y añade T: kneel -> knelt.', examples: ['He knelt down to tie his shoes.', 'Kneel before the king!', 'She has knelt in prayer every morning.'] },
      { inf: 'leap', past: 'leapt', part: 'leapt', es: 'saltar / brincar', esPast: 'saltó', esPart: 'saltado', emoji: '🐸', tip: 'Igual que keep/kept: pierde vocal y añade T.', examples: ['The frog leapt into the pond.', 'He leapt over the fence easily.', 'She leapt at the opportunity.'] },
      { inf: 'spell', past: 'spelt', part: 'spelt', es: 'deletrear', esPast: 'deletreó', esPart: 'deletreado', emoji: '🔤', tip: 'Pierde la EL larga y añade T: spell -> spelt.', examples: ['How do you spell your name?', 'She spelt the word incorrectly.', 'I have never spelt that word right.'], note: 'También "spelled" en inglés americano' },
      { inf: 'spill', past: 'spilt', part: 'spilt', es: 'derramar', esPast: 'derramó', esPart: 'derramado', emoji: '🥛', tip: 'Pierde la doble L y añade T: spill -> spilt.', examples: ['She spilt the milk on the floor.', 'Don\'t spill your drink.', 'The secret has been spilt.'], note: 'También "spilled" en inglés americano' },
      { inf: 'burst', past: 'burst', part: 'burst', es: 'explotar / reventar', esPast: 'explotó', esPart: 'explotado', emoji: '💥', tip: 'Como "put" y "cut": no cambia en ninguna forma.', examples: ['The balloon burst loudly.', 'She burst into tears.', 'A pipe has burst in the basement.'] },
      { inf: 'cast', past: 'cast', part: 'cast', es: 'lanzar / elenco', esPast: 'lanzó', esPart: 'lanzado', emoji: '🎣', tip: 'Como "cut": no cambia nunca.', examples: ['He cast his fishing line into the river.', 'The movie was cast last year.', 'She has been cast as the lead.'] },
      { inf: 'spit', past: 'spat', part: 'spat', es: 'escupir', esPast: 'escupió', esPart: 'escupido', emoji: '🤢', tip: 'Patrón I-A como "sit/sat": spit -> spat.', examples: ['He spat on the ground.', 'Don\'t spit inside the house.', 'The cat spat at the dog.'] },
      { inf: 'strive', past: 'strove', part: 'striven', es: 'esforzarse', esPast: 'se esforzó', esPart: 'esforzado', emoji: '💪', tip: 'Patrón O + EN como "rise/risen": strove -> striven.', examples: ['She strove to be the best in her class.', 'Always strive for excellence.', 'He has striven all his life.'] },
      { inf: 'slay', past: 'slew', part: 'slain', es: 'matar / destruir', esPast: 'mató', esPart: 'matado', emoji: '⚔️', tip: 'Épico patrón -ew/-ain: slew/slain.', examples: ['The hero slew the dragon.', 'The villain was slain at the end.', 'He has slain his enemies.'] }
    ]
  },

  {
    id: 'group_b1_extra', type: 'irregular', title: 'Grupo 16: Esenciales B1 (alta frecuencia)', description: 'Verbos comunes que SIEMPRE aparecen y debes dominar.', color: 'bg-stone-100 text-stone-800 border-stone-200',
    verbs: [
      { inf: 'lie', past: 'lay', part: 'lain', es: 'yacer / acostarse', esPast: 'yació', esPart: 'acostado', emoji: '🛌', tip: 'Acostarse: lie/lay/lain. Ojo, NO confundir con "lie/lied/lied" (mentir, regular).', examples: ['I lie down for a nap.', 'She lay on the sofa.', 'He has lain there for hours.'], note: 'NO confundir con "lie/lied" (mentir)' },
      { inf: 'dive', past: 'dove', part: 'dived', es: 'sumergirse / lanzarse', esPast: 'se sumergió', esPart: 'sumergido', emoji: '🤿', tip: 'En US "dove", en UK "dived". Ambas valen.', examples: ['He dove into the pool.', 'She dives every weekend.', 'I have dived in the ocean.'] },
      { inf: 'prove', past: 'proved', part: 'proven', es: 'probar / demostrar', esPast: 'probó', esPart: 'probado', emoji: '🧪', tip: 'Pasado regular, participio "proven" o "proved".', examples: ['He proved his point.', 'The test proves nothing.', 'She has proven herself capable.'] },
      { inf: 'dream', past: 'dreamt', part: 'dreamt', es: 'soñar', esPast: 'soñó', esPart: 'soñado', emoji: '💭', tip: 'UK: dreamt. US: dreamed. Las dos son válidas.', examples: ['I dreamt about you.', 'She dreams of traveling.', 'They have dreamt of this for years.'], note: 'También "dreamed" en US' },
      { inf: 'smell', past: 'smelt', part: 'smelt', es: 'oler', esPast: 'olió', esPart: 'olido', emoji: '👃', tip: 'UK: smelt. US: smelled.', examples: ['The flowers smelt amazing.', 'It smells like coffee.', 'I have smelt smoke all day.'], note: 'También "smelled" en US' },
      { inf: 'swell', past: 'swelled', part: 'swollen', es: 'hincharse', esPast: 'se hinchó', esPart: 'hinchado', emoji: '🎈', tip: 'Pasado regular, participio "swollen".', examples: ['My ankle swelled after the fall.', 'The river swells in winter.', 'Her face is swollen.'] },
      { inf: 'sew', past: 'sewed', part: 'sewn', es: 'coser', esPast: 'cosió', esPart: 'cosido', emoji: '🪡', tip: 'Pasado regular, participio "sewn".', examples: ['She sewed the dress.', 'I sew on weekends.', 'The button has been sewn back on.'] },
      { inf: 'weave', past: 'wove', part: 'woven', es: 'tejer', esPast: 'tejió', esPart: 'tejido', emoji: '🧵', tip: 'Patrón O→OVEN: wove / woven.', examples: ['She wove a basket.', 'They weave traditional fabrics.', 'The carpet is hand-woven.'] },
      { inf: 'breed', past: 'bred', part: 'bred', es: 'criar / reproducirse', esPast: 'crió', esPart: 'criado', emoji: '🐕', tip: 'Igual que "feed/fed": pierde una E.', examples: ['They breed dogs.', 'Rabbits bred quickly.', 'These horses are bred for racing.'] },
      { inf: 'wet', past: 'wet', part: 'wet', es: 'mojar', esPast: 'mojó', esPart: 'mojado', emoji: '💦', tip: 'No cambia: wet, wet, wet (como "cut", "put").', examples: ['The rain wet my clothes.', 'Wet your hair first.', 'The floor has been wet all day.'] },
      { inf: 'rid', past: 'rid', part: 'rid', es: 'librar / deshacerse', esPast: 'libró', esPart: 'librado', emoji: '🚮', tip: 'No cambia. Frecuente con "get rid of".', examples: ['I rid the house of mice.', 'Get rid of the trash.', 'I have rid myself of bad habits.'] },
      { inf: 'tread', past: 'trod', part: 'trodden', es: 'pisar', esPast: 'pisó', esPart: 'pisado', emoji: '👣', tip: 'Patrón irregular: trod / trodden.', examples: ['He trod on my foot.', 'Tread carefully on the ice.', 'The path has been trodden by many.'] },
      { inf: 'cling', past: 'clung', part: 'clung', es: 'aferrarse', esPast: 'se aferró', esPart: 'aferrado', emoji: '🤱', tip: 'Igual que "hang/hung": cambia a U.', examples: ['The child clung to her mother.', 'They cling to old beliefs.', 'He has clung to that idea for years.'] },
      { inf: 'sow', past: 'sowed', part: 'sown', es: 'sembrar', esPast: 'sembró', esPart: 'sembrado', emoji: '🌱', tip: 'Pasado regular, participio "sown" (como "show/shown").', examples: ['Farmers sow seeds in spring.', 'She sowed her garden.', 'The seeds have been sown.'] },
      { inf: 'stink', past: 'stank', part: 'stunk', es: 'apestar', esPast: 'apestó', esPart: 'apestado', emoji: '🤢', tip: 'Patrón I-A-U como "drink/drank/drunk".', examples: ['The garbage stinks.', 'It stank yesterday.', 'My clothes have stunk all week.'] },
      { inf: 'forecast', past: 'forecast', part: 'forecast', es: 'pronosticar', esPast: 'pronosticó', esPart: 'pronosticado', emoji: '🌦️', tip: 'No cambia (como "cast"). Muy usado para clima.', examples: ['They forecast rain.', 'She forecast the result.', 'It has been forecast for days.'] },
      { inf: 'shave', past: 'shaved', part: 'shaven', es: 'afeitar', esPast: 'afeitó', esPart: 'afeitado', emoji: '🪒', tip: 'Pasado regular, participio "shaven" o "shaved".', examples: ['He shaved this morning.', 'I shave every day.', 'His head is clean-shaven.'] },
      { inf: 'undergo', past: 'underwent', part: 'undergone', es: 'someterse / pasar por', esPast: 'pasó por', esPart: 'sometido', emoji: '🩺', tip: 'Mismo patrón que "go/went/gone".', examples: ['She underwent surgery.', 'They undergo training every year.', 'He has undergone many changes.'] },
      { inf: 'undertake', past: 'undertook', part: 'undertaken', es: 'emprender', esPast: 'emprendió', esPart: 'emprendido', emoji: '🎯', tip: 'Mismo patrón que "take/took/taken".', examples: ['They undertook a big project.', 'She undertakes new challenges easily.', 'A big task has been undertaken.'] },
      { inf: 'withdraw', past: 'withdrew', part: 'withdrawn', es: 'retirar(se)', esPast: 'retiró', esPart: 'retirado', emoji: '🏧', tip: 'Mismo patrón que "draw/drew/drawn".', examples: ['I withdrew $200.', 'She withdraws every Friday.', 'He has withdrawn from the race.'] }
    ]
  },

  // --- REGULARES ---
  {
    id: 'group15', type: 'regular', title: 'Grupo 17: Sonido /id/', description: 'Terminan en T o D. Aquí SÍ pronuncias la "E".', color: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    verbs: [
      { inf: 'want', past: 'wanted', part: 'wanted', es: 'querer', esPast: 'quiso', esPart: 'querido', emoji: '🥺', tip: 'Termina en T. Suena: wont-id', examples: ['I want a car.', 'She wanted to go.', 'We have wanted this.'] },
      { inf: 'need', past: 'needed', part: 'needed', es: 'necesitar', esPast: 'necesitó', esPart: 'necesitado', emoji: '🆘', tip: 'Termina en D. Suena: nid-id', examples: ['I need help.', 'He needed money.', 'They have needed time.'] },
      { inf: 'decide', past: 'decided', part: 'decided', es: 'decidir', esPast: 'decidió', esPart: 'decidido', emoji: '🤔', tip: 'Termina en sonido D. Suena: disaid-id', examples: ['I must decide now.', 'We decided to stay.', 'She has decided.'] },
      { inf: 'wait', past: 'waited', part: 'waited', es: 'esperar', esPast: 'esperó', esPart: 'esperado', emoji: '⏳', tip: 'Termina en T. Suena: weit-id', examples: ['Wait for me.', 'I waited two hours.', 'They have waited long.'] },
      { inf: 'start', past: 'started', part: 'started', es: 'empezar', esPast: 'empezó', esPart: 'empezado', emoji: '🚦', tip: 'Termina en T. Suena: start-id', examples: ['Let\'s start.', 'The movie started.', 'It has started to rain.'] },
      { inf: 'visit', past: 'visited', part: 'visited', es: 'visitar', esPast: 'visitó', esPart: 'visitado', emoji: '🗺️', tip: 'Termina en T. Suena: vizit-id', examples: ['Visit us soon.', 'I visited Paris.', 'He has visited Mexico.'] },
      { inf: 'paint', past: 'painted', part: 'painted', es: 'pintar', esPast: 'pintó', esPart: 'pintado', emoji: '🎨', tip: 'Termina en T. Suena: peint-id', examples: ['I paint landscapes.', 'She painted the wall.', 'We have painted it red.'] },
      { inf: 'invite', past: 'invited', part: 'invited', es: 'invitar', esPast: 'invitó', esPart: 'invitado', emoji: '✉️', tip: 'Termina en sonido T. Suena: invait-id', examples: ['Invite your friends.', 'They invited me.', 'I wasn\'t invited.'] },
      { inf: 'end', past: 'ended', part: 'ended', es: 'terminar', esPast: 'terminó', esPart: 'terminado', emoji: '🔚', tip: 'Termina en D. Suena: end-id', examples: ['The road ends here.', 'The party ended late.', 'It has ended.'] },
      { inf: 'add', past: 'added', part: 'added', es: 'añadir', esPast: 'añadió', esPart: 'añadido', emoji: '➕', tip: 'Termina en D. Suena: ad-id', examples: ['Add some sugar.', 'He added more details.', 'Tax is added.'] }
    ]
  },
  {
    id: 'group16', type: 'regular', title: 'Grupo 18: Sonido /t/', description: 'Terminación sorda (P, K, SH, CH, S). NO suena la E.', color: 'bg-violet-100 text-violet-800 border-violet-300',
    verbs: [
      { inf: 'work', past: 'worked', part: 'worked', es: 'trabajar', esPast: 'trabajó', esPart: 'trabajado', emoji: '💼', tip: 'Suena como una T seca: workt', examples: ['I work hard.', 'He worked late.', 'She has worked here.'] },
      { inf: 'help', past: 'helped', part: 'helped', es: 'ayudar', esPast: 'ayudó', esPart: 'ayudado', emoji: '🤝', tip: 'Suena como una T seca: helpt', examples: ['Please help me.', 'They helped a lot.', 'He has helped us.'] },
      { inf: 'wash', past: 'washed', part: 'washed', es: 'lavar', esPast: 'lavó', esPart: 'lavado', emoji: '🧼', tip: 'Suena como una T seca: washt', examples: ['Wash your hands.', 'I washed the car.', 'Have you washed it?'] },
      { inf: 'watch', past: 'watched', part: 'watched', es: 'mirar (TV)', esPast: 'miró', esPart: 'mirado', emoji: '📺', tip: 'Suena como una T seca: watcht', examples: ['I watch movies.', 'She watched TV.', 'We have watched it.'] },
      { inf: 'laugh', past: 'laughed', part: 'laughed', es: 'reír', esPast: 'rio', esPart: 'reído', emoji: '😂', tip: 'La "gh" suena a F. El pasado: laft', examples: ['They laugh a lot.', 'We laughed out loud.', 'He has laughed at me.'] },
      { inf: 'kiss', past: 'kissed', part: 'kissed', es: 'besar', esPast: 'besó', esPart: 'besado', emoji: '💋', tip: 'Suena como una T seca: kist', examples: ['Kiss me.', 'He kissed her.', 'They have kissed.'] },
      { inf: 'dance', past: 'danced', part: 'danced', es: 'bailar', esPast: 'bailó', esPart: 'bailado', emoji: '💃', tip: 'Termina en sonido S. Pasado: danst', examples: ['Let\'s dance.', 'We danced all night.', 'I have danced salsa.'] },
      { inf: 'fix', past: 'fixed', part: 'fixed', es: 'arreglar', esPast: 'arregló', esPart: 'arreglado', emoji: '🔧', tip: 'Termina en sonido X/S. Pasado: fixt', examples: ['Fix this issue.', 'He fixed the car.', 'It is fixed.'] },
      { inf: 'hope', past: 'hoped', part: 'hoped', es: 'esperar (deseo)', esPast: 'esperó', esPart: 'esperado', emoji: '🤞', tip: 'Termina en sonido P. Pasado: hopt', examples: ['I hope so.', 'She hoped for the best.', 'We had hoped.'] },
      { inf: 'look', past: 'looked', part: 'looked', es: 'mirar', esPast: 'miró', esPart: 'mirado', emoji: '👀', tip: 'Suena como una T seca: lookt', examples: ['Look at this.', 'He looked away.', 'I have looked everywhere.'] }
    ]
  },
  {
    id: 'group17', type: 'regular', title: 'Grupo 19: Sonido /d/', description: 'Terminación sonora o vocal. NO suena la E.', color: 'bg-fuchsia-100 text-fuchsia-800 border-fuchsia-300',
    verbs: [
      { inf: 'play', past: 'played', part: 'played', es: 'jugar / tocar', esPast: 'jugó', esPart: 'jugado', emoji: '🎮', tip: 'Solo añade un sonido D suave: pleid', examples: ['I play soccer.', 'We played guitar.', 'He has played well.'] },
      { inf: 'clean', past: 'cleaned', part: 'cleaned', es: 'limpiar', esPast: 'limpió', esPart: 'limpiado', emoji: '🧹', tip: 'Sonido N + D: klind', examples: ['Clean your room.', 'I cleaned the house.', 'It is cleaned.'] },
      { inf: 'call', past: 'called', part: 'called', es: 'llamar', esPast: 'llamó', esPart: 'llamado', emoji: '📱', tip: 'Sonido L + D: cold', examples: ['Call me later.', 'She called yesterday.', 'I have called twice.'] },
      { inf: 'love', past: 'loved', part: 'loved', es: 'amar', esPast: 'amó', esPart: 'amado', emoji: '❤️', tip: 'Sonido V + D: lovd', examples: ['I love this.', 'They loved the trip.', 'She has loved him.'] },
      { inf: 'use', past: 'used', part: 'used', es: 'usar', esPast: 'usó', esPart: 'usado', emoji: '🛠️', tip: 'Sonido Z + D: yuzd', examples: ['Use your phone.', 'I used my laptop.', 'It was used.'] },
      { inf: 'arrive', past: 'arrived', part: 'arrived', es: 'llegar', esPast: 'llegó', esPart: 'llegado', emoji: '🛬', tip: 'Sonido V + D: arraivd', examples: ['We arrive at 8.', 'They arrived late.', 'Has he arrived?'] },
      { inf: 'listen', past: 'listened', part: 'listened', es: 'escuchar', esPast: 'escuchó', esPart: 'escuchado', emoji: '🎧', tip: 'Sonido N + D: lisend', examples: ['Listen to me.', 'She listened carefully.', 'I have listened.'] },
      { inf: 'open', past: 'opened', part: 'opened', es: 'abrir', esPast: 'abrió', esPart: 'abierto', emoji: '🚪', tip: 'Sonido N + D: opend', examples: ['Open the door.', 'He opened the box.', 'The store is opened.'] },
      { inf: 'follow', past: 'followed', part: 'followed', es: 'seguir', esPast: 'siguió', esPart: 'seguido', emoji: '👣', tip: 'Vocal + D: foloud', examples: ['Follow the rules.', 'She followed him.', 'I have followed you.'] },
      { inf: 'enjoy', past: 'enjoyed', part: 'enjoyed', es: 'disfrutar', esPast: 'disfrutó', esPart: 'disfrutado', emoji: '🎉', tip: 'Vocal + D: inyoid', examples: ['Enjoy the party.', 'We enjoyed the food.', 'I have enjoyed it.'] },
      { inf: 'learn', past: 'learned', part: 'learned', es: 'aprender', esPast: 'aprendió', esPart: 'aprendido', emoji: '🧠', tip: 'Sonido N + D: lernd', examples: ['Learn English.', 'He learned fast.', 'We have learned a lot.'] },
      { inf: 'live', past: 'lived', part: 'lived', es: 'vivir', esPast: 'vivió', esPart: 'vivido', emoji: '🏠', tip: 'Sonido V + D: livd', examples: ['I live here.', 'They lived in Rome.', 'She has lived long.'] }
    ]
  }
];

const auxRuleDetails = [
  {
    id: 'do_does', color: 'bg-blue-500', lightColor: 'bg-blue-50 border-blue-200', textColor: 'text-blue-700',
    title: 'Do / Does / Don\'t / Doesn\'t', subtitle: 'Presente Simple — Negación y Pregunta',
    formula: 'do/does + INFINITIVO',
    tip: 'Con do/does el verbo SIEMPRE va en infinitivo (sin -s, sin -ed, sin nada).',
    wrong: ['She doesn\'t works here. ❌', 'Do you went there? ❌'],
    right: ['She doesn\'t work here. ✅', 'Do you go there? ✅'],
    auxList: ['do', 'does', "don't", "doesn't"],
    requiredForm: 'inf', forbiddenForms: ['past', 'part'],
    emoji: '🔵'
  },
  {
    id: 'did', color: 'bg-amber-500', lightColor: 'bg-amber-50 border-amber-200', textColor: 'text-amber-700',
    title: 'Did / Didn\'t', subtitle: 'Pasado Simple — Negación y Pregunta',
    formula: 'did/didn\'t + INFINITIVO',
    tip: 'Con did/didn\'t el verbo NO va en pasado. ¡El pasado ya está en "did"!',
    wrong: ['She didn\'t went home. ❌', 'Did he ate breakfast? ❌'],
    right: ['She didn\'t go home. ✅', 'Did he eat breakfast? ✅'],
    auxList: ['did', "didn't", "did not"],
    requiredForm: 'inf', forbiddenForms: ['past', 'part'],
    emoji: '🟡'
  },
  {
    id: 'perfect', color: 'bg-emerald-500', lightColor: 'bg-emerald-50 border-emerald-200', textColor: 'text-emerald-700',
    title: 'Have / Has / Had', subtitle: 'Tiempos Perfectos',
    formula: 'have/has/had + PARTICIPIO',
    tip: 'Con have/has/had el verbo va en PARTICIPIO PASADO (3ª columna).',
    wrong: ['I have went to Paris. ❌', 'She has eat already. ❌'],
    right: ['I have gone to Paris. ✅', 'She has eaten already. ✅'],
    auxList: ['have', 'has', 'had', "haven't", "hasn't"],
    requiredForm: 'part', forbiddenForms: ['inf'],
    emoji: '🟢'
  },
  {
    id: 'modal', color: 'bg-purple-500', lightColor: 'bg-purple-50 border-purple-200', textColor: 'text-purple-700',
    title: 'Will / Can / Should / Would...', subtitle: 'Verbos Modales',
    formula: 'modal + INFINITIVO',
    tip: 'Todos los modales piden infinitivo. Nunca -ed, nunca pasado, nunca -s.',
    wrong: ['You should went home. ❌', 'She can speaks English. ❌'],
    right: ['You should go home. ✅', 'She can speak English. ✅'],
    auxList: ['will', 'can', 'should', 'would', 'could', 'must'],
    requiredForm: 'inf', forbiddenForms: ['past', 'part'],
    emoji: '🟣'
  }
];

// --- TIEMPOS VERBALES: Past, Present, Future + mnemotecnias ---
const tenseTopics = [
  {
    id: 'present_simple',
    timeIcon: '☀️', timeBadge: 'PRESENTE',
    title: 'Presente Simple', subtitle: 'Rutinas, hábitos, verdades',
    color: 'bg-blue-500', lightColor: 'bg-blue-50 border-blue-200', textColor: 'text-blue-700', gradient: 'from-blue-500 to-cyan-500',
    mnemonic: '🔁 "SIEMPRE Y CADA DÍA". Lo que se REPITE.',
    rule: 'Verbo en BASE. Con he/she/it se le pega una -s.',
    formula: {
      aff: 'Sujeto + verbo (he/she/it + s)',
      neg: 'Sujeto + don\'t / doesn\'t + verbo BASE',
      que: 'Do / Does + sujeto + verbo BASE?'
    },
    signals: ['always', 'usually', 'every day', 'never', 'sometimes', 'often'],
    examples: [
      { en: 'I work every day.', es: 'Trabajo todos los días.' },
      { en: 'She doesn\'t eat meat.', es: 'Ella no come carne.' },
      { en: 'Do you speak English?', es: '¿Hablas inglés?' }
    ],
    quickTip: '👉 Si ves "every day / always / usually" → es PRESENTE SIMPLE.'
  },
  {
    id: 'present_continuous',
    timeIcon: '⏳', timeBadge: 'PRESENTE',
    title: 'Presente Continuo', subtitle: 'Acción AHORA mismo',
    color: 'bg-cyan-500', lightColor: 'bg-cyan-50 border-cyan-200', textColor: 'text-cyan-700', gradient: 'from-cyan-500 to-teal-500',
    mnemonic: '🎬 "ESTÁ PASANDO YA". am/is/are + verbo-ING.',
    rule: 'Conjugar el verbo "to be" + verbo terminado en -ing.',
    formula: {
      aff: 'Sujeto + am/is/are + verbo-ING',
      neg: 'Sujeto + am/is/are + NOT + verbo-ING',
      que: 'Am/Is/Are + sujeto + verbo-ING?'
    },
    signals: ['now', 'right now', 'at the moment', 'currently', 'today', 'these days'],
    examples: [
      { en: 'I am working now.', es: 'Estoy trabajando ahora.' },
      { en: 'She is not eating.', es: 'Ella no está comiendo.' },
      { en: 'Are you studying?', es: '¿Estás estudiando?' }
    ],
    quickTip: '👉 Si ves "-ING" o "right now / at the moment" → es PRESENTE CONTINUO.'
  },
  {
    id: 'past_simple',
    timeIcon: '⏮️', timeBadge: 'PASADO',
    title: 'Pasado Simple', subtitle: 'Acción terminada en el pasado',
    color: 'bg-amber-500', lightColor: 'bg-amber-50 border-amber-200', textColor: 'text-amber-700', gradient: 'from-amber-500 to-orange-500',
    mnemonic: '📅 "YA PASÓ Y SE ACABÓ". Verbo en 2ª columna.',
    rule: 'En afirmativo se usa la 2ª forma. Con DID/DIDN\'T el verbo VUELVE A LA BASE.',
    formula: {
      aff: 'Sujeto + verbo en PASADO (2ª columna)',
      neg: 'Sujeto + didn\'t + verbo BASE',
      que: 'Did + sujeto + verbo BASE?'
    },
    signals: ['yesterday', 'last week', 'ago', 'in 2010', 'when I was', 'this morning'],
    examples: [
      { en: 'I worked yesterday.', es: 'Trabajé ayer.' },
      { en: 'She didn\'t eat.', es: 'Ella no comió.' },
      { en: 'Did you go to the party?', es: '¿Fuiste a la fiesta?' }
    ],
    quickTip: '👉 Si ves "yesterday / last / ago" → es PASADO SIMPLE.'
  },
  {
    id: 'past_continuous',
    timeIcon: '⏪', timeBadge: 'PASADO',
    title: 'Pasado Continuo', subtitle: '"Estaba haciendo X..."',
    color: 'bg-orange-500', lightColor: 'bg-orange-50 border-orange-200', textColor: 'text-orange-700', gradient: 'from-orange-500 to-red-500',
    mnemonic: '🎞️ "ESTABA HACIENDO ALGO cuando...". was/were + ING.',
    rule: 'Conjugar was/were + verbo-ing. Acción en PROCESO en el pasado.',
    formula: {
      aff: 'Sujeto + was/were + verbo-ING',
      neg: 'Sujeto + was/were + NOT + verbo-ING',
      que: 'Was/Were + sujeto + verbo-ING?'
    },
    signals: ['while', 'when', 'as', 'at 5pm yesterday', 'all morning'],
    examples: [
      { en: 'I was working when she called.', es: 'Estaba trabajando cuando llamó.' },
      { en: 'They were not eating.', es: 'No estaban comiendo.' },
      { en: 'Were you studying?', es: '¿Estabas estudiando?' }
    ],
    quickTip: '👉 Si ves "while / was -ing" → es PASADO CONTINUO.'
  },
  {
    id: 'present_perfect',
    timeIcon: '🌉', timeBadge: 'PERFECTO',
    title: 'Presente Perfecto', subtitle: 'Pasado conectado al AHORA',
    color: 'bg-emerald-500', lightColor: 'bg-emerald-50 border-emerald-200', textColor: 'text-emerald-700', gradient: 'from-emerald-500 to-green-500',
    mnemonic: '🌉 "PUENTE entre pasado y presente". HAVE/HAS + 3ª columna (PARTICIPIO).',
    rule: 'Have/Has + PARTICIPIO. Para experiencias, acciones recién terminadas, o que continúan.',
    formula: {
      aff: 'Sujeto + have/has + PARTICIPIO',
      neg: 'Sujeto + haven\'t/hasn\'t + PARTICIPIO',
      que: 'Have/Has + sujeto + PARTICIPIO?'
    },
    signals: ['just', 'already', 'yet', 'ever', 'never', 'since', 'for'],
    examples: [
      { en: 'I have just eaten.', es: 'Acabo de comer.' },
      { en: 'She hasn\'t arrived yet.', es: 'Ella no ha llegado todavía.' },
      { en: 'Have you ever traveled to Europe?', es: '¿Alguna vez has viajado a Europa?' }
    ],
    quickTip: '👉 Si ves "just / already / yet / ever / since / for" → es PRESENTE PERFECTO.'
  },
  {
    id: 'future_will',
    timeIcon: '🔮', timeBadge: 'FUTURO',
    title: 'Futuro con WILL', subtitle: 'Decisiones espontáneas, predicciones',
    color: 'bg-purple-500', lightColor: 'bg-purple-50 border-purple-200', textColor: 'text-purple-700', gradient: 'from-purple-500 to-fuchsia-500',
    mnemonic: '🔮 "DECIDO AHORA". WILL + verbo BASE.',
    rule: 'Will nunca cambia. Después de WILL siempre va el verbo en BASE (sin -s, sin -ed).',
    formula: {
      aff: 'Sujeto + will + verbo BASE',
      neg: 'Sujeto + won\'t + verbo BASE',
      que: 'Will + sujeto + verbo BASE?'
    },
    signals: ['tomorrow', 'next week', 'in 2 hours', 'someday', 'I think', 'maybe', 'probably'],
    examples: [
      { en: 'I will help you.', es: 'Te ayudaré.' },
      { en: 'She won\'t come tomorrow.', es: 'Ella no vendrá mañana.' },
      { en: 'Will you call me later?', es: '¿Me llamarás luego?' }
    ],
    quickTip: '👉 Decisión de momento o predicción → usa WILL.'
  },
  {
    id: 'future_going_to',
    timeIcon: '🎯', timeBadge: 'FUTURO',
    title: 'Futuro con GOING TO', subtitle: 'Planes y evidencia',
    color: 'bg-pink-500', lightColor: 'bg-pink-50 border-pink-200', textColor: 'text-pink-700', gradient: 'from-pink-500 to-rose-500',
    mnemonic: '📋 "YA LO PLANEÉ ANTES". am/is/are + going to + verbo BASE.',
    rule: 'Conjugar to be (am/is/are) + going to + verbo en BASE.',
    formula: {
      aff: 'Sujeto + am/is/are + going to + verbo BASE',
      neg: 'Sujeto + am/is/are + NOT + going to + verbo BASE',
      que: 'Am/Is/Are + sujeto + going to + verbo BASE?'
    },
    signals: ['planning', 'going to', 'have plans', 'tonight', 'this weekend', 'next month'],
    examples: [
      { en: 'I am going to travel next month.', es: 'Voy a viajar el próximo mes.' },
      { en: 'She is not going to come.', es: 'Ella no va a venir.' },
      { en: 'Are you going to study tonight?', es: '¿Vas a estudiar esta noche?' }
    ],
    quickTip: '👉 Lo PLANEASTE antes → GOING TO. Decides ahora → WILL.'
  }
];

// Oraciones para "Detector Rápido" — el usuario identifica el tiempo
const tenseDetectorPhrases = [
  // Present Simple
  { sentence: 'I drink coffee every morning.', tenseId: 'present_simple', signal: 'every morning' },
  { sentence: 'She always arrives on time.', tenseId: 'present_simple', signal: 'always' },
  { sentence: 'They never eat fast food.', tenseId: 'present_simple', signal: 'never' },
  { sentence: 'We usually go to the gym.', tenseId: 'present_simple', signal: 'usually' },
  // Present Continuous
  { sentence: 'He is working right now.', tenseId: 'present_continuous', signal: 'right now' },
  { sentence: 'I am studying at the moment.', tenseId: 'present_continuous', signal: 'at the moment' },
  { sentence: 'They are watching TV now.', tenseId: 'present_continuous', signal: 'now + -ing' },
  { sentence: 'She is not feeling well today.', tenseId: 'present_continuous', signal: 'today + -ing' },
  // Past Simple
  { sentence: 'I visited my grandma yesterday.', tenseId: 'past_simple', signal: 'yesterday' },
  { sentence: 'She bought a car last month.', tenseId: 'past_simple', signal: 'last month' },
  { sentence: 'They went to Paris in 2019.', tenseId: 'past_simple', signal: 'in 2019' },
  { sentence: 'We didn\'t see the movie.', tenseId: 'past_simple', signal: 'didn\'t + base' },
  // Past Continuous
  { sentence: 'I was sleeping when you called.', tenseId: 'past_continuous', signal: 'when + was -ing' },
  { sentence: 'They were eating at 8pm.', tenseId: 'past_continuous', signal: 'at 8pm + were -ing' },
  { sentence: 'She was reading while he cooked.', tenseId: 'past_continuous', signal: 'while + was -ing' },
  // Present Perfect
  { sentence: 'I have already finished my work.', tenseId: 'present_perfect', signal: 'already' },
  { sentence: 'She has lived here for ten years.', tenseId: 'present_perfect', signal: 'for' },
  { sentence: 'Have you ever been to Japan?', tenseId: 'present_perfect', signal: 'ever' },
  { sentence: 'They haven\'t arrived yet.', tenseId: 'present_perfect', signal: 'yet' },
  { sentence: 'I have just eaten lunch.', tenseId: 'present_perfect', signal: 'just' },
  // Future WILL
  { sentence: 'I will call you tomorrow.', tenseId: 'future_will', signal: 'tomorrow + will' },
  { sentence: 'She won\'t come to the party.', tenseId: 'future_will', signal: 'won\'t' },
  { sentence: 'I think it will rain.', tenseId: 'future_will', signal: 'I think + will' },
  // Going to
  { sentence: 'I am going to start a new job.', tenseId: 'future_going_to', signal: 'going to' },
  { sentence: 'They are going to travel this weekend.', tenseId: 'future_going_to', signal: 'going to + this weekend' },
  { sentence: 'She is going to study tonight.', tenseId: 'future_going_to', signal: 'going to + tonight' },
];

const grammarTopics = []; // Reservado para uso futuro

// --- LISTENING / DICTADO B1: 50 frases por situación real ---
const listeningPhrases = [
  // Saludos y básicos (A1-A2)
  { en: 'Hello, how are you today?', es: 'Hola, ¿cómo estás hoy?', level: 'A1', topic: 'saludos' },
  { en: 'Nice to meet you.', es: 'Encantado de conocerte.', level: 'A1', topic: 'saludos' },
  { en: 'My name is Maria and I am from Colombia.', es: 'Mi nombre es Maria y soy de Colombia.', level: 'A1', topic: 'saludos' },
  { en: 'See you tomorrow!', es: '¡Hasta mañana!', level: 'A1', topic: 'saludos' },
  { en: 'Have a nice weekend.', es: 'Que tengas un buen fin de semana.', level: 'A1', topic: 'saludos' },
  // Trabajo
  { en: 'I work as an engineer at a construction company.', es: 'Trabajo como ingeniera en una empresa de construcción.', level: 'A2', topic: 'trabajo' },
  { en: 'We have a meeting at three o\'clock.', es: 'Tenemos una reunión a las tres.', level: 'A2', topic: 'trabajo' },
  { en: 'Could you send me the report by Friday?', es: '¿Podrías enviarme el informe para el viernes?', level: 'B1', topic: 'trabajo' },
  { en: 'I am working on a new project this month.', es: 'Estoy trabajando en un nuevo proyecto este mes.', level: 'A2', topic: 'trabajo' },
  { en: 'The deadline is next Wednesday.', es: 'La fecha límite es el próximo miércoles.', level: 'B1', topic: 'trabajo' },
  // Restaurante / Cafetería
  { en: 'Can I have a coffee, please?', es: '¿Puedo tomar un café, por favor?', level: 'A1', topic: 'restaurante' },
  { en: 'I would like the chicken with rice.', es: 'Quisiera el pollo con arroz.', level: 'A2', topic: 'restaurante' },
  { en: 'Could we have the bill, please?', es: '¿Nos podría traer la cuenta, por favor?', level: 'A2', topic: 'restaurante' },
  { en: 'Is this dish spicy?', es: '¿Este plato es picante?', level: 'A2', topic: 'restaurante' },
  { en: 'I am allergic to peanuts.', es: 'Soy alérgica al maní.', level: 'B1', topic: 'restaurante' },
  // Viajes / Aeropuerto
  { en: 'Where is the bus station?', es: '¿Dónde está la estación de buses?', level: 'A1', topic: 'viajes' },
  { en: 'How much does a ticket cost?', es: '¿Cuánto cuesta un boleto?', level: 'A2', topic: 'viajes' },
  { en: 'My flight has been delayed.', es: 'Mi vuelo se ha retrasado.', level: 'B1', topic: 'viajes' },
  { en: 'I have lost my luggage.', es: 'He perdido mi equipaje.', level: 'B1', topic: 'viajes' },
  { en: 'Could you tell me how to get to the city center?', es: '¿Me podría decir cómo llegar al centro?', level: 'B1', topic: 'viajes' },
  // Compras
  { en: 'How much is this?', es: '¿Cuánto cuesta esto?', level: 'A1', topic: 'compras' },
  { en: 'Do you have this in a smaller size?', es: '¿Tienen esto en talla más pequeña?', level: 'A2', topic: 'compras' },
  { en: 'Can I pay with a credit card?', es: '¿Puedo pagar con tarjeta de crédito?', level: 'A2', topic: 'compras' },
  { en: 'I am just looking, thank you.', es: 'Solo estoy mirando, gracias.', level: 'A2', topic: 'compras' },
  { en: 'Is this on sale?', es: '¿Esto está en oferta?', level: 'B1', topic: 'compras' },
  // Familia / Vida diaria
  { en: 'I have two brothers and one sister.', es: 'Tengo dos hermanos y una hermana.', level: 'A1', topic: 'familia' },
  { en: 'My mother is a teacher.', es: 'Mi madre es profesora.', level: 'A1', topic: 'familia' },
  { en: 'We usually have dinner at eight.', es: 'Solemos cenar a las ocho.', level: 'A2', topic: 'familia' },
  { en: 'My grandparents live in a small village.', es: 'Mis abuelos viven en un pueblo pequeño.', level: 'A2', topic: 'familia' },
  { en: 'I haven\'t seen my cousin for two years.', es: 'No he visto a mi primo desde hace dos años.', level: 'B1', topic: 'familia' },
  // Tiempo libre / Hobbies
  { en: 'I love watching movies on weekends.', es: 'Me encanta ver películas los fines de semana.', level: 'A2', topic: 'hobbies' },
  { en: 'Do you play any sports?', es: '¿Practicas algún deporte?', level: 'A2', topic: 'hobbies' },
  { en: 'I started learning English six months ago.', es: 'Empecé a aprender inglés hace seis meses.', level: 'B1', topic: 'hobbies' },
  { en: 'My favorite hobby is reading novels.', es: 'Mi pasatiempo favorito es leer novelas.', level: 'A2', topic: 'hobbies' },
  { en: 'I would like to travel to Japan someday.', es: 'Me gustaría viajar a Japón algún día.', level: 'B1', topic: 'hobbies' },
  // Salud
  { en: 'I have a headache.', es: 'Tengo dolor de cabeza.', level: 'A2', topic: 'salud' },
  { en: 'I need to see a doctor.', es: 'Necesito ver a un doctor.', level: 'A2', topic: 'salud' },
  { en: 'You should take this medicine twice a day.', es: 'Deberías tomar esta medicina dos veces al día.', level: 'B1', topic: 'salud' },
  { en: 'How long have you felt sick?', es: '¿Hace cuánto te sientes mal?', level: 'B1', topic: 'salud' },
  // Tiempo y clima
  { en: 'It is raining outside.', es: 'Está lloviendo afuera.', level: 'A1', topic: 'clima' },
  { en: 'The weather will be sunny tomorrow.', es: 'El clima estará soleado mañana.', level: 'A2', topic: 'clima' },
  { en: 'It has been very cold this week.', es: 'Ha hecho mucho frío esta semana.', level: 'B1', topic: 'clima' },
  // Opiniones B1
  { en: 'I think that learning English is important.', es: 'Pienso que aprender inglés es importante.', level: 'B1', topic: 'opiniones' },
  { en: 'In my opinion, this movie is boring.', es: 'En mi opinión, esta película es aburrida.', level: 'B1', topic: 'opiniones' },
  { en: 'I agree with you, but I have a different idea.', es: 'Estoy de acuerdo contigo, pero tengo una idea diferente.', level: 'B1', topic: 'opiniones' },
  { en: 'I am not sure about that.', es: 'No estoy segura de eso.', level: 'B1', topic: 'opiniones' },
  { en: 'I would say that practice is the key.', es: 'Yo diría que la práctica es la clave.', level: 'B1', topic: 'opiniones' },
  // Indicaciones / Orientación
  { en: 'Turn left at the corner.', es: 'Gira a la izquierda en la esquina.', level: 'A2', topic: 'direcciones' },
  { en: 'It is across from the supermarket.', es: 'Está enfrente del supermercado.', level: 'B1', topic: 'direcciones' },
  { en: 'Walk straight for two blocks.', es: 'Camina derecho por dos cuadras.', level: 'A2', topic: 'direcciones' },
  { en: 'The bank is between the pharmacy and the post office.', es: 'El banco está entre la farmacia y el correo.', level: 'B1', topic: 'direcciones' },
];

// --- PHRASAL VERBS B1 (60+ agrupados por verbo base) ---
const phrasalGroups = [
  {
    id: 'get', emoji: '🚪', title: 'GET — el camaleón', subtitle: 'El verbo más usado en inglés casual',
    color: 'from-blue-500 to-indigo-500', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700',
    verbs: [
      { phrasal: 'get up', es: 'levantarse (de la cama)', tip: '"UP" = arriba. Te paras de la cama.', ex: 'I get up at 6 every day.' },
      { phrasal: 'get on', es: 'subirse (bus, tren, avión)', tip: '"ON" = encima. Subes al transporte.', ex: 'Get on the bus quickly!' },
      { phrasal: 'get off', es: 'bajarse (bus, tren)', tip: '"OFF" = fuera. Te bajas.', ex: 'I get off at the next stop.' },
      { phrasal: 'get along (with)', es: 'llevarse bien con', tip: '"ALONG" = junto. Caminan juntos en la vida.', ex: 'I get along with my coworkers.' },
      { phrasal: 'get over', es: 'superar (algo malo)', tip: '"OVER" = pasar por encima del problema.', ex: 'She got over her ex.' },
      { phrasal: 'get back', es: 'regresar / recuperar', tip: '"BACK" = atrás/devuelta.', ex: 'I will get back to you tomorrow.' },
      { phrasal: 'get in', es: 'entrar / llegar', tip: '"IN" = adentro. Entras al lugar.', ex: 'What time did you get in last night?' },
      { phrasal: 'get rid of', es: 'deshacerse de', tip: 'Memoriza la frase entera: "GET RID OF".', ex: 'Get rid of that old shirt.' },
    ]
  },
  {
    id: 'look', emoji: '👀', title: 'LOOK — los ojos',  subtitle: 'Mirar de mil formas distintas',
    color: 'from-cyan-500 to-teal-500', bg: 'bg-cyan-50', border: 'border-cyan-200', text: 'text-cyan-700',
    verbs: [
      { phrasal: 'look for', es: 'buscar', tip: '"FOR" = por algo. Buscas algo.', ex: 'I am looking for my keys.' },
      { phrasal: 'look after', es: 'cuidar (a alguien)', tip: '"AFTER" = detrás de alguien, cuidándolo.', ex: 'She looks after her grandmother.' },
      { phrasal: 'look up', es: 'buscar (en diccionario/google)', tip: '"UP" = arriba, hacia la información.', ex: 'Look up that word online.' },
      { phrasal: 'look forward to', es: 'tener ganas / esperar con ilusión', tip: 'Lleva -ing después: "looking forward to seeing you".', ex: 'I look forward to the weekend.' },
      { phrasal: 'look out', es: '¡cuidado! / estar atento', tip: '"OUT" = afuera, alerta.', ex: 'Look out! There is a car.' },
      { phrasal: 'look into', es: 'investigar (un asunto)', tip: '"INTO" = dentro, profundizar.', ex: 'I will look into the problem.' },
    ]
  },
  {
    id: 'take', emoji: '✋', title: 'TAKE — tomar', subtitle: 'Tomar/llevar en mil contextos',
    color: 'from-purple-500 to-pink-500', bg: 'bg-purple-50', border: 'border-purple-200', text: 'text-purple-700',
    verbs: [
      { phrasal: 'take off', es: 'despegar (avión) / quitarse (ropa)', tip: '"OFF" = fuera. El avión sale del piso.', ex: 'The plane took off at 8 PM.' },
      { phrasal: 'take on', es: 'aceptar (responsabilidad/trabajo)', tip: '"ON" = encima. Tomas la carga.', ex: 'She took on a new project.' },
      { phrasal: 'take back', es: 'devolver / retractarse', tip: '"BACK" = atrás. Devuelves o te tragas las palabras.', ex: 'I take back what I said.' },
      { phrasal: 'take care of', es: 'cuidar / encargarse', tip: 'Frase completa: "TAKE CARE OF".', ex: 'I will take care of it.' },
      { phrasal: 'take out', es: 'sacar / invitar a salir', tip: '"OUT" = fuera. Sacas la basura o invitas a salir.', ex: 'Take out the trash, please.' },
      { phrasal: 'take over', es: 'tomar el control', tip: '"OVER" = encima de todo.', ex: 'A new manager took over the company.' },
    ]
  },
  {
    id: 'put', emoji: '📥', title: 'PUT — poner', subtitle: 'Colocar y todas sus variantes',
    color: 'from-amber-500 to-orange-500', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700',
    verbs: [
      { phrasal: 'put on', es: 'ponerse (ropa) / encender', tip: '"ON" = encima. Te lo pones encima.', ex: 'Put on your jacket, it is cold.' },
      { phrasal: 'put off', es: 'posponer / aplazar', tip: '"OFF" = lejos en el tiempo.', ex: 'Do not put off your homework.' },
      { phrasal: 'put up with', es: 'aguantar / tolerar', tip: 'Frase de 3 palabras. "I cannot put up with this!"', ex: 'I cannot put up with the noise.' },
      { phrasal: 'put away', es: 'guardar (en su lugar)', tip: '"AWAY" = lejos, a su sitio.', ex: 'Put away your toys.' },
      { phrasal: 'put out', es: 'apagar (fuego, cigarro)', tip: '"OUT" = fuera. Sacas el fuego.', ex: 'Put out the fire!' },
      { phrasal: 'put down', es: 'soltar / criticar', tip: '"DOWN" = abajo. Lo bajas o lo humillas.', ex: 'Put the phone down and listen.' },
    ]
  },
  {
    id: 'give', emoji: '🎁', title: 'GIVE — dar', subtitle: 'Soltar, rendirse, devolver',
    color: 'from-rose-500 to-red-500', bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700',
    verbs: [
      { phrasal: 'give up', es: 'rendirse / dejar (un hábito)', tip: '"UP" = manos arriba, te rindes.', ex: 'Do not give up on your dreams.' },
      { phrasal: 'give back', es: 'devolver', tip: '"BACK" = atrás, devuelves.', ex: 'Give me back my pen.' },
      { phrasal: 'give in', es: 'ceder / aceptar derrota', tip: '"IN" = hacia adentro, te dejas.', ex: 'She finally gave in.' },
      { phrasal: 'give away', es: 'regalar / revelar (un secreto)', tip: '"AWAY" = lejos, lo sueltas.', ex: 'I gave away my old clothes.' },
      { phrasal: 'give out', es: 'repartir / agotarse', tip: '"OUT" = hacia afuera, repartido.', ex: 'They gave out free samples.' },
    ]
  },
  {
    id: 'turn', emoji: '🔄', title: 'TURN — girar', subtitle: 'Cambios y movimiento',
    color: 'from-emerald-500 to-green-500', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700',
    verbs: [
      { phrasal: 'turn on', es: 'encender (luz, TV)', tip: '"ON" = encendido.', ex: 'Turn on the lights.' },
      { phrasal: 'turn off', es: 'apagar', tip: '"OFF" = apagado.', ex: 'Turn off the TV, please.' },
      { phrasal: 'turn up', es: 'subir el volumen / aparecer', tip: '"UP" = arriba (volumen) o aparece de la nada.', ex: 'Turn up the music!' },
      { phrasal: 'turn down', es: 'bajar volumen / rechazar', tip: '"DOWN" = bajar o decir "no, gracias".', ex: 'I had to turn down the offer.' },
      { phrasal: 'turn into', es: 'convertirse en', tip: '"INTO" = transformación.', ex: 'The frog turned into a prince.' },
      { phrasal: 'turn out', es: 'resultar (al final)', tip: '"OUT" = el resultado final salió.', ex: 'It turned out to be a great day.' },
    ]
  },
  {
    id: 'run', emoji: '🏃', title: 'RUN / GO / COME — movimiento', subtitle: 'Encontrar, salir, regresar',
    color: 'from-indigo-500 to-violet-500', bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700',
    verbs: [
      { phrasal: 'run into', es: 'encontrarse por casualidad', tip: '"INTO" = chocar contra alguien sin querer.', ex: 'I ran into my old teacher today.' },
      { phrasal: 'run out (of)', es: 'agotarse / quedarse sin', tip: '"OUT" = se acabó. "Run out of milk".', ex: 'We ran out of milk.' },
      { phrasal: 'go on', es: 'continuar / seguir', tip: '"ON" = sigue avanzando.', ex: 'Go on, I am listening.' },
      { phrasal: 'go off', es: 'sonar (alarma) / explotar', tip: '"OFF" = se dispara.', ex: 'My alarm went off at 6.' },
      { phrasal: 'go through', es: 'pasar por (mala experiencia)', tip: '"THROUGH" = atravesar.', ex: 'She is going through a tough time.' },
      { phrasal: 'come up with', es: 'ocurrírsele (idea)', tip: 'Frase de 3 palabras. La idea sube a tu mente.', ex: 'I came up with a great idea.' },
      { phrasal: 'come back', es: 'regresar', tip: '"BACK" = de regreso.', ex: 'Come back soon!' },
      { phrasal: 'come across', es: 'encontrarse (algo) por casualidad', tip: '"ACROSS" = al cruzar.', ex: 'I came across an old photo.' },
    ]
  },
  {
    id: 'break', emoji: '💥', title: 'BREAK / SET / WORK — diarios', subtitle: 'Esenciales del día a día',
    color: 'from-orange-500 to-red-500', bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700',
    verbs: [
      { phrasal: 'break down', es: 'averiarse / colapsar', tip: '"DOWN" = se cae, se rompe.', ex: 'My car broke down on the highway.' },
      { phrasal: 'break up', es: 'terminar (relación)', tip: '"UP" = se rompe lo de arriba (la relación).', ex: 'They broke up last month.' },
      { phrasal: 'break in', es: 'entrar a la fuerza', tip: '"IN" = adentro a la fuerza.', ex: 'Someone broke in last night.' },
      { phrasal: 'set up', es: 'organizar / establecer', tip: '"UP" = montar/levantar.', ex: 'Let us set up a meeting.' },
      { phrasal: 'work out', es: 'funcionar / hacer ejercicio', tip: '"OUT" = sale bien / sales a entrenar.', ex: 'Things will work out.' },
      { phrasal: 'figure out', es: 'descifrar / entender', tip: '"OUT" = lo sacas.', ex: 'I cannot figure out this problem.' },
      { phrasal: 'find out', es: 'enterarse / descubrir', tip: '"OUT" = sale a la luz.', ex: 'I found out the truth.' },
      { phrasal: 'check in / out', es: 'registrarse / salir (hotel)', tip: 'IN = entrar / OUT = salir.', ex: 'We check in at 3 PM.' },
    ]
  },
];

// --- FRASES COTIDIANAS B1: para defenderte en el día a día ---
const survivalCategories = [
  {
    id: 'restaurant', emoji: '🍽️', title: 'Restaurante / Café', subtitle: 'Pedir, preguntar, pagar',
    color: 'from-amber-500 to-orange-500', bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700',
    phrases: [
      { en: 'A table for two, please.', es: 'Una mesa para dos, por favor.', tip: 'Cambia el número: for one / for three / for four.' },
      { en: 'Could I see the menu, please?', es: '¿Podría ver el menú, por favor?', tip: '"Could I" es más educado que "Can I".' },
      { en: 'What do you recommend?', es: '¿Qué recomienda?', tip: 'Pregunta clave para descubrir el plato del lugar.' },
      { en: 'I would like the chicken with rice.', es: 'Quisiera el pollo con arroz.', tip: '"I would like" = forma educada de "I want".' },
      { en: 'I am allergic to peanuts.', es: 'Soy alérgica al maní.', tip: 'Cambia el alérgeno: nuts, dairy, gluten, seafood.' },
      { en: 'Is this dish spicy?', es: '¿Este plato es picante?', tip: 'Otras: salty, sweet, sour, vegetarian.' },
      { en: 'Could I have some water, please?', es: '¿Me podría dar agua, por favor?', tip: '"Some" = un poco. Útil para incontables.' },
      { en: 'I will have the same, please.', es: 'Yo querré lo mismo, por favor.', tip: 'Cuando quieres lo que pidió otra persona.' },
      { en: 'Is service included?', es: '¿La propina está incluida?', tip: '"Service" en el contexto del restaurante = propina/servicio.' },
      { en: 'Could we have the bill, please?', es: '¿Nos podría traer la cuenta, por favor?', tip: 'En US se dice "check" en lugar de "bill".' },
      { en: 'Can I pay by card?', es: '¿Puedo pagar con tarjeta?', tip: '"by card" / "in cash" / "with cash" — todas valen.' },
      { en: 'Keep the change.', es: 'Quédese con el cambio.', tip: 'Útil cuando dejas la propina en efectivo.' },
      { en: 'It was delicious, thank you.', es: 'Estuvo delicioso, gracias.', tip: 'Otras: amazing, great, lovely, wonderful.' },
      { en: 'I think there is a mistake on the bill.', es: 'Creo que hay un error en la cuenta.', tip: 'Forma educada de reclamar sin sonar agresivo.' },
      { en: 'Could you bring it to go?', es: '¿Lo puede traer para llevar?', tip: 'En UK: "to take away". En US: "to go".' },
    ]
  },
  {
    id: 'shopping', emoji: '🛒', title: 'Compras', subtitle: 'Tienda, talla, precio',
    color: 'from-violet-500 to-purple-500', bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700',
    phrases: [
      { en: 'I am just looking, thank you.', es: 'Solo estoy mirando, gracias.', tip: 'Para que no te insistan en la tienda.' },
      { en: 'How much is this?', es: '¿Cuánto cuesta esto?', tip: 'Para 1 cosa. Si son varias: "How much are these?".' },
      { en: 'Do you have this in a smaller size?', es: '¿Tienen esto en talla más pequeña?', tip: 'Cambia "smaller" por "bigger / different color".' },
      { en: 'Where is the fitting room?', es: '¿Dónde están los probadores?', tip: 'También: "changing room".' },
      { en: 'Can I try it on?', es: '¿Me lo puedo probar?', tip: '"Try on" = probar ropa/zapatos.' },
      { en: 'It does not fit me.', es: 'No me queda.', tip: '"Fit" = que sea de tu talla. "Suit" = que te quede bien estético.' },
      { en: 'It is too expensive for me.', es: 'Es muy caro para mí.', tip: 'Otras: too small, too tight, too loose.' },
      { en: 'Is it on sale?', es: '¿Está en oferta?', tip: '"on sale" = rebajado. "for sale" = a la venta (cuidado).' },
      { en: 'Do you accept credit cards?', es: '¿Aceptan tarjetas de crédito?', tip: 'Útil antes de elegir el método de pago.' },
      { en: 'Could I get a receipt, please?', es: '¿Me podría dar el recibo, por favor?', tip: 'Esencial si quieres hacer cambios después.' },
      { en: 'I would like to return this.', es: 'Quisiera devolver esto.', tip: '"Return" = devolver. "Exchange" = cambiar por otro.' },
      { en: 'It does not work.', es: 'No funciona.', tip: 'Para reclamar productos defectuosos.' },
      { en: 'Could I have a bag, please?', es: '¿Me podría dar una bolsa, por favor?', tip: 'En muchos países cobran las bolsas.' },
      { en: 'I will take it.', es: 'Me lo llevo.', tip: 'Cierras la compra con esta frase.' },
      { en: 'I will think about it.', es: 'Lo voy a pensar.', tip: 'Salida educada cuando no quieres comprar.' },
    ]
  },
  {
    id: 'directions', emoji: '🗺️', title: 'Direcciones', subtitle: 'Pedir y dar indicaciones',
    color: 'from-blue-500 to-cyan-500', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700',
    phrases: [
      { en: 'Excuse me, could you help me?', es: 'Disculpe, ¿me podría ayudar?', tip: 'Forma educada para iniciar cualquier conversación con un extraño.' },
      { en: 'How do I get to the train station?', es: '¿Cómo llego a la estación de tren?', tip: 'Cambia "train station" por cualquier lugar.' },
      { en: 'Where is the nearest pharmacy?', es: '¿Dónde está la farmacia más cercana?', tip: '"Nearest" = más cercano. Útil con bank, hospital, hotel.' },
      { en: 'Is it far from here?', es: '¿Está lejos de aquí?', tip: 'Respuesta típica: "It is 10 minutes walking."' },
      { en: 'Can I walk there?', es: '¿Puedo ir caminando?', tip: 'Para saber si necesitas transporte.' },
      { en: 'Turn left at the corner.', es: 'Gira a la izquierda en la esquina.', tip: 'Otros: turn right / go straight.' },
      { en: 'Go straight for two blocks.', es: 'Sigue derecho por dos cuadras.', tip: 'En UK dicen "streets" en vez de "blocks".' },
      { en: 'It is on the right side.', es: 'Está al lado derecho.', tip: 'Otras: on the left / on the corner.' },
      { en: 'It is across from the bank.', es: 'Está enfrente del banco.', tip: '"Across from" = enfrente. "Next to" = al lado.' },
      { en: 'It is between the bakery and the post office.', es: 'Está entre la panadería y el correo.', tip: '"Between A and B" — siempre con "and".' },
      { en: 'I think I am lost.', es: 'Creo que estoy perdida.', tip: 'Frase clave para pedir ayuda en cualquier ciudad.' },
      { en: 'Could you show me on the map?', es: '¿Me podría mostrar en el mapa?', tip: 'Si no entiendes las indicaciones verbales.' },
      { en: 'How long does it take to get there?', es: '¿Cuánto se demora en llegar?', tip: '"How long does it take" + infinitivo = duración.' },
      { en: 'Which bus goes to the airport?', es: '¿Qué bus va al aeropuerto?', tip: '"Which" cuando hay varias opciones.' },
      { en: 'Where can I catch a taxi?', es: '¿Dónde puedo coger un taxi?', tip: '"Catch" = coger/tomar transporte público.' },
    ]
  },
  {
    id: 'travel', emoji: '✈️', title: 'Viajes / Aeropuerto', subtitle: 'Vuelos, hotel, emergencias',
    color: 'from-sky-500 to-indigo-500', bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700',
    phrases: [
      { en: 'I have a reservation under the name García.', es: 'Tengo una reserva a nombre de García.', tip: '"Under the name" = a nombre de.' },
      { en: 'Where is the check-in counter?', es: '¿Dónde está el mostrador de check-in?', tip: 'En aeropuerto: check-in, gate, baggage claim.' },
      { en: 'My flight has been delayed.', es: 'Mi vuelo se ha retrasado.', tip: 'Pasiva en presente perfecto. Muy frecuente en aeropuertos.' },
      { en: 'I have lost my luggage.', es: 'He perdido mi equipaje.', tip: '"Luggage" es incontable: NO se dice "luggages".' },
      { en: 'Where can I get a taxi?', es: '¿Dónde puedo conseguir un taxi?', tip: 'A la salida del aeropuerto, esta es la primera frase útil.' },
      { en: 'Could I have a wake-up call at 7?', es: '¿Me podrían despertar a las 7?', tip: 'En el hotel, para que te llamen al cuarto.' },
      { en: 'Is breakfast included?', es: '¿Está incluido el desayuno?', tip: 'Pregunta clave al hacer check-in.' },
      { en: 'My room is too noisy.', es: 'Mi habitación es muy ruidosa.', tip: 'Otras quejas: too cold, too dirty, too small.' },
      { en: 'Could I get an extra towel?', es: '¿Me podrían dar otra toalla?', tip: '"Extra" = adicional. Pillow, blanket, towel.' },
      { en: 'I would like to extend my stay.', es: 'Quisiera extender mi estadía.', tip: '"Extend" = alargar. Útil en hoteles.' },
      { en: 'What time is check-out?', es: '¿A qué hora es el check-out?', tip: 'Normalmente entre 11 AM y 12 PM.' },
      { en: 'Is there free Wi-Fi?', es: '¿Hay Wi-Fi gratis?', tip: 'Pregunta universal. "Is there" = ¿hay?' },
      { en: 'Could you call a doctor?', es: '¿Podría llamar a un doctor?', tip: 'Emergencia médica en hotel.' },
      { en: 'I need to charge my phone.', es: 'Necesito cargar mi teléfono.', tip: '"Charger" = cargador. "Outlet/socket" = enchufe.' },
      { en: 'Could you call me a taxi, please?', es: '¿Me podría pedir un taxi, por favor?', tip: '"Call me a taxi" = pedirme un taxi.' },
    ]
  },
  {
    id: 'work', emoji: '💼', title: 'Trabajo / Reuniones', subtitle: 'Email, reuniones, llamadas',
    color: 'from-slate-600 to-gray-700', bg: 'bg-slate-50', border: 'border-slate-200', text: 'text-slate-700',
    phrases: [
      { en: 'Could we schedule a meeting for Monday?', es: '¿Podríamos agendar una reunión para el lunes?', tip: '"Schedule" = agendar. Útil para emails formales.' },
      { en: 'I am running a bit late, sorry.', es: 'Estoy un poco retrasada, disculpa.', tip: '"Running late" = ir tarde. Frase salvavidas.' },
      { en: 'Could you send me the report by Friday?', es: '¿Me podrías enviar el informe para el viernes?', tip: '"By Friday" = a más tardar el viernes.' },
      { en: 'I am working on it.', es: 'Estoy trabajando en eso.', tip: 'Respuesta cuando te preguntan por una tarea pendiente.' },
      { en: 'Let me check and get back to you.', es: 'Déjame revisar y te aviso.', tip: '"Get back to you" = volver a contactar.' },
      { en: 'Could you repeat that, please?', es: '¿Podrías repetir eso, por favor?', tip: 'Útil en llamadas cuando no entiendes.' },
      { en: 'Sorry, I did not catch that.', es: 'Disculpa, no entendí eso.', tip: 'Más natural que "I did not understand".' },
      { en: 'Could you speak more slowly, please?', es: '¿Podrías hablar más despacio, por favor?', tip: 'Esencial para reuniones en inglés.' },
      { en: 'I have a question about the project.', es: 'Tengo una pregunta sobre el proyecto.', tip: '"About" para introducir el tema.' },
      { en: 'I think we should consider another option.', es: 'Creo que deberíamos considerar otra opción.', tip: 'Forma educada de proponer una idea.' },
      { en: 'I agree with you, but...', es: 'Estoy de acuerdo contigo, pero...', tip: 'Para discrepar respetuosamente.' },
      { en: 'Could you clarify that, please?', es: '¿Podrías aclarar eso, por favor?', tip: 'Cuando algo no quedó claro.' },
      { en: 'I will follow up by email.', es: 'Te haré seguimiento por correo.', tip: '"Follow up" = dar seguimiento.' },
      { en: 'Let us touch base next week.', es: 'Hablemos la próxima semana.', tip: '"Touch base" = ponerse en contacto. Muy de oficina.' },
      { en: 'Sounds good to me.', es: 'Me parece bien.', tip: 'Forma corta de decir "estoy de acuerdo".' },
    ]
  },
  {
    id: 'social', emoji: '🤝', title: 'Social / Conocer Gente', subtitle: 'Saludos, presentaciones, charla',
    color: 'from-pink-500 to-rose-500', bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-700',
    phrases: [
      { en: 'Nice to meet you.', es: 'Encantada de conocerte.', tip: 'La primera vez. Después: "Nice to see you again".' },
      { en: 'How do you do?', es: '¿Cómo le va? (formal)', tip: 'Muy formal. Se responde con la misma frase.' },
      { en: 'What do you do for a living?', es: '¿A qué te dedicas?', tip: 'Pregunta común al conocer gente.' },
      { en: 'Where are you from?', es: '¿De dónde eres?', tip: 'Respuesta: "I am from Colombia."' },
      { en: 'How long have you been here?', es: '¿Hace cuánto estás aquí?', tip: 'Presente perfecto + "for/since".' },
      { en: 'I have lived here for two years.', es: 'He vivido aquí por dos años.', tip: '"For" + duración. "Since" + fecha de inicio.' },
      { en: 'Do you have any plans for the weekend?', es: '¿Tienes planes para el fin de semana?', tip: 'Conversación casual común.' },
      { en: 'It was nice talking to you.', es: 'Fue un gusto hablar contigo.', tip: 'Para despedirte de alguien que acabas de conocer.' },
      { en: 'Let us keep in touch.', es: 'Mantengamos el contacto.', tip: '"Keep in touch" = no perder el contacto.' },
      { en: 'Could I have your number?', es: '¿Me podrías dar tu número?', tip: 'Forma educada de pedir contacto.' },
      { en: 'I am sorry, I have to go.', es: 'Lo siento, me tengo que ir.', tip: 'Salida educada de cualquier conversación.' },
      { en: 'Take care!', es: '¡Cuídate!', tip: 'Despedida cariñosa, no formal.' },
      { en: 'How is it going?', es: '¿Cómo va todo?', tip: 'Más casual que "How are you?".' },
      { en: 'Long time no see!', es: '¡Cuánto tiempo!', tip: 'Cuando ves a alguien después de mucho.' },
      { en: 'Catch you later.', es: 'Hasta luego / nos vemos.', tip: 'Despedida muy informal entre amigos.' },
    ]
  },
  {
    id: 'health', emoji: '🩺', title: 'Salud / Doctor', subtitle: 'Síntomas, farmacia, urgencias',
    color: 'from-red-500 to-rose-600', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700',
    phrases: [
      { en: 'I do not feel well.', es: 'No me siento bien.', tip: 'Frase universal para empezar cualquier conversación de salud.' },
      { en: 'I have a headache.', es: 'Tengo dolor de cabeza.', tip: 'Otros: stomachache, toothache, backache.' },
      { en: 'I have a sore throat.', es: 'Me duele la garganta.', tip: '"Sore" = adolorido. Sore throat / sore back.' },
      { en: 'I have a fever.', es: 'Tengo fiebre.', tip: '"Fever" o "high temperature".' },
      { en: 'I feel dizzy.', es: 'Me siento mareada.', tip: '"Dizzy" = mareado. "Nauseous" = con náuseas.' },
      { en: 'I am allergic to penicillin.', es: 'Soy alérgica a la penicilina.', tip: 'Frase clave en cualquier hospital extranjero.' },
      { en: 'I need to see a doctor.', es: 'Necesito ver a un doctor.', tip: 'En urgencias, frase directa.' },
      { en: 'Where is the nearest hospital?', es: '¿Dónde está el hospital más cercano?', tip: 'Emergencia: combina con "emergency room" o "ER".' },
      { en: 'Could I have a prescription?', es: '¿Me podría dar una receta?', tip: '"Prescription" = receta médica.' },
      { en: 'How often should I take this?', es: '¿Cada cuánto debo tomar esto?', tip: 'Respuesta típica: "twice a day", "every 8 hours".' },
      { en: 'Is there a pharmacy nearby?', es: '¿Hay una farmacia cerca?', tip: 'En US: "drugstore" o "pharmacy".' },
      { en: 'My back hurts.', es: 'Me duele la espalda.', tip: '"Hurts" para dolor físico continuo.' },
      { en: 'I have been sick for three days.', es: 'Llevo enferma tres días.', tip: 'Presente perfecto continuo + "for".' },
      { en: 'Could you call an ambulance?', es: '¿Podría llamar una ambulancia?', tip: 'Emergencia. En US: 911. En UK: 999.' },
      { en: 'I think I broke my arm.', es: 'Creo que me rompí el brazo.', tip: '"Broke" = pasado de break. Útil en urgencias.' },
    ]
  },
  {
    id: 'phone', emoji: '📱', title: 'Teléfono / Internet', subtitle: 'Llamadas, mensajes, problemas',
    color: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700',
    phrases: [
      { en: 'Hello, this is María speaking.', es: 'Hola, habla María.', tip: 'Forma estándar de presentarse al contestar.' },
      { en: 'Could I speak to John, please?', es: '¿Podría hablar con John, por favor?', tip: 'Forma educada de preguntar por alguien.' },
      { en: 'Who is calling, please?', es: '¿De parte de quién, por favor?', tip: 'Cuando contestas y no sabes quién llama.' },
      { en: 'Could you hold on a moment?', es: '¿Podría esperar un momento?', tip: '"Hold on" = espere en línea.' },
      { en: 'I will call you back.', es: 'Te devolveré la llamada.', tip: '"Call back" = devolver llamada.' },
      { en: 'Could you leave a message?', es: '¿Podría dejar un mensaje?', tip: 'Cuando la persona no está disponible.' },
      { en: 'I think we have a bad connection.', es: 'Creo que tenemos mala conexión.', tip: 'Educado para cortar una llamada con problemas.' },
      { en: 'Could you speak up, please?', es: '¿Podría hablar más fuerte, por favor?', tip: '"Speak up" = hablar más alto.' },
      { en: 'I cannot hear you.', es: 'No te escucho.', tip: 'Directo y útil cuando hay ruido.' },
      { en: 'My phone is dying.', es: 'Mi teléfono se está apagando.', tip: '"Dying" = sin batería. Coloquial.' },
      { en: 'I need to charge my phone.', es: 'Necesito cargar mi teléfono.', tip: '"Charger" = cargador.' },
      { en: 'What is your Wi-Fi password?', es: '¿Cuál es la contraseña del Wi-Fi?', tip: 'Frase universal en cafés y hoteles.' },
      { en: 'The internet is not working.', es: 'El internet no funciona.', tip: 'Para reportar el problema.' },
      { en: 'Could you send me the link?', es: '¿Me podrías enviar el enlace?', tip: 'En reuniones online es muy frecuente.' },
      { en: 'I will text you later.', es: 'Te escribiré después.', tip: '"Text" como verbo = enviar mensaje de texto.' },
    ]
  },
  {
    id: 'emergency', emoji: '🚨', title: 'Emergencias', subtitle: 'Ayuda urgente, robo, problemas',
    color: 'from-red-600 to-orange-600', bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700',
    phrases: [
      { en: 'Help!', es: '¡Ayuda!', tip: 'Una palabra que se entiende en todo el mundo.' },
      { en: 'Call the police!', es: '¡Llamen a la policía!', tip: 'Para situaciones de seguridad.' },
      { en: 'I need help, please.', es: 'Necesito ayuda, por favor.', tip: 'Versión menos urgente y más educada.' },
      { en: 'Someone stole my wallet.', es: 'Alguien robó mi billetera.', tip: '"Stole" = pasado de steal.' },
      { en: 'I have lost my passport.', es: 'He perdido mi pasaporte.', tip: 'Combina con "Where is the embassy?".' },
      { en: 'Where is the embassy?', es: '¿Dónde está la embajada?', tip: 'Útil si pierdes documentos en el extranjero.' },
      { en: 'I do not speak English well.', es: 'No hablo inglés bien.', tip: 'Honesto. La gente bajará la velocidad.' },
      { en: 'Could you speak slower, please?', es: '¿Podría hablar más despacio, por favor?', tip: 'Frase salvavidas en cualquier conversación.' },
      { en: 'I am not feeling well.', es: 'No me siento bien.', tip: 'Universal para cualquier problema físico.' },
      { en: 'Is there anyone who speaks Spanish?', es: '¿Hay alguien que hable español?', tip: 'Última opción si no entiendes nada.' },
      { en: 'I am lost.', es: 'Estoy perdida.', tip: 'Dos palabras que abren ayuda en cualquier ciudad.' },
      { en: 'Could you call for help?', es: '¿Podría pedir ayuda?', tip: 'Cuando no puedes hacerlo tú misma.' },
      { en: 'There is a fire!', es: '¡Hay un incendio!', tip: 'Combina con "Call 911" / "Call the fire department".' },
      { en: 'Watch out!', es: '¡Cuidado!', tip: 'Para advertir un peligro inmediato.' },
      { en: 'I need a doctor immediately.', es: 'Necesito un doctor inmediatamente.', tip: '"Immediately" = ya, ahora.' },
    ]
  },
];

// Storage helpers para Spaced Repetition (sistema Leitner 5 cajas)
const STORAGE_KEY = 'verbospro_srs_v1';
const loadSRS = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { items: {}, streak: 0, lastStudy: null, totalSessions: 0 };
    return JSON.parse(raw);
  } catch { return { items: {}, streak: 0, lastStudy: null, totalSessions: 0 }; }
};
const saveSRS = (data) => { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {} };

// Días entre repeticiones según caja Leitner (1-5)
const LEITNER_INTERVALS = [0, 1, 3, 7, 14, 30];
const todayStr = () => new Date().toISOString().slice(0, 10);
const daysBetween = (d1, d2) => {
  if (!d1 || !d2) return 999;
  const ms = new Date(d2) - new Date(d1);
  return Math.floor(ms / (1000 * 60 * 60 * 24));
};

const familyMembers = [
  { en: 'grandfather', es: 'abuelo', emoji: '👴', tip: 'El padre de tu papá o mamá' },
  { en: 'grandmother', es: 'abuela', emoji: '👵', tip: 'La madre de tu papá o mamá' },
  { en: 'great-grandfather', es: 'bisabuelo', emoji: '👴', tip: 'El abuelo de tu papá o mamá' },
  { en: 'great-grandmother', es: 'bisabuela', emoji: '👵', tip: 'La abuela de tu papá o mamá' },
  { en: 'father', es: 'padre / papá', emoji: '👨', tip: 'Tu papá' },
  { en: 'mother', es: 'madre / mamá', emoji: '👩', tip: 'Tu mamá' },
  { en: 'parents', es: 'padres', emoji: '👨‍👩‍👧', tip: 'Tu papá y mamá juntos' },
  { en: 'son', es: 'hijo', emoji: '👦', tip: 'Hijo varón' },
  { en: 'daughter', es: 'hija', emoji: '👧', tip: 'Hija mujer' },
  { en: 'brother', es: 'hermano', emoji: '🧑', tip: 'Hermano varón' },
  { en: 'sister', es: 'hermana', emoji: '👩', tip: 'Hermana mujer' },
  { en: 'siblings', es: 'hermanos', emoji: '👫', tip: 'Hermano/s y hermana/s juntos' },
  { en: 'uncle', es: 'tío', emoji: '🧔', tip: 'Hermano de tu papá o mamá' },
  { en: 'aunt', es: 'tía', emoji: '👩‍🦱', tip: 'Hermana de tu papá o mamá' },
  { en: 'cousin (m)', es: 'primo', emoji: '🧒', tip: 'Hijo de tu tío o tía' },
  { en: 'cousin (f)', es: 'prima', emoji: '👧', tip: 'Hija de tu tío o tía' },
  { en: 'nephew', es: 'sobrino', emoji: '👦', tip: 'Hijo de tu hermano/a' },
  { en: 'niece', es: 'sobrina', emoji: '👧', tip: 'Hija de tu hermano/a' },
  { en: 'husband', es: 'esposo / marido', emoji: '💍', tip: 'Cónyuge masculino' },
  { en: 'wife', es: 'esposa', emoji: '💒', tip: 'Cónyuge femenino' },
  { en: 'boyfriend', es: 'novio', emoji: '💑', tip: 'Pareja masculina sentimental' },
  { en: 'girlfriend', es: 'novia', emoji: '💑', tip: 'Pareja femenina sentimental' },
  { en: 'father-in-law', es: 'suegro', emoji: '👨‍🦳', tip: 'Papá de tu pareja' },
  { en: 'mother-in-law', es: 'suegra', emoji: '👩‍🦳', tip: 'Mamá de tu pareja' },
  { en: 'brother-in-law', es: 'cuñado', emoji: '🧑', tip: 'Hermano de tu pareja' },
  { en: 'sister-in-law', es: 'cuñada', emoji: '👩', tip: 'Hermana de tu pareja' },
  { en: 'stepfather', es: 'padrastro', emoji: '👨', tip: 'Nuevo esposo de tu mamá' },
  { en: 'stepmother', es: 'madrastra', emoji: '👩', tip: 'Nueva esposa de tu papá' },
  { en: 'godfather', es: 'padrino', emoji: '🕊️', tip: 'Tu padrino de bautismo' },
  { en: 'godmother', es: 'madrina', emoji: '🕊️', tip: 'Tu madrina de bautismo' },
];

const clothingItems = [
  { en: 'shirt', es: 'camisa', emoji: '👔', tip: 'Prenda con botones para el torso' },
  { en: 't-shirt', es: 'camiseta', emoji: '👕', tip: 'Prenda sin botones de manga corta' },
  { en: 'blouse', es: 'blusa', emoji: '👚', tip: 'Camisa femenina elegante' },
  { en: 'pants / trousers', es: 'pantalones', emoji: '👖', tip: 'Prenda que cubre las piernas' },
  { en: 'jeans', es: 'jeans / vaqueros', emoji: '👖', tip: 'Pantalones de mezclilla' },
  { en: 'shorts', es: 'pantalones cortos', emoji: '🩳', tip: 'Pantalones que llegan a los muslos' },
  { en: 'dress', es: 'vestido', emoji: '👗', tip: 'Prenda de una pieza para mujer' },
  { en: 'skirt', es: 'falda', emoji: '👗', tip: 'Prenda que cubre desde la cintura' },
  { en: 'jacket', es: 'chaqueta / chamarra', emoji: '🧥', tip: 'Prenda corta para el frío' },
  { en: 'coat', es: 'abrigo', emoji: '🧥', tip: 'Prenda larga para el frío' },
  { en: 'raincoat', es: 'impermeable', emoji: '🌧️', tip: 'Abrigo para la lluvia' },
  { en: 'hoodie', es: 'sudadera con capucha', emoji: '🧥', tip: 'Suéter con capucha' },
  { en: 'sweater', es: 'suéter / jersey', emoji: '🧶', tip: 'Prenda tejida para el frío' },
  { en: 'vest', es: 'chaleco', emoji: '🦺', tip: 'Prenda sin mangas sobre la camisa' },
  { en: 'suit', es: 'traje', emoji: '🤵', tip: 'Conjunto formal de saco y pantalón' },
  { en: 'tie', es: 'corbata', emoji: '👔', tip: 'Accesorio de cuello formal' },
  { en: 'shoes', es: 'zapatos', emoji: '👟', tip: 'Calzado general' },
  { en: 'boots', es: 'botas', emoji: '👢', tip: 'Calzado que cubre el tobillo' },
  { en: 'sandals', es: 'sandalias', emoji: '👡', tip: 'Calzado abierto para el calor' },
  { en: 'sneakers', es: 'zapatillas / tenis', emoji: '👟', tip: 'Zapatos deportivos' },
  { en: 'socks', es: 'calcetines / medias', emoji: '🧦', tip: 'Prenda para los pies' },
  { en: 'underwear', es: 'ropa interior', emoji: '🩲', tip: 'Ropa que va debajo de todo' },
  { en: 'swimsuit', es: 'traje de baño', emoji: '🩱', tip: 'Ropa para nadar' },
  { en: 'pajamas', es: 'pijama', emoji: '😴', tip: 'Ropa para dormir' },
  { en: 'scarf', es: 'bufanda', emoji: '🧣', tip: 'Accesorio para el cuello en invierno' },
  { en: 'hat', es: 'sombrero', emoji: '🎩', tip: 'Accesorio para la cabeza' },
  { en: 'cap', es: 'gorra', emoji: '🧢', tip: 'Gorra deportiva con visera' },
  { en: 'gloves', es: 'guantes', emoji: '🧤', tip: 'Prenda para las manos en invierno' },
  { en: 'belt', es: 'cinturón', emoji: '🪡', tip: 'Accesorio para sujetar los pantalones' },
  { en: 'uniform', es: 'uniforme', emoji: '👮', tip: 'Ropa identificativa de trabajo o escuela' },
];

const pronounsItems = [
  // Demostrativos
  { en: 'this', es: 'este / esta / esto', emoji: '👇', tip: 'Cerca de mí, singular — "This is my book."' },
  { en: 'that', es: 'ese / esa / eso / aquel', emoji: '👉', tip: 'Lejos de mí, singular — "That car is fast."' },
  { en: 'these', es: 'estos / estas', emoji: '🫳', tip: 'Cerca de mí, plural — "These are my keys."' },
  { en: 'those', es: 'esos / esas / aquellos', emoji: '↗️', tip: 'Lejos de mí, plural — "Those houses are big."' },
  { en: 'here', es: 'aquí / acá', emoji: '📍', tip: 'Lugar donde estoy yo — "Come here!"' },
  { en: 'there', es: 'allí / allá / ahí', emoji: '🗺️', tip: 'Lugar alejado — "She is over there."' },
  // Pronombres personales - sujeto
  { en: 'I', es: 'yo', emoji: '🙋', tip: 'Pronombre sujeto de 1ª persona singular' },
  { en: 'you', es: 'tú / usted / vosotros', emoji: '👤', tip: 'Singular y plural, formal e informal' },
  { en: 'he', es: 'él', emoji: '👨', tip: 'Pronombre masculino 3ª persona singular' },
  { en: 'she', es: 'ella', emoji: '👩', tip: 'Pronombre femenino 3ª persona singular' },
  { en: 'it', es: '(neutro — cosas/animales)', emoji: '🐾', tip: 'Para objetos, animales y conceptos — no se traduce directo' },
  { en: 'we', es: 'nosotros / nosotras', emoji: '👥', tip: 'Pronombre sujeto 1ª persona plural' },
  { en: 'they', es: 'ellos / ellas', emoji: '👫', tip: 'Pronombre sujeto 3ª persona plural' },
  // Pronombres personales - objeto
  { en: 'me', es: 'me / a mí', emoji: '🙋‍♂️', tip: 'Objeto de 1ª persona — "Call me."' },
  { en: 'him', es: 'lo / le / a él', emoji: '👨‍💼', tip: 'Objeto masculino — "I saw him."' },
  { en: 'her', es: 'la / le / a ella', emoji: '👩‍💼', tip: 'Objeto femenino — "I called her."' },
  { en: 'us', es: 'nos / a nosotros', emoji: '👨‍👩‍👧', tip: 'Objeto plural 1ª persona — "Help us!"' },
  { en: 'them', es: 'los / les / a ellos', emoji: '🫂', tip: 'Objeto plural 3ª persona — "I know them."' },
  // Adjetivos posesivos
  { en: 'my', es: 'mi / mis', emoji: '🏠', tip: 'Posesivo de yo — "my house", "my books"' },
  { en: 'your', es: 'tu / tus / su / sus', emoji: '🎁', tip: 'Posesivo de you — "your car", "your ideas"' },
  { en: 'his', es: 'su / sus (de él)', emoji: '👨‍🎓', tip: 'Posesivo masculino — "his name", "his shoes"' },
  { en: 'her', es: 'su / sus (de ella)', emoji: '👩‍🎓', tip: 'Posesivo femenino — "her job", "her friends"' },
  { en: 'its', es: 'su / sus (neutro)', emoji: '🐕', tip: 'Posesivo neutro — "its tail", "its color"' },
  { en: 'our', es: 'nuestro / nuestra / nuestros', emoji: '🏡', tip: 'Posesivo de we — "our team", "our city"' },
  { en: 'their', es: 'su / sus (de ellos)', emoji: '👪', tip: 'Posesivo de they — "their house", "their ideas"' },
  // Pronombres posesivos
  { en: 'mine', es: 'mío / mía / míos / mías', emoji: '💎', tip: 'Posesivo independiente — "This book is mine."' },
  { en: 'yours', es: 'tuyo / tuya / tuyos', emoji: '🎀', tip: 'Posesivo independiente — "Is this pen yours?"' },
  { en: 'his (pron.)', es: 'suyo / suya (de él)', emoji: '🏆', tip: 'Posesivo independiente — "That car is his."' },
  { en: 'hers', es: 'suyo / suya (de ella)', emoji: '👑', tip: 'Posesivo independiente — "The bag is hers."' },
  { en: 'ours', es: 'nuestro / nuestra / nuestros', emoji: '🤝', tip: 'Posesivo independiente — "The victory is ours!"' },
  { en: 'theirs', es: 'suyo / suya (de ellos)', emoji: '🌍', tip: 'Posesivo independiente — "The decision is theirs."' },
  // Palabras de pregunta
  { en: 'what', es: 'qué', emoji: '❓', tip: 'Pregunta por cosas — "What is this?"' },
  { en: 'who', es: 'quién / quiénes', emoji: '🧐', tip: 'Pregunta por personas — "Who called me?"' },
  { en: 'where', es: 'dónde', emoji: '📌', tip: 'Pregunta por lugar — "Where are you?"' },
  { en: 'when', es: 'cuándo', emoji: '🕐', tip: 'Pregunta por tiempo — "When did you arrive?"' },
  { en: 'why', es: 'por qué', emoji: '🤔', tip: 'Pregunta por razón — "Why are you sad?"' },
  { en: 'how', es: 'cómo', emoji: '🔧', tip: 'Pregunta por modo — "How do you do it?"' },
  { en: 'which', es: 'cuál / cuáles', emoji: '🎯', tip: 'Elige entre opciones — "Which one do you prefer?"' },
  { en: 'whose', es: 'de quién', emoji: '🔑', tip: 'Pregunta por posesión — "Whose bag is this?"' },
  { en: 'how much', es: 'cuánto / cuánta', emoji: '💰', tip: 'Cantidad incontable — "How much water?"' },
  { en: 'how many', es: 'cuántos / cuántas', emoji: '🔢', tip: 'Cantidad contable — "How many apples?"' },
];

const vocabCategories = [
  { id: 'family',   title: 'La Familia',   subtitle: 'Family Members',        emoji: '👨‍👩‍👧‍👦', data: familyMembers,  color: 'from-rose-500 to-pink-500',    bg: 'bg-rose-50',   border: 'border-rose-200',   text: 'text-rose-700'   },
  { id: 'clothing', title: 'La Ropa',      subtitle: 'Clothing Items',         emoji: '👗',        data: clothingItems,  color: 'from-violet-500 to-purple-500', bg: 'bg-violet-50', border: 'border-violet-200', text: 'text-violet-700' },
  { id: 'pronouns', title: 'Pronombres',   subtitle: 'This, That, Who, My...', emoji: '💬',        data: pronounsItems,  color: 'from-teal-500 to-cyan-500',    bg: 'bg-teal-50',   border: 'border-teal-200',   text: 'text-teal-700'   },
];

// Oraciones de relleno para práctica en contexto
const contextPhrases = [
  // --- FAMILIA ---
  { sentence: 'My ___ always tells stories about the old days.',         answer: 'grandfather', hint: 'abuelo',          emoji: '👴', category: 'family'   },
  { sentence: 'My ___ makes the most delicious soup in the family.',     answer: 'grandmother', hint: 'abuela',          emoji: '👵', category: 'family'   },
  { sentence: 'My ___ taught me how to ride a bike when I was six.',     answer: 'father',      hint: 'padre / papá',    emoji: '👨', category: 'family'   },
  { sentence: 'My ___ called me three times today to check on me.',      answer: 'mother',      hint: 'madre / mamá',    emoji: '👩', category: 'family'   },
  { sentence: 'My younger ___ broke my favorite mug this morning.',      answer: 'brother',     hint: 'hermano',         emoji: '🧑', category: 'family'   },
  { sentence: 'My ___ and I stayed up late watching movies last night.',  answer: 'sister',      hint: 'hermana',         emoji: '👩', category: 'family'   },
  { sentence: 'My ___ took us fishing every summer when we were kids.',  answer: 'uncle',       hint: 'tío',             emoji: '🧔', category: 'family'   },
  { sentence: 'My ___ sent me a lovely gift for my birthday.',           answer: 'aunt',        hint: 'tía',             emoji: '👩‍🦱', category: 'family'  },
  { sentence: 'Their ___ won first prize at the school competition.',     answer: 'daughter',    hint: 'hija',            emoji: '👧', category: 'family'   },
  { sentence: 'Her ___ cooked a special dinner for the whole family.',   answer: 'husband',     hint: 'esposo / marido', emoji: '💍', category: 'family'   },
  { sentence: 'His ___ is a nurse at the local hospital.',               answer: 'wife',        hint: 'esposa',          emoji: '💒', category: 'family'   },
  { sentence: 'My ___ and I used to play together every weekend.',       answer: 'cousin (m)',  hint: 'primo',           emoji: '🧒', category: 'family'   },
  { sentence: 'My little ___ loves dinosaurs and space rockets.',        answer: 'nephew',      hint: 'sobrino',         emoji: '👦', category: 'family'   },
  { sentence: 'My ___ gave me a necklace when I was baptized.',          answer: 'godmother',   hint: 'madrina',         emoji: '🕊️', category: 'family'  },
  { sentence: 'She introduced her ___ to her parents at dinner.',        answer: 'boyfriend',   hint: 'novio',           emoji: '💑', category: 'family'   },
  // --- ROPA ---
  { sentence: 'He wore a crisp white ___ under his jacket.',             answer: 'shirt',       hint: 'camisa',                   emoji: '👔', category: 'clothing' },
  { sentence: 'She looked stunning in her long red ___ at the party.',   answer: 'dress',       hint: 'vestido',                  emoji: '👗', category: 'clothing' },
  { sentence: 'It is cold — put on your ___ before leaving the house.',  answer: 'jacket',      hint: 'chaqueta / chamarra',      emoji: '🧥', category: 'clothing' },
  { sentence: 'She bought new leather ___ for the rainy season.',        answer: 'boots',       hint: 'botas',                    emoji: '👢', category: 'clothing' },
  { sentence: 'His ___ did not match — one blue and one green.',         answer: 'socks',       hint: 'calcetines / medias',      emoji: '🧦', category: 'clothing' },
  { sentence: 'She wore a wide straw ___ to protect from the sun.',      answer: 'hat',         hint: 'sombrero',                 emoji: '🎩', category: 'clothing' },
  { sentence: 'He forgot his ___ and his pants kept falling down.',      answer: 'belt',        hint: 'cinturón',                 emoji: '🪡', category: 'clothing' },
  { sentence: 'She wrapped her warm ___ tightly around her neck.',       answer: 'scarf',       hint: 'bufanda',                  emoji: '🧣', category: 'clothing' },
  { sentence: 'He bought a dark blue ___ for the job interview.',        answer: 'suit',        hint: 'traje',                    emoji: '🤵', category: 'clothing' },
  { sentence: 'She wore ripped ___ and a white t-shirt to the concert.', answer: 'jeans',       hint: 'jeans / vaqueros',         emoji: '👖', category: 'clothing' },
  { sentence: 'He always wears his basketball ___ backwards.',           answer: 'cap',         hint: 'gorra',                    emoji: '🧢', category: 'clothing' },
  { sentence: 'She pulled her ___ over her head before going for a run.',answer: 'hoodie',      hint: 'sudadera con capucha',     emoji: '🧥', category: 'clothing' },
  { sentence: 'He put on thick ___ before going out in the snow.',       answer: 'gloves',      hint: 'guantes',                  emoji: '🧤', category: 'clothing' },
  { sentence: 'The children wore their school ___ every single day.',    answer: 'uniform',     hint: 'uniforme',                 emoji: '👮', category: 'clothing' },
  { sentence: 'She packed her ___ because the hotel had a pool.',        answer: 'swimsuit',    hint: 'traje de baño',            emoji: '🩱', category: 'clothing' },
  // --- PRONOMBRES ---
  { sentence: '___ is the best movie I have ever seen!',                 answer: 'this',        hint: 'este / esta / esto',       emoji: '👇', category: 'pronouns' },
  { sentence: 'Look at ___ mountain over there — it is enormous!',       answer: 'that',        hint: 'ese / aquel',              emoji: '👉', category: 'pronouns' },
  { sentence: 'Are ___ your keys on the kitchen table?',                 answer: 'these',       hint: 'estos / estas',            emoji: '🫳', category: 'pronouns' },
  { sentence: '___ dark clouds mean it will rain very soon.',             answer: 'those',       hint: 'esos / aquellos',          emoji: '↗️', category: 'pronouns' },
  { sentence: 'Come ___! I have a surprise to show you.',                answer: 'here',        hint: 'aquí / acá',               emoji: '📍', category: 'pronouns' },
  { sentence: '___ called you so early this morning?',                   answer: 'who',         hint: 'quién',                    emoji: '🧐', category: 'pronouns' },
  { sentence: '___ is your favorite subject at school?',                 answer: 'what',        hint: 'qué',                      emoji: '❓', category: 'pronouns' },
  { sentence: '___ did you put my phone? I cannot find it.',             answer: 'where',       hint: 'dónde',                    emoji: '📌', category: 'pronouns' },
  { sentence: '___ does the party start tonight?',                       answer: 'when',        hint: 'cuándo',                   emoji: '🕐', category: 'pronouns' },
  { sentence: '___ are you always late to our meetings?',                answer: 'why',         hint: 'por qué',                  emoji: '🤔', category: 'pronouns' },
  { sentence: 'I forgot ___ umbrella at the office again.',              answer: 'my',          hint: 'mi / mis',                 emoji: '🏠', category: 'pronouns' },
  { sentence: 'The children left ___ toys all over the floor.',          answer: 'their',       hint: 'su / sus (de ellos)',       emoji: '👪', category: 'pronouns' },
  { sentence: 'That red pen is ___. Please give it back.',               answer: 'mine',        hint: 'mío / mía',                emoji: '💎', category: 'pronouns' },
  { sentence: '___ jacket is this? It was left on the chair.',           answer: 'whose',       hint: 'de quién',                 emoji: '🔑', category: 'pronouns' },
  { sentence: '___ students are there in your English class?',           answer: 'how many',    hint: 'cuántos / cuántas',        emoji: '🔢', category: 'pronouns' },
];

export default function App() {
  const [view, setView] = useState('home');
  const [selectedGroup, setSelectedGroup] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('irregular');

  const [isFlipped, setIsFlipped] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({ inf: '', past: '', part: '' });
  const [quizStatus, setQuizStatus] = useState('idle');
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const [masterHintVisible, setMasterHintVisible] = useState(false);
  const [masterRound, setMasterRound] = useState(1);
  const [masterWrongVerbs, setMasterWrongVerbs] = useState([]);
  const [masterRound1Score, setMasterRound1Score] = useState(0);
  const [masterRound1Total, setMasterRound1Total] = useState(0);
  const [activeFeedback, setActiveFeedback] = useState({ tip: '', sentence: '' });

  // Vocabulario
  const [vocabSection, setVocabSection] = useState(null);
  const [vocabMode, setVocabMode] = useState(null);
  const [vocabIndex, setVocabIndex] = useState(0);
  const [vocabIsFlipped, setVocabIsFlipped] = useState(false);
  const [vocabQuizOptions, setVocabQuizOptions] = useState([]);
  const [vocabQuizSelected, setVocabQuizSelected] = useState(null);
  const [vocabQuizStatus, setVocabQuizStatus] = useState('idle');
  const [vocabScore, setVocabScore] = useState(0);
  const [vocabFinished, setVocabFinished] = useState(false);
  const [vocabDirection, setVocabDirection] = useState('es-en'); // 'es-en' | 'en-es'

  // Práctica en contexto (oraciones)
  const [ctxItems, setCtxItems] = useState([]);
  const [ctxIndex, setCtxIndex] = useState(0);
  const [ctxScore, setCtxScore] = useState(0);
  const [ctxSelected, setCtxSelected] = useState(null);
  const [ctxStatus, setCtxStatus] = useState('idle');
  const [ctxFinished, setCtxFinished] = useState(false);
  const [ctxOptions, setCtxOptions] = useState([]);
  const [ctxCatId, setCtxCatId] = useState(null);
  const [ctxWrong, setCtxWrong] = useState([]);

  const [sentenceInput, setSentenceInput] = useState('');
  const [sentenceStatus, setSentenceStatus] = useState('idle');
  const [sentenceFeedback, setSentenceFeedback] = useState('');
  const [targetTense, setTargetTense] = useState('past');

  const [auxPracticeVerbs, setAuxPracticeVerbs] = useState([]);
  const [auxPracticeIndex, setAuxPracticeIndex] = useState(0);
  const [auxInput, setAuxInput] = useState('');
  const [auxStatus, setAuxStatus] = useState('idle');
  const [auxFeedback, setAuxFeedback] = useState('');
  const [currentAuxRule, setCurrentAuxRule] = useState(null);
  const [auxQuizFinished, setAuxQuizFinished] = useState(false);
  const [auxScore, setAuxScore] = useState(0);

  const [masterSelectedGroups, setMasterSelectedGroups] = useState(verbGroups.map(g => g.id));

  // Gramática Esencial
  const [grammarView, setGrammarView] = useState('home'); // 'home' | 'study' | 'quiz'
  const [selectedGrammarTopic, setSelectedGrammarTopic] = useState(null);
  const [grammarCardIndex, setGrammarCardIndex] = useState(0);
  const [grammarIsFlipped, setGrammarIsFlipped] = useState(false);
  const [grammarQuizIndex, setGrammarQuizIndex] = useState(0);
  const [grammarQuizSelected, setGrammarQuizSelected] = useState(null);
  const [grammarQuizStatus, setGrammarQuizStatus] = useState('idle');
  const [grammarQuizScore, setGrammarQuizScore] = useState(0);
  const [grammarQuizFinished, setGrammarQuizFinished] = useState(false);

  // Auxiliares: tabs y práctica rápida
  const [auxTab, setAuxTab] = useState('learn'); // 'learn' | 'quick' | 'full'
  const [auxSelectedRules, setAuxSelectedRules] = useState(['do_does', 'did', 'perfect', 'modal']);
  const [auxQuickVerbs, setAuxQuickVerbs] = useState([]);
  const [auxQuickIndex, setAuxQuickIndex] = useState(0);
  const [auxQuickSelected, setAuxQuickSelected] = useState(null);
  const [auxQuickStatus, setAuxQuickStatus] = useState('idle');
  const [auxQuickScore, setAuxQuickScore] = useState(0);
  const [auxQuickFinished, setAuxQuickFinished] = useState(false);
  const [auxQuickRule, setAuxQuickRule] = useState(null);
  const [auxQuickOptions, setAuxQuickOptions] = useState([]);

  // Plan Diario / Spaced Repetition (Leitner)
  const [srsData, setSrsData] = useState(loadSRS());
  const [dailyItems, setDailyItems] = useState([]);
  const [dailyIndex, setDailyIndex] = useState(0);
  const [dailyStatus, setDailyStatus] = useState('idle');
  const [dailySelected, setDailySelected] = useState(null);
  const [dailyOptions, setDailyOptions] = useState([]);
  const [dailyFinished, setDailyFinished] = useState(false);
  const [dailyStartScore, setDailyStartScore] = useState(0);
  const [dailyCorrect, setDailyCorrect] = useState(0);

  // Phrasal Verbs B1
  const [phrasalGroupId, setPhrasalGroupId] = useState(null);
  const [phrasalMode, setPhrasalMode] = useState(null); // 'study' | 'quiz'
  const [phrasalIndex, setPhrasalIndex] = useState(0);
  const [phrasalFlipped, setPhrasalFlipped] = useState(false);
  const [phrasalQuizOptions, setPhrasalQuizOptions] = useState([]);
  const [phrasalQuizSelected, setPhrasalQuizSelected] = useState(null);
  const [phrasalQuizStatus, setPhrasalQuizStatus] = useState('idle');
  const [phrasalScore, setPhrasalScore] = useState(0);
  const [phrasalFinished, setPhrasalFinished] = useState(false);

  // Modo Express 3 min
  const [expressItems, setExpressItems] = useState([]);
  const [expressIndex, setExpressIndex] = useState(0);
  const [expressOptions, setExpressOptions] = useState([]);
  const [expressSelected, setExpressSelected] = useState(null);
  const [expressStatus, setExpressStatus] = useState('idle');
  const [expressScore, setExpressScore] = useState(0);
  const [expressFinished, setExpressFinished] = useState(false);
  const [expressTimeLeft, setExpressTimeLeft] = useState(180);
  const [expressTimerActive, setExpressTimerActive] = useState(false);

  // Frases Cotidianas (Survival B1)
  const [survivalCatId, setSurvivalCatId] = useState(null);
  const [survivalMode, setSurvivalMode] = useState(null); // 'study' | 'quiz'
  const [survivalIndex, setSurvivalIndex] = useState(0);
  const [survivalFlipped, setSurvivalFlipped] = useState(false);
  const [survivalQuizDir, setSurvivalQuizDir] = useState('es-en');
  const [survivalQuizOptions, setSurvivalQuizOptions] = useState([]);
  const [survivalQuizSelected, setSurvivalQuizSelected] = useState(null);
  const [survivalQuizStatus, setSurvivalQuizStatus] = useState('idle');
  const [survivalScore, setSurvivalScore] = useState(0);
  const [survivalFinished, setSurvivalFinished] = useState(false);

  // Listening / Dictado
  const [listenTopic, setListenTopic] = useState('all');
  const [listenLevel, setListenLevel] = useState('all');
  const [listenItems, setListenItems] = useState([]);
  const [listenIndex, setListenIndex] = useState(0);
  const [listenInput, setListenInput] = useState('');
  const [listenStatus, setListenStatus] = useState('idle');
  const [listenScore, setListenScore] = useState(0);
  const [listenFinished, setListenFinished] = useState(false);
  const [listenSpeed, setListenSpeed] = useState(0.9);
  const [listenShowHint, setListenShowHint] = useState(false);

  // Tiempos Verbales (Past/Present/Future)
  const [tenseTab, setTenseTab] = useState('learn'); // 'learn' | 'detect'
  const [tenseDetectItems, setTenseDetectItems] = useState([]);
  const [tenseDetectIndex, setTenseDetectIndex] = useState(0);
  const [tenseDetectScore, setTenseDetectScore] = useState(0);
  const [tenseDetectSelected, setTenseDetectSelected] = useState(null);
  const [tenseDetectStatus, setTenseDetectStatus] = useState('idle');
  const [tenseDetectFinished, setTenseDetectFinished] = useState(false);
  const [tenseDetectOptions, setTenseDetectOptions] = useState([]);
  const [tenseDetectWrong, setTenseDetectWrong] = useState([]);

  const infInputRef = useRef(null);
  const pastInputRef = useRef(null);
  const auxInputRef = useRef(null);
  const sentenceInputRef = useRef(null);

  const playAudio = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Cronómetro del Modo Express
  useEffect(() => {
    if (!expressTimerActive || expressFinished) return;
    if (expressTimeLeft <= 0) {
      setExpressFinished(true);
      setExpressTimerActive(false);
      return;
    }
    const t = setTimeout(() => setExpressTimeLeft(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [expressTimeLeft, expressTimerActive, expressFinished]);

  const openGroup = (group, mode) => {
    setSelectedGroup(group);
    setCurrentIndex(0);
    setView(mode);
    setIsFlipped(false);
    setQuizAnswers({ inf: '', past: '', part: '' });
    setQuizStatus('idle');
    setScore(0);
    setQuizFinished(false);
    setSentenceInput('');
    setSentenceStatus('idle');
    setTargetTense('past');
    setHintUsed(false);
  };

  const openMasterSetup = () => setView('master-setup');

  // Vocabulario helpers
  // dir: 'es-en' = muestra español, elige inglés | 'en-es' = muestra inglés, elige español
  const buildVocabOptions = (catId, index, dir) => {
    const cat = vocabCategories.find(c => c.id === catId);
    const data = cat.data;
    const field = dir === 'es-en' ? 'en' : 'es';
    const correct = data[index][field];
    const others = data.filter((_, i) => i !== index).map(w => w[field]).sort(() => 0.5 - Math.random()).slice(0, 3);
    setVocabQuizOptions([correct, ...others].sort(() => 0.5 - Math.random()));
  };

  const openVocab = (catId, mode, dir = 'es-en') => {
    setVocabSection(catId);
    setVocabMode(mode);
    setVocabDirection(dir);
    setVocabIndex(0);
    setVocabIsFlipped(false);
    setVocabScore(0);
    setVocabFinished(false);
    setVocabQuizSelected(null);
    setVocabQuizStatus('idle');
    if (mode === 'quiz') buildVocabOptions(catId, 0, dir);
    setView('vocab');
  };

  const handleVocabAnswer = (option) => {
    if (vocabQuizStatus !== 'idle') return;
    const cat = vocabCategories.find(c => c.id === vocabSection);
    const word = cat.data[vocabIndex];
    const correctAnswer = vocabDirection === 'es-en' ? word.en : word.es;
    setVocabQuizSelected(option);
    if (option === correctAnswer) {
      setVocabQuizStatus('correct');
      setVocabScore(prev => prev + 1);
      playAudio(word.en);
    } else {
      setVocabQuizStatus('incorrect');
      playAudio('Try again');
    }
  };

  const nextVocabQuestion = () => {
    const cat = vocabCategories.find(c => c.id === vocabSection);
    if (vocabIndex < cat.data.length - 1) {
      const next = vocabIndex + 1;
      setVocabIndex(next);
      setVocabQuizSelected(null);
      setVocabQuizStatus('idle');
      buildVocabOptions(vocabSection, next, vocabDirection);
    } else {
      setVocabFinished(true);
    }
  };
  // Contexto helpers
  const buildCtxOptions = (phrase, pool) => {
    const sameCat = pool.filter(p => p.category === phrase.category && p.answer !== phrase.answer);
    const distractors = sameCat.sort(() => 0.5 - Math.random()).slice(0, 3).map(p => p.answer);
    if (distractors.length < 3) {
      const extra = pool.filter(p => p.answer !== phrase.answer && !distractors.includes(p.answer))
        .sort(() => 0.5 - Math.random()).slice(0, 3 - distractors.length).map(p => p.answer);
      distractors.push(...extra);
    }
    return [phrase.answer, ...distractors].sort(() => 0.5 - Math.random());
  };

  const startContext = (catId) => {
    const pool = (catId === 'mixed' ? contextPhrases : contextPhrases.filter(p => p.category === catId))
      .sort(() => 0.5 - Math.random());
    setCtxItems(pool);
    setCtxCatId(catId);
    setCtxIndex(0);
    setCtxScore(0);
    setCtxSelected(null);
    setCtxStatus('idle');
    setCtxFinished(false);
    setCtxWrong([]);
    setCtxOptions(buildCtxOptions(pool[0], pool));
    setView('vocab-context');
  };

  const handleCtxAnswer = (option) => {
    if (ctxStatus !== 'idle') return;
    const phrase = ctxItems[ctxIndex];
    setCtxSelected(option);
    if (option === phrase.answer) {
      setCtxStatus('correct');
      setCtxScore(prev => prev + 1);
      playAudio(phrase.answer);
    } else {
      setCtxStatus('incorrect');
      setCtxWrong(prev => [...prev, phrase]);
      playAudio('Try again');
    }
  };

  const nextCtxQuestion = () => {
    if (ctxIndex < ctxItems.length - 1) {
      const next = ctxIndex + 1;
      setCtxIndex(next);
      setCtxSelected(null);
      setCtxStatus('idle');
      setCtxOptions(buildCtxOptions(ctxItems[next], ctxItems));
    } else {
      setCtxFinished(true);
    }
  };

  const openAuxiliaries = () => { setView('auxiliaries'); setAuxTab('learn'); };
  const goBack = () => { setView('home'); setSelectedGroup(null); setAuxTab('learn'); };

  // --- Tiempos Verbales ---
  const openTenses = () => { setView('tenses'); setTenseTab('learn'); };

  const buildTenseOptions = (correctId) => {
    const others = tenseTopics.filter(t => t.id !== correctId).sort(() => 0.5 - Math.random()).slice(0, 3);
    const opts = [...others.map(t => t.id), correctId].sort(() => 0.5 - Math.random());
    return opts;
  };

  const startTenseDetector = () => {
    const pool = [...tenseDetectorPhrases].sort(() => 0.5 - Math.random()).slice(0, 12);
    setTenseDetectItems(pool);
    setTenseDetectIndex(0);
    setTenseDetectScore(0);
    setTenseDetectSelected(null);
    setTenseDetectStatus('idle');
    setTenseDetectFinished(false);
    setTenseDetectWrong([]);
    setTenseDetectOptions(buildTenseOptions(pool[0].tenseId));
    setTenseTab('detect');
  };

  const handleTenseDetectAnswer = (tenseId) => {
    if (tenseDetectStatus !== 'idle') return;
    const item = tenseDetectItems[tenseDetectIndex];
    setTenseDetectSelected(tenseId);
    if (tenseId === item.tenseId) {
      setTenseDetectStatus('correct');
      setTenseDetectScore(prev => prev + 1);
    } else {
      setTenseDetectStatus('incorrect');
      setTenseDetectWrong(prev => [...prev, item]);
    }
  };

  const nextTenseDetect = () => {
    if (tenseDetectIndex < tenseDetectItems.length - 1) {
      const next = tenseDetectIndex + 1;
      setTenseDetectIndex(next);
      setTenseDetectSelected(null);
      setTenseDetectStatus('idle');
      setTenseDetectOptions(buildTenseOptions(tenseDetectItems[next].tenseId));
    } else {
      setTenseDetectFinished(true);
    }
  };

  // --- Frases Cotidianas (Survival) ---
  const openSurvival = () => { setView('survival'); setSurvivalCatId(null); setSurvivalMode(null); };

  const startSurvivalCategory = (catId, mode, dir = 'es-en') => {
    setSurvivalCatId(catId);
    setSurvivalMode(mode);
    setSurvivalIndex(0);
    setSurvivalFlipped(false);
    setSurvivalQuizDir(dir);
    setSurvivalQuizSelected(null);
    setSurvivalQuizStatus('idle');
    setSurvivalScore(0);
    setSurvivalFinished(false);
    if (mode === 'quiz') {
      const cat = survivalCategories.find(c => c.id === catId);
      if (cat) buildSurvivalOptions(cat, 0, dir);
    }
  };

  const buildSurvivalOptions = (cat, idx, dir) => {
    const correct = dir === 'es-en' ? cat.phrases[idx].en : cat.phrases[idx].es;
    const others = cat.phrases.filter((_, i) => i !== idx).sort(() => 0.5 - Math.random()).slice(0, 3);
    const wrong = others.map(p => dir === 'es-en' ? p.en : p.es);
    const opts = [correct, ...wrong].sort(() => 0.5 - Math.random());
    setSurvivalQuizOptions(opts);
  };

  const handleSurvivalAnswer = (option) => {
    if (survivalQuizStatus !== 'idle') return;
    const cat = survivalCategories.find(c => c.id === survivalCatId);
    const correct = survivalQuizDir === 'es-en' ? cat.phrases[survivalIndex].en : cat.phrases[survivalIndex].es;
    setSurvivalQuizSelected(option);
    if (option === correct) {
      setSurvivalQuizStatus('correct');
      setSurvivalScore(prev => prev + 1);
      playAudio(cat.phrases[survivalIndex].en);
    } else {
      setSurvivalQuizStatus('incorrect');
    }
  };

  const nextSurvival = () => {
    const cat = survivalCategories.find(c => c.id === survivalCatId);
    if (!cat) return;
    if (survivalIndex < cat.phrases.length - 1) {
      const next = survivalIndex + 1;
      setSurvivalIndex(next);
      setSurvivalFlipped(false);
      setSurvivalQuizSelected(null);
      setSurvivalQuizStatus('idle');
      if (survivalMode === 'quiz') buildSurvivalOptions(cat, next, survivalQuizDir);
    } else {
      if (survivalMode === 'quiz') setSurvivalFinished(true);
    }
  };

  // --- Phrasal Verbs ---
  const openPhrasal = () => { setView('phrasal'); setPhrasalGroupId(null); setPhrasalMode(null); };

  const startPhrasalGroup = (groupId, mode) => {
    setPhrasalGroupId(groupId);
    setPhrasalMode(mode);
    setPhrasalIndex(0);
    setPhrasalFlipped(false);
    setPhrasalQuizSelected(null);
    setPhrasalQuizStatus('idle');
    setPhrasalScore(0);
    setPhrasalFinished(false);
    if (mode === 'quiz') {
      const g = phrasalGroups.find(x => x.id === groupId);
      if (g) buildPhrasalOptions(g, 0);
    }
  };

  const buildPhrasalOptions = (group, idx) => {
    const correct = group.verbs[idx].es;
    // Mezclar también con phrasals de otros grupos para mayor desafío
    const allOthers = phrasalGroups.flatMap(g => g.verbs).filter(v => v.es !== correct);
    const wrong = allOthers.sort(() => 0.5 - Math.random()).slice(0, 3).map(v => v.es);
    const opts = [correct, ...wrong].sort(() => 0.5 - Math.random());
    setPhrasalQuizOptions(opts);
  };

  const handlePhrasalAnswer = (option) => {
    if (phrasalQuizStatus !== 'idle') return;
    const g = phrasalGroups.find(x => x.id === phrasalGroupId);
    const correct = g.verbs[phrasalIndex].es;
    setPhrasalQuizSelected(option);
    if (option === correct) {
      setPhrasalQuizStatus('correct');
      setPhrasalScore(prev => prev + 1);
      playAudio(g.verbs[phrasalIndex].phrasal);
    } else {
      setPhrasalQuizStatus('incorrect');
    }
  };

  const nextPhrasal = () => {
    const g = phrasalGroups.find(x => x.id === phrasalGroupId);
    if (!g) return;
    if (phrasalIndex < g.verbs.length - 1) {
      const next = phrasalIndex + 1;
      setPhrasalIndex(next);
      setPhrasalFlipped(false);
      setPhrasalQuizSelected(null);
      setPhrasalQuizStatus('idle');
      if (phrasalMode === 'quiz') buildPhrasalOptions(g, next);
    } else {
      if (phrasalMode === 'quiz') setPhrasalFinished(true);
    }
  };

  // --- Modo Express (3 minutos, mezcla todo) ---
  const buildExpressPool = () => {
    const pool = [];
    // Verbos irregulares: pasado
    verbGroups.filter(g => g.type === 'irregular').forEach(g => {
      g.verbs.forEach(v => {
        const correct = typeof v.past === 'string' ? v.past.split('/')[0].trim() : v.past;
        pool.push({
          type: 'verb',
          question: `Pasado de "${v.inf}"`,
          subtitle: v.es,
          emoji: v.emoji,
          correct,
          tip: v.tip,
        });
      });
    });
    // Frases cotidianas (es → en)
    survivalCategories.forEach(cat => {
      cat.phrases.forEach(p => {
        pool.push({
          type: 'phrase',
          question: p.es,
          subtitle: cat.title,
          emoji: cat.emoji,
          correct: p.en,
          tip: p.tip,
        });
      });
    });
    // Phrasal verbs
    phrasalGroups.forEach(g => {
      g.verbs.forEach(p => {
        pool.push({
          type: 'phrasal',
          question: `Phrasal: "${p.phrasal}"`,
          subtitle: g.title,
          emoji: '🔗',
          correct: p.es,
          tip: p.tip,
        });
      });
    });
    return pool;
  };

  const startExpress = () => {
    const pool = buildExpressPool();
    const session = pool.sort(() => 0.5 - Math.random()).slice(0, 15);
    setExpressItems(session);
    setExpressIndex(0);
    setExpressSelected(null);
    setExpressStatus('idle');
    setExpressScore(0);
    setExpressFinished(false);
    setExpressTimeLeft(180);
    setExpressTimerActive(true);
    if (session[0]) buildExpressOptions(session[0], pool);
    setView('express');
  };

  const buildExpressOptions = (item, fullPool) => {
    const sameType = (fullPool || buildExpressPool()).filter(p => p.type === item.type && p.correct !== item.correct);
    const wrong = sameType.sort(() => 0.5 - Math.random()).slice(0, 3).map(p => p.correct);
    const opts = [item.correct, ...wrong]
      .filter((v, i, a) => a.indexOf(v) === i)
      .sort(() => 0.5 - Math.random());
    setExpressOptions(opts);
  };

  const handleExpressAnswer = (option) => {
    if (expressStatus !== 'idle') return;
    const item = expressItems[expressIndex];
    setExpressSelected(option);
    if (option === item.correct) {
      setExpressStatus('correct');
      setExpressScore(prev => prev + 1);
    } else {
      setExpressStatus('incorrect');
    }
  };

  const nextExpress = () => {
    if (expressIndex < expressItems.length - 1 && expressTimeLeft > 0) {
      const next = expressIndex + 1;
      setExpressIndex(next);
      setExpressSelected(null);
      setExpressStatus('idle');
      buildExpressOptions(expressItems[next]);
    } else {
      setExpressFinished(true);
      setExpressTimerActive(false);
    }
  };

  // --- Plan Diario / Spaced Repetition ---
  // Pool universal de ítems (verbos + vocab + tiempos) → cada uno con id único
  const buildAllSRSPool = () => {
    const pool = [];
    // Verbos: pregunta inf → past
    verbGroups.forEach(g => {
      g.verbs.forEach(v => {
        pool.push({
          id: `verb_past_${v.inf}`,
          type: 'verb_past',
          question: `Pasado de "${v.inf}"`,
          subtitle: v.es,
          emoji: v.emoji,
          correct: typeof v.past === 'string' ? v.past.split('/')[0].trim() : v.past,
          tip: v.tip,
        });
        if (g.type === 'irregular') {
          pool.push({
            id: `verb_part_${v.inf}`,
            type: 'verb_part',
            question: `Participio de "${v.inf}"`,
            subtitle: v.es,
            emoji: v.emoji,
            correct: typeof v.part === 'string' ? v.part.split('/')[0].trim() : v.part,
            tip: v.tip,
          });
        }
      });
    });
    // Vocabulario: pregunta es → en
    vocabCategories.forEach(cat => {
      cat.data.forEach(w => {
        pool.push({
          id: `vocab_${cat.id}_${w.en}`,
          type: 'vocab',
          question: w.es,
          subtitle: cat.title,
          emoji: w.emoji,
          correct: w.en,
          tip: w.tip,
        });
      });
    });
    return pool;
  };

  // Calcular qué tarjetas tocan hoy según Leitner
  const getDueItems = (allPool, srs) => {
    const today = todayStr();
    return allPool.filter(item => {
      const meta = srs.items[item.id];
      if (!meta) return true; // nunca visto → toca
      const days = daysBetween(meta.lastSeen, today);
      const interval = LEITNER_INTERVALS[meta.box || 1];
      return days >= interval;
    });
  };

  const startDailyPlan = () => {
    const pool = buildAllSRSPool();
    const due = getDueItems(pool, srsData);
    // Priorizar: nuevas + cajas bajas. Tomar 15.
    const sorted = due.sort((a, b) => {
      const ba = srsData.items[a.id]?.box || 0;
      const bb = srsData.items[b.id]?.box || 0;
      return ba - bb;
    });
    const session = sorted.slice(0, 15);
    if (session.length === 0) {
      // Si no hay due, traemos 10 al azar
      const random = pool.sort(() => 0.5 - Math.random()).slice(0, 10);
      setDailyItems(random);
    } else {
      setDailyItems(session.sort(() => 0.5 - Math.random()));
    }
    setDailyIndex(0);
    setDailyStatus('idle');
    setDailySelected(null);
    setDailyFinished(false);
    setDailyStartScore(srsData.totalSessions || 0);
    setDailyCorrect(0);
    const first = (session.length === 0 ? pool : sorted)[0];
    if (first) setDailyOptions(buildDailyOptions(first, pool));
    setView('daily');
  };

  const buildDailyOptions = (item, pool) => {
    const sameType = pool.filter(p => p.type === item.type && p.id !== item.id);
    const wrong = sameType.sort(() => 0.5 - Math.random()).slice(0, 3).map(p => p.correct);
    const opts = [item.correct, ...wrong]
      .filter((v, i, a) => a.indexOf(v) === i)
      .sort(() => 0.5 - Math.random());
    return opts;
  };

  const handleDailyAnswer = (option) => {
    if (dailyStatus !== 'idle') return;
    const item = dailyItems[dailyIndex];
    setDailySelected(option);
    const isCorrect = option === item.correct;
    setDailyStatus(isCorrect ? 'correct' : 'incorrect');
    if (isCorrect) {
      setDailyCorrect(prev => prev + 1);
      playAudio(item.correct);
    }
    // Actualizar SRS: acierto sube caja, fallo baja a 1
    setSrsData(prev => {
      const meta = prev.items[item.id] || { box: 1, lastSeen: null };
      const newBox = isCorrect ? Math.min(5, (meta.box || 1) + 1) : 1;
      const updated = {
        ...prev,
        items: { ...prev.items, [item.id]: { box: newBox, lastSeen: todayStr() } }
      };
      saveSRS(updated);
      return updated;
    });
  };

  const nextDaily = () => {
    if (dailyIndex < dailyItems.length - 1) {
      const next = dailyIndex + 1;
      setDailyIndex(next);
      setDailyStatus('idle');
      setDailySelected(null);
      const pool = buildAllSRSPool();
      setDailyOptions(buildDailyOptions(dailyItems[next], pool));
    } else {
      // Sesión terminada → actualizar streak
      setSrsData(prev => {
        const today = todayStr();
        const last = prev.lastStudy;
        let newStreak = prev.streak || 0;
        if (last !== today) {
          if (last && daysBetween(last, today) === 1) newStreak = newStreak + 1;
          else if (!last || daysBetween(last, today) > 1) newStreak = 1;
        }
        const updated = { ...prev, lastStudy: today, streak: newStreak, totalSessions: (prev.totalSessions || 0) + 1 };
        saveSRS(updated);
        return updated;
      });
      setDailyFinished(true);
    }
  };

  // --- Listening / Dictado ---
  const startListening = () => {
    let pool = listeningPhrases;
    if (listenTopic !== 'all') pool = pool.filter(p => p.topic === listenTopic);
    if (listenLevel !== 'all') pool = pool.filter(p => p.level === listenLevel);
    const session = pool.sort(() => 0.5 - Math.random()).slice(0, 10);
    setListenItems(session);
    setListenIndex(0);
    setListenInput('');
    setListenStatus('idle');
    setListenScore(0);
    setListenFinished(false);
    setListenShowHint(false);
    setView('listening');
    setTimeout(() => playAudioSpeed(session[0]?.en, listenSpeed), 400);
  };

  const playAudioSpeed = (text, speed) => {
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-US';
    u.rate = speed || 0.9;
    window.speechSynthesis.speak(u);
  };

  const normalizeText = (s) => s.toLowerCase().replace(/[.,!?;:'"`]/g, '').replace(/\s+/g, ' ').trim();

  const checkListening = () => {
    const item = listenItems[listenIndex];
    if (!item) return;
    const ok = normalizeText(listenInput) === normalizeText(item.en);
    setListenStatus(ok ? 'correct' : 'incorrect');
    if (ok) setListenScore(prev => prev + 1);
  };

  const nextListening = () => {
    if (listenIndex < listenItems.length - 1) {
      const next = listenIndex + 1;
      setListenIndex(next);
      setListenInput('');
      setListenStatus('idle');
      setListenShowHint(false);
      setTimeout(() => playAudioSpeed(listenItems[next].en, listenSpeed), 300);
    } else {
      setListenFinished(true);
    }
  };

  const toggleMasterGroup = (groupId) => {
    setMasterSelectedGroups(prev => prev.includes(groupId) && prev.length > 1 ? prev.filter(id => id !== groupId) : [...prev, groupId]);
  };
  const selectAllMasterGroups = () => setMasterSelectedGroups(verbGroups.map(g => g.id));
  const deselectAllMasterGroups = () => setMasterSelectedGroups([verbGroups[0].id]);

  const startMasterChallenge = () => {
    const activeGroups = verbGroups.filter(g => masterSelectedGroups.includes(g.id));
    const allVerbs = activeGroups.flatMap(g => g.verbs.map(v => ({ ...v, groupTitle: g.title })));
    const shuffled = allVerbs.sort(() => 0.5 - Math.random());
    setSelectedGroup({ id: 'master', title: 'Desafío Maestro Global', description: 'Mezcla de regulares e irregulares.', verbs: shuffled });
    setCurrentIndex(0);
    setView('master');
    setQuizAnswers({ inf: '', past: '', part: '' });
    setQuizStatus('idle');
    setScore(0);
    setQuizFinished(false);
    setHintUsed(false);
    setMasterRound(1);
    setMasterWrongVerbs([]);
    setMasterRound1Score(0);
    setMasterRound1Total(shuffled.length);
  };

  const auxiliaryRules = [
    { id: 'do_does', title: 'Presente Simple (Negación/Pregunta)', auxList: ['do', 'does', "don't", "doesn't", "do not", "does not"], requiredForm: 'inf', forbiddenForms: ['past', 'part'], prompt: 'Escribe una oración negativa o pregunta en PRESENTE usando do, does, don\'t o doesn\'t.' },
    { id: 'did', title: 'Pasado Simple (Negación/Pregunta)', auxList: ['did', "didn't", "did not"], requiredForm: 'inf', forbiddenForms: ['past', 'part'], prompt: 'Escribe una oración negativa o pregunta en PASADO usando did o didn\'t.' },
    { id: 'perfect', title: 'Tiempos Perfectos', auxList: ['have', 'has', 'had', "haven't", "hasn't", "hadn't"], requiredForm: 'part', forbiddenForms: ['inf'], prompt: 'Escribe una oración en tiempo perfecto (usa have, has o had).' },
    { id: 'modal', title: 'Verbos Modales', auxList: ['will', 'can', 'should', 'would', 'could', 'must', "won't", "can't", "shouldn't", "wouldn't"], requiredForm: 'inf', forbiddenForms: ['past', 'part'], prompt: 'Escribe una oración usando un verbo modal (will, can, should...).' }
  ];

  const startAuxPractice = () => {
    let allVerbs = verbGroups.flatMap(g => g.verbs);
    const shuffled = allVerbs.sort(() => 0.5 - Math.random()).slice(0, 15);
    setAuxPracticeVerbs(shuffled);
    setAuxPracticeIndex(0);
    setAuxScore(0);
    setAuxQuizFinished(false);
    setAuxInput('');
    setAuxStatus('idle');
    assignRandomAuxRule(shuffled[0]);
    setView('auxiliaries');
    setAuxTab('full');
  };

  const assignRandomAuxRule = (verb) => {
    let availableRules = auxiliaryRules.filter(r => auxSelectedRules.includes(r.id));
    if (verb.inf === 'be') availableRules = availableRules.filter(r => r.id === 'perfect' || r.id === 'modal');
    if (availableRules.length === 0) availableRules = auxiliaryRules; // fallback
    const randomRule = availableRules[Math.floor(Math.random() * availableRules.length)];
    setCurrentAuxRule(randomRule);
  };

  const startAuxQuickPractice = () => {
    let allVerbs = verbGroups.flatMap(g => g.verbs);
    const shuffled = allVerbs.sort(() => 0.5 - Math.random()).slice(0, 20);
    setAuxQuickVerbs(shuffled);
    setAuxQuickIndex(0);
    setAuxQuickScore(0);
    setAuxQuickFinished(false);
    setAuxQuickSelected(null);
    setAuxQuickStatus('idle');
    buildQuickQuestion(shuffled[0]);
    setAuxTab('quick');
  };

  const buildQuickQuestion = (verb) => {
    let rules = auxiliaryRules.filter(r => auxSelectedRules.includes(r.id));
    rules = rules.filter(r => verb.inf !== 'be' || r.id === 'perfect' || r.id === 'modal');
    if (rules.length === 0) rules = auxiliaryRules; // fallback
    const rule = rules[Math.floor(Math.random() * rules.length)];
    setAuxQuickRule(rule);
    const correct = rule.requiredForm === 'inf' ? verb.inf : verb.part;
    const wrong1 = rule.requiredForm === 'inf' ? verb.past : verb.inf;
    const wrong2 = rule.requiredForm === 'inf' ? verb.part : verb.past;
    const opts = [correct, wrong1, wrong2 !== wrong1 ? wrong2 : verb.past + 's']
      .filter((v, i, a) => a.indexOf(v) === i)
      .sort(() => 0.5 - Math.random());
    setAuxQuickOptions(opts);
  };

  const handleAuxQuickAnswer = (option) => {
    if (auxQuickStatus !== 'idle') return;
    setAuxQuickSelected(option);
    const verb = auxQuickVerbs[auxQuickIndex];
    const correct = auxQuickRule.requiredForm === 'inf' ? verb.inf : verb.part;
    if (option === correct) {
      setAuxQuickStatus('correct');
      setAuxQuickScore(prev => prev + 1);
      playAudio(correct);
    } else {
      setAuxQuickStatus('incorrect');
      playAudio('Try again');
    }
  };

  const nextAuxQuick = () => {
    if (auxQuickIndex < auxQuickVerbs.length - 1) {
      const nextIdx = auxQuickIndex + 1;
      setAuxQuickIndex(nextIdx);
      setAuxQuickSelected(null);
      setAuxQuickStatus('idle');
      buildQuickQuestion(auxQuickVerbs[nextIdx]);
    } else {
      setAuxQuickFinished(true);
    }
  };

  const handleAuxSubmit = (e) => {
    e.preventDefault();
    const verb = auxPracticeVerbs[auxPracticeIndex];
    const inputLower = auxInput.trim().toLowerCase();
    const words = inputLower.replace(/[.,!?]/g, '').split(/\s+/);

    const hasAux = currentAuxRule.auxList.some(aux => words.includes(aux) || inputLower.includes(aux));
    if (!hasAux) {
      setAuxStatus('error');
      setAuxFeedback(`Te faltó el auxiliar. Usa alguno como: ${currentAuxRule.auxList.slice(0,4).join(', ')}.`);
      playAudio('Try again');
      return;
    }

    const expectedFormWord = currentAuxRule.requiredForm === 'inf' ? verb.inf : verb.part;
    let forbiddenList = [];
    currentAuxRule.forbiddenForms.forEach(form => {
      if (form === 'past' && verb.inf === 'be') forbiddenList.push('was', 'were');
      else forbiddenList.push(verb[form].toLowerCase());
    });

    const hasExpected = words.includes(expectedFormWord.toLowerCase());
    const hasForbidden = forbiddenList.some(w => words.includes(w) && w !== expectedFormWord.toLowerCase());

    if (hasForbidden) {
      setAuxStatus('error');
      setAuxFeedback(`Error de la Regla de Oro: Con "${currentAuxRule.title}" debes usar "${expectedFormWord}". No puedes usar la forma irregular o con "-ed".`);
      playAudio('Try again');
    } else if (!hasExpected) {
      setAuxStatus('error');
      setAuxFeedback(`No encuentro el verbo en tu frase o está mal escrito. Debes usar: "${expectedFormWord}".`);
      playAudio('Try again');
    } else {
      setAuxStatus('correct');
      setAuxScore(prev => prev + 1);
      setAuxFeedback('¡Perfecto! Aplicaste la regla de los auxiliares correctamente.');
      playAudio('Correct');
    }
  };

  const nextAuxQuestion = () => {
    if (auxPracticeIndex < auxPracticeVerbs.length - 1) {
      const nextIdx = auxPracticeIndex + 1;
      setAuxPracticeIndex(nextIdx);
      setAuxInput('');
      setAuxStatus('idle');
      assignRandomAuxRule(auxPracticeVerbs[nextIdx]);
      if (auxInputRef.current) auxInputRef.current.focus();
    } else { setAuxQuizFinished(true); }
  };

  const handleQuizSubmit = (e) => {
    e.preventDefault();
    const verb = selectedGroup.verbs[currentIndex];
    let isPastCorrect = false;
    if (verb.inf === 'be') {
      const uP = quizAnswers.past.trim().toLowerCase();
      isPastCorrect = uP === 'was' || uP === 'were' || uP === 'was/were';
    } else {
      isPastCorrect = quizAnswers.past.trim().toLowerCase() === verb.past.toLowerCase();
    }
    // Si past === part el campo de participio no se muestra; se considera correcto si el pasado es correcto
    const isPartCorrect = verb.past.toLowerCase() === verb.part.toLowerCase()
      ? isPastCorrect
      : quizAnswers.part.trim().toLowerCase() === verb.part.toLowerCase();
    if (isPastCorrect && isPartCorrect) {
      setQuizStatus('correct'); setScore(prev => prev + 1); playAudio(`${verb.inf}, ${verb.past}`);
    } else { setQuizStatus('incorrect'); playAudio('Try again'); }
  };

  const handleMasterSubmit = (e) => {
    e.preventDefault();
    const verb = selectedGroup.verbs[currentIndex];
    const isInfCorrect = quizAnswers.inf.trim().toLowerCase() === verb.inf.toLowerCase();
    let isPastCorrect = false;
    if (verb.inf === 'be') {
      const uP = quizAnswers.past.trim().toLowerCase();
      isPastCorrect = uP === 'was' || uP === 'were' || uP === 'was/were';
    } else {
      isPastCorrect = quizAnswers.past.trim().toLowerCase() === verb.past.toLowerCase();
    }
    const isPartCorrect = quizAnswers.part.trim().toLowerCase() === verb.part.toLowerCase();
    if (isInfCorrect && isPastCorrect && isPartCorrect) {
      setQuizStatus('correct'); setScore(prev => prev + 1); playAudio(`${verb.inf}, ${verb.past}`);
    } else {
      setQuizStatus('incorrect');
      if (masterRound === 1) setMasterWrongVerbs(prev => [...prev, verb]);
      playAudio('Try again');
    }
  };

  const handleSentenceSubmit = (e) => {
    e.preventDefault();
    const v = selectedGroup.verbs[currentIndex];
    let expectedArray = targetTense === 'past' && v.inf === 'be' ? ['was', 'were'] : [targetTense === 'past' ? v.past : v.part];
    const wrongArray = targetTense === 'past' ? [v.part] : (v.inf === 'be' ? ['was', 'were'] : [v.past]);
    const words = sentenceInput.trim().toLowerCase().replace(/[.,!?]/g, '').split(/\s+/);

    if (expectedArray.some(w => words.includes(w.toLowerCase()))) {
      setSentenceStatus('correct'); setScore(prev => prev + 1); setSentenceFeedback('¡Excelente! Aplicaste el verbo correctamente.'); playAudio('Correct');
    } else if (words.includes(v.inf.toLowerCase()) && v.inf !== expectedArray[0]) {
      setSentenceStatus('error'); setSentenceFeedback(`Usaste el infinitivo "${v.inf}". Recuerda usar: "${expectedArray.join(' o ')}".`); playAudio('Try again');
    } else {
      setSentenceStatus('error'); setSentenceFeedback(`No encontré la palabra exacta "${expectedArray.join(' o ')}" en tu oración.`); playAudio('Try again');
    }
  };

  // --- GRAMÁTICA ESENCIAL: FUNCIONES ---
  const openGrammarTopic = (topic, mode) => {
    setSelectedGrammarTopic(topic);
    setGrammarCardIndex(0);
    setGrammarIsFlipped(false);
    setGrammarQuizIndex(0);
    setGrammarQuizSelected(null);
    setGrammarQuizStatus('idle');
    setGrammarQuizScore(0);
    setGrammarQuizFinished(false);
    setGrammarView(mode);
    setView('grammar');
  };

  const handleGrammarAnswer = (option) => {
    if (grammarQuizStatus !== 'idle') return;
    setGrammarQuizSelected(option);
    const q = selectedGrammarTopic.quiz[grammarQuizIndex];
    if (option.toLowerCase() === q.answer.toLowerCase()) {
      setGrammarQuizStatus('correct');
      setGrammarQuizScore(prev => prev + 1);
      playAudio(q.answer);
    } else {
      setGrammarQuizStatus('incorrect');
      playAudio('Try again');
    }
  };

  const nextGrammarQuiz = () => {
    if (grammarQuizIndex < selectedGrammarTopic.quiz.length - 1) {
      setGrammarQuizIndex(grammarQuizIndex + 1);
      setGrammarQuizSelected(null);
      setGrammarQuizStatus('idle');
    } else {
      setGrammarQuizFinished(true);
    }
  };

  const renderGrammar = () => {
    if (grammarView === 'home' || !selectedGrammarTopic) return renderGrammarHome();
    if (grammarView === 'study') return renderGrammarStudy();
    if (grammarView === 'quiz') return renderGrammarQuiz();
  };

  const renderGrammarHome = () => (
    <div className="max-w-2xl mx-auto">
      <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20} /> Volver</button>
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 bg-teal-600 text-white px-4 py-1.5 rounded-full text-xs font-bold mb-3">
          <Lightbulb size={14} /> GRAMÁTICA ESENCIAL
        </div>
        <h1 className="text-2xl font-black text-slate-800 mb-1">Estructuras del Día a Día</h1>
        <p className="text-slate-500 text-sm">Aprende con tarjetas y practica con quiz interactivo.</p>
      </div>
      <div className="space-y-4">
        {grammarTopics.map(topic => (
          <div key={topic.id} className={`rounded-2xl border-2 ${topic.color} overflow-hidden`}>
            <div className={`bg-gradient-to-r ${topic.bgGradient} p-4 flex items-center gap-3`}>
              <span className="text-3xl">{topic.emoji}</span>
              <div className="flex-1">
                <h3 className="font-black text-white text-lg leading-tight">{topic.title}</h3>
                <p className="text-white/80 text-xs">{topic.subtitle}</p>
              </div>
              <span className="bg-white/20 text-white text-xs font-bold px-2 py-1 rounded-lg">{topic.cards.length} tarjetas</span>
            </div>
            <div className="p-4">
              <p className="text-slate-600 text-sm mb-4 flex items-start gap-2"><span>💡</span><span>{topic.tip}</span></p>
              <div className="flex gap-2">
                <button onClick={() => openGrammarTopic(topic, 'study')}
                  className="flex-1 bg-white border-2 border-current font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-sm hover:opacity-80 transition-opacity">
                  <BookOpen size={15} /> Estudiar
                </button>
                <button onClick={() => openGrammarTopic(topic, 'quiz')}
                  className={`flex-1 bg-gradient-to-r ${topic.bgGradient} text-white font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-sm hover:opacity-90 transition-opacity`}>
                  <PenTool size={15} /> Quiz
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderGrammarStudy = () => {
    const card = selectedGrammarTopic.cards[grammarCardIndex];
    const total = selectedGrammarTopic.cards.length;
    const progress = ((grammarCardIndex + 1) / total) * 100;
    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => { setGrammarView('home'); setView('grammar'); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20} /> Temas</button>
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
            <span>{selectedGrammarTopic.title}</span>
            <span>{grammarCardIndex + 1} / {total}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className={`bg-gradient-to-r ${selectedGrammarTopic.bgGradient} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}} />
          </div>
        </div>
        {/* Flip card */}
        <div className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer mb-6" onClick={() => setGrammarIsFlipped(!grammarIsFlipped)}>
          <div className={`w-full h-full absolute transition-all duration-500 preserve-3d ${grammarIsFlipped ? 'rotate-y-180' : ''}`}>
            {/* Front */}
            <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-sm flex flex-col items-center justify-center p-6 text-center">
              <span className="text-5xl mb-3">{card.emoji}</span>
              <h2 className="text-4xl font-black text-slate-800 mb-1">{card.front}</h2>
              <p className="text-slate-400 text-sm font-medium">{card.frontSub}</p>
              <p className="text-slate-300 text-xs mt-4">Toca para ver la traducción</p>
            </div>
            {/* Back */}
            <div className={`absolute w-full h-full backface-hidden rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center rotate-y-180 text-white bg-gradient-to-br ${selectedGrammarTopic.bgGradient}`}>
              <p className="text-white/70 text-xs font-bold uppercase tracking-widest mb-2">Significado</p>
              <h2 className="text-3xl font-black mb-4">{card.back}</h2>
              {card.detail && <div className="bg-white/20 px-3 py-1.5 rounded-lg mb-4"><p className="text-xs font-bold">{card.detail}</p></div>}
              <div className="bg-black/20 rounded-2xl p-3 w-full">
                <p className="text-sm font-semibold italic mb-1">"{card.example}"</p>
                <p className="text-white/80 text-xs">{card.translation}</p>
              </div>
              <button onClick={e => { e.stopPropagation(); playAudio(card.example); }} className="mt-3 p-2 rounded-full bg-white/20"><Volume2 size={18}/></button>
            </div>
          </div>
        </div>
        <div className="flex justify-between gap-3">
          <button onClick={() => { if(grammarCardIndex > 0) { setGrammarCardIndex(grammarCardIndex - 1); setGrammarIsFlipped(false); }}}
            className="flex-1 px-4 py-3 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-600 disabled:opacity-40" disabled={grammarCardIndex === 0}>
            ← Anterior
          </button>
          {grammarCardIndex < total - 1 ? (
            <button onClick={() => { setGrammarCardIndex(grammarCardIndex + 1); setGrammarIsFlipped(false); }}
              className={`flex-1 px-4 py-3 bg-gradient-to-r ${selectedGrammarTopic.bgGradient} text-white rounded-xl font-bold`}>
              Siguiente →
            </button>
          ) : (
            <button onClick={() => openGrammarTopic(selectedGrammarTopic, 'quiz')}
              className={`flex-1 px-4 py-3 bg-gradient-to-r ${selectedGrammarTopic.bgGradient} text-white rounded-xl font-bold`}>
              ¡Hacer Quiz! 🎯
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderGrammarQuiz = () => {
    if (grammarQuizFinished) {
      const total = selectedGrammarTopic.quiz.length;
      const pct = Math.round((grammarQuizScore / total) * 100);
      return (
        <div className="max-w-md mx-auto text-center">
          <button onClick={() => { setGrammarView('home'); setView('grammar'); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Temas</button>
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
            <div className="text-5xl mb-3">{pct === 100 ? '🏆' : pct >= 60 ? '🎉' : '📚'}</div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">{pct === 100 ? '¡Perfecto!' : pct >= 60 ? '¡Muy bien!' : '¡Sigue practicando!'}</h2>
            <p className="text-slate-500 text-sm mb-5">{selectedGrammarTopic.title}</p>
            <p className="text-6xl font-black mb-1" style={{color: pct >= 80 ? '#16a34a' : pct >= 60 ? '#d97706' : '#dc2626'}}>{grammarQuizScore}/{total}</p>
            <p className="text-slate-400 text-sm mb-6">{pct}% correcto</p>
            <div className="flex gap-3">
              <button onClick={() => openGrammarTopic(selectedGrammarTopic, 'study')}
                className="flex-1 bg-white border-2 border-slate-200 text-slate-700 py-3 rounded-xl font-bold flex items-center justify-center gap-1 text-sm">
                <BookOpen size={15}/> Repasar
              </button>
              <button onClick={() => openGrammarTopic(selectedGrammarTopic, 'quiz')}
                className={`flex-1 bg-gradient-to-r ${selectedGrammarTopic.bgGradient} text-white py-3 rounded-xl font-bold flex items-center justify-center gap-1 text-sm`}>
                <RotateCcw size={15}/> Reintentar
              </button>
            </div>
          </div>
        </div>
      );
    }
    const q = selectedGrammarTopic.quiz[grammarQuizIndex];
    const total = selectedGrammarTopic.quiz.length;
    const progress = (grammarQuizIndex / total) * 100;
    const parts = q.sentence.split('___');
    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => { setGrammarView('home'); setView('grammar'); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20} /> Temas</button>
        {/* Progress */}
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>{selectedGrammarTopic.title}</span>
          <span>{grammarQuizIndex + 1}/{total} · ⭐ {grammarQuizScore}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-5">
          <div className={`bg-gradient-to-r ${selectedGrammarTopic.bgGradient} h-2 rounded-full transition-all duration-500`} style={{width: `${progress}%`}} />
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          {/* Sentence with blank */}
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-4">Completa la oración</p>
          <div className="bg-slate-50 rounded-2xl p-4 mb-5 text-center">
            <p className="text-slate-700 text-base font-medium leading-relaxed">
              {parts[0]}
              <span className={`inline-block px-3 py-0.5 rounded-lg font-black mx-1 ${grammarQuizStatus === 'idle' ? 'bg-indigo-100 text-indigo-400' : grammarQuizStatus === 'correct' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'}`}>
                {grammarQuizStatus === 'idle' ? '___' : grammarQuizSelected}
              </span>
              {parts[1]}
            </p>
          </div>
          {/* Hint */}
          <div className="flex items-center gap-2 bg-amber-50 border border-amber-100 rounded-xl p-2.5 mb-4">
            <Lightbulb size={14} className="text-amber-500 shrink-0" />
            <p className="text-amber-700 text-xs font-medium">{q.hint}</p>
          </div>
          {/* Options */}
          <div className="space-y-2">
            {q.options.map((opt, i) => {
              const isCorrect = opt.toLowerCase() === q.answer.toLowerCase();
              const isSelected = opt === grammarQuizSelected;
              let cls = 'w-full py-3 px-4 rounded-xl border-2 font-bold text-sm text-left transition-all ';
              if (grammarQuizStatus === 'idle') {
                cls += 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-slate-700 cursor-pointer';
              } else if (isCorrect) {
                cls += 'border-green-400 bg-green-50 text-green-700 cursor-default';
              } else if (isSelected && !isCorrect) {
                cls += 'border-red-400 bg-red-50 text-red-700 cursor-default';
              } else {
                cls += 'border-slate-100 bg-slate-50 text-slate-400 cursor-default';
              }
              return (
                <button key={i} onClick={() => handleGrammarAnswer(opt)} className={cls} disabled={grammarQuizStatus !== 'idle'}>
                  <span className="text-slate-400 text-xs mr-2">{['A','B','C'][i]})</span>
                  {opt}
                  {grammarQuizStatus !== 'idle' && isCorrect && <span className="float-right">✓</span>}
                  {grammarQuizStatus !== 'idle' && isSelected && !isCorrect && <span className="float-right">✗</span>}
                </button>
              );
            })}
          </div>
        </div>
        {/* Feedback */}
        {grammarQuizStatus !== 'idle' && (
          <div className={`rounded-2xl p-4 ${grammarQuizStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            <p className={`font-black text-base mb-1 ${grammarQuizStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {grammarQuizStatus === 'correct' ? '✅ ¡Correcto!' : `❌ La respuesta es: "${q.answer}"`}
            </p>
            <p className="text-slate-500 text-xs">💡 {q.hint}</p>
            <button onClick={nextGrammarQuiz} className={`mt-3 w-full bg-gradient-to-r ${selectedGrammarTopic.bgGradient} text-white py-2.5 rounded-xl font-bold`}>
              {grammarQuizIndex < total - 1 ? 'Siguiente →' : 'Ver Resultados 🏆'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderHome = () => {
    const displayedGroups = verbGroups.filter(g => g.type === activeCategory);
    return (
      <div className="space-y-6 animate-in fade-in zoom-in duration-300">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">VerbosPro</h1>
          <p className="text-slate-600">Entrenamiento completo: 150 Irregulares + 32 Regulares por pronunciación.</p>
        </div>

        <div className="flex p-1 bg-slate-200 rounded-2xl mx-auto max-w-sm mb-6 shadow-inner">
          <button
            onClick={() => setActiveCategory('irregular')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${activeCategory === 'irregular' ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Irregulares (150)
          </button>
          <button
            onClick={() => setActiveCategory('regular')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition-all duration-300 ${activeCategory === 'regular' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Regulares (32)
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-3">
          <div onClick={openAuxiliaries} className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex flex-col justify-center">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2"><Compass size={20} /> Guía de Auxiliares</h2>
            <p className="text-indigo-50 text-sm">Aprende la Regla de Oro (Do, Did, Modales) y practícala.</p>
          </div>
          <div onClick={openMasterSetup} className="bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex flex-col justify-center">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-2"><Trophy size={20} /> Desafío Maestro</h2>
            <p className="text-orange-50 text-sm">Mezcla cualquier grupo (regular o irregular) y ponte a prueba.</p>
          </div>
        </div>

        <div onClick={openTenses} className="bg-gradient-to-r from-rose-500 via-pink-500 to-purple-600 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex flex-col justify-center mb-3">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-1">🕐 Tiempos Verbales</h2>
          <p className="text-pink-50 text-sm">Past · Present · Future con mnemotecnias + Detector Rápido para que NO se te olvide.</p>
        </div>

        {/* Camino a B1 — Plan Diario y Listening */}
        <div className="flex items-center gap-4 my-4">
          <div className="h-px bg-slate-200 flex-1"></div>
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">🎯 Camino a B1</span>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>

        <div onClick={startDailyPlan} className="bg-gradient-to-r from-orange-500 via-red-500 to-rose-500 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex items-center justify-between mb-3">
          <div className="flex-1">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-1">📅 Plan Diario <span className="text-xs bg-white/25 px-2 py-0.5 rounded-full font-bold">NUEVO</span></h2>
            <p className="text-orange-50 text-sm">15 tarjetas al día con repetición espaciada (Leitner). Lo que fallas vuelve más seguido.</p>
          </div>
          <div className="text-right ml-3 flex-shrink-0">
            <p className="text-3xl font-black">🔥 {srsData.streak || 0}</p>
            <p className="text-[10px] uppercase tracking-wide opacity-90">racha</p>
          </div>
        </div>

        <div onClick={() => { setListenItems([]); setView('listening'); }} className="bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex flex-col justify-center mb-3">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-1">🎧 Listening + Dictado</h2>
          <p className="text-teal-50 text-sm">Escucha y escribe — método Dictogloss. 50 frases reales (A1-B1) con velocidad ajustable.</p>
        </div>

        <div onClick={openSurvival} className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex flex-col justify-center mb-3">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-1">🛟 Frases para Defenderte</h2>
          <p className="text-purple-50 text-sm">+135 frases reales en 9 situaciones: restaurante, compras, viajes, trabajo, salud, emergencias y más.</p>
        </div>

        <div onClick={openPhrasal} className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex flex-col justify-center mb-3">
          <h2 className="text-xl font-bold flex items-center gap-2 mb-1">🔗 Phrasal Verbs B1 <span className="text-xs bg-white/25 px-2 py-0.5 rounded-full font-bold">NUEVO</span></h2>
          <p className="text-blue-50 text-sm">El secreto de B1: get up, look for, give up, run into... 51 phrasal verbs con mnemotecnia.</p>
        </div>

        <div onClick={startExpress} className="bg-gradient-to-r from-yellow-500 via-amber-500 to-orange-500 rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02] flex items-center justify-between mb-3">
          <div className="flex-1">
            <h2 className="text-xl font-bold flex items-center gap-2 mb-1">⚡ Modo Express 3 min <span className="text-xs bg-white/25 px-2 py-0.5 rounded-full font-bold">NUEVO</span></h2>
            <p className="text-yellow-50 text-sm">15 preguntas mezcladas (verbos + frases + phrasals) en 3 minutos. Cuando no tienes tiempo.</p>
          </div>
          <Zap size={36} className="ml-3 flex-shrink-0"/>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-6">
          {vocabCategories.map(cat => (
            <div key={cat.id} className={`bg-gradient-to-r ${cat.color} rounded-2xl p-5 text-white shadow-lg cursor-pointer transform transition-all hover:scale-[1.02]`}>
              <h2 className="text-xl font-bold mb-1">{cat.emoji} {cat.title}</h2>
              <p className="text-white/80 text-xs mb-3">{cat.subtitle} · {cat.data.length} palabras</p>
              <div className="flex gap-2">
                <button onClick={() => openVocab(cat.id, 'study')} className="flex-1 bg-white/20 hover:bg-white/30 text-white font-semibold py-2 px-1 rounded-xl flex items-center justify-center gap-1 text-xs transition-colors">
                  <BookOpen size={12}/> Tarjetas
                </button>
                <button onClick={() => openVocab(cat.id, 'quiz', 'es-en')} className="flex-1 bg-white/30 hover:bg-white/40 text-white font-semibold py-2 px-1 rounded-xl flex items-center justify-center gap-1 text-xs transition-colors">
                  🇪🇸→🇬🇧
                </button>
                <button onClick={() => openVocab(cat.id, 'quiz', 'en-es')} className="flex-1 bg-black/20 hover:bg-black/30 text-white font-semibold py-2 px-1 rounded-xl flex items-center justify-center gap-1 text-xs transition-colors">
                  🇬🇧→🇪🇸
                </button>
                <button onClick={() => startContext(cat.id)} className="flex-1 bg-white/40 hover:bg-white/50 text-white font-semibold py-2 px-1 rounded-xl flex items-center justify-center gap-1 text-xs transition-colors">
                  ✍️ Frases
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-4 my-2">
          <div className="h-px bg-slate-200 flex-1"></div>
          <span className="text-sm font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1"><Filter size={16}/> Grupos de Estudio</span>
          <div className="h-px bg-slate-200 flex-1"></div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {displayedGroups.map((group) => (
            <div key={group.id} className={`p-5 rounded-2xl border-2 ${group.color} transition-transform hover:scale-[1.02] bg-opacity-40 backdrop-blur-sm`}>
              <h3 className="text-xl font-bold mb-1">{group.title}</h3>
              <p className="text-sm opacity-80 mb-4">{group.description}</p>
              <div className="flex flex-col sm:flex-row gap-2">
                <button onClick={() => openGroup(group, 'study')} className="flex-1 bg-white/60 hover:bg-white text-current font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-sm"><BookOpen size={16} /> Estudiar</button>
                <button onClick={() => openGroup(group, 'quiz')} className="flex-1 bg-slate-800 hover:bg-slate-700 text-white font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-sm"><PenTool size={16} /> Practicar</button>
                <button onClick={() => openGroup(group, 'sentences')} className="flex-1 bg-current opacity-90 hover:opacity-100 text-white font-semibold py-2 px-3 rounded-xl flex items-center justify-center gap-2 text-sm shadow-sm"><MessageSquare size={16} /> Frases</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const renderStudy = () => {
    const verb = selectedGroup.verbs[currentIndex];
    return (
      <div className="max-w-md mx-auto animate-in slide-in-from-right duration-300">
        <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium">
          <ChevronLeft size={20} /> Volver a categorías
        </button>
        <div className="mb-4 flex justify-between items-center text-slate-500 font-medium text-sm">
          <span>{selectedGroup.title}</span>
          <span>{currentIndex + 1} de {selectedGroup.verbs.length}</span>
        </div>
        <div className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer group" onClick={() => setIsFlipped(!isFlipped)}>
          <div className={`w-full h-full absolute transition-all duration-500 preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
            <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-sm flex flex-col items-center justify-center p-6 text-center">
              <span className="text-4xl mb-4">{verb.emoji}</span>
              <h3 className="text-2xl font-bold text-slate-700 capitalize">{verb.es}</h3>
              <h2 className="text-5xl font-black text-slate-800 my-4">{verb.inf}</h2>
              <button onClick={(e) => { e.stopPropagation(); playAudio(verb.inf); }} className="p-3 rounded-full bg-slate-100 text-slate-600"><Volume2 size={24} /></button>
            </div>
            <div className={`absolute w-full h-full backface-hidden border-2 rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center rotate-y-180 text-white ${selectedGroup.type === 'regular' ? 'bg-emerald-600 border-emerald-600' : 'bg-indigo-600 border-indigo-600'}`}>
              <h3 className="text-4xl font-bold mb-4">{verb.past}</h3>
              <p className="text-sm font-medium opacity-80 mb-4">{selectedGroup.type === 'regular' ? 'Pasado y Participio son iguales' : `Participio: ${verb.part}`}</p>
              <div className="bg-black/20 p-3 rounded-xl mb-4"><p className="text-sm font-bold">💡 Tip: {verb.tip}</p></div>
              <button onClick={(e) => { e.stopPropagation(); playAudio(`${verb.past}`); }} className="p-3 rounded-full bg-white/20"><Volume2 size={24} /></button>
            </div>
          </div>
        </div>
        <div className="flex justify-between mt-8">
          <button onClick={() => {if(currentIndex>0) {setCurrentIndex(currentIndex-1); setIsFlipped(false);}}} className="px-6 py-3 bg-white border rounded-xl font-semibold">Anterior</button>
          <button onClick={() => {if(currentIndex<selectedGroup.verbs.length-1) {setCurrentIndex(currentIndex+1); setIsFlipped(false);}}} className="px-6 py-3 bg-slate-800 text-white rounded-xl font-semibold">Siguiente</button>
        </div>
      </div>
    );
  };

  const renderQuiz = () => {
    if (!selectedGroup) return null;
    if (quizFinished) {
      return (
        <div className="max-w-md mx-auto text-center animate-in fade-in zoom-in duration-300">
          <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg border border-slate-100">
            <Trophy size={60} className="mx-auto text-amber-400 mb-4" />
            <h2 className="text-3xl font-black text-slate-800 mb-2">¡Quiz Terminado!</h2>
            <p className="text-slate-500 mb-6">Puntuación final</p>
            <p className="text-6xl font-black text-indigo-600 mb-2">{score}/{selectedGroup.verbs.length}</p>
            <button onClick={() => openGroup(selectedGroup, 'quiz')} className="w-full mt-6 bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={18}/> Intentar de Nuevo</button>
          </div>
        </div>
      );
    }
    const verb = selectedGroup.verbs[currentIndex];
    return (
      <div className="max-w-md mx-auto animate-in slide-in-from-right duration-300">
        <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
        <div className="mb-4 flex justify-between items-center text-slate-500 font-medium text-sm">
          <span>{selectedGroup.title}</span>
          <span>{currentIndex + 1}/{selectedGroup.verbs.length} | Puntos: {score}</span>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          <div className="text-center mb-6">
            <span className="text-5xl">{verb.emoji}</span>
            <h2 className="text-4xl font-black text-slate-800 mt-3">{verb.inf}</h2>
            <p className="text-slate-500 mt-1">{verb.es}</p>
            <button onClick={() => playAudio(verb.inf)} className="mt-3 p-2 rounded-full bg-slate-100 text-slate-600"><Volume2 size={20}/></button>
          </div>
          <form onSubmit={handleQuizSubmit} className="space-y-3">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pasado Simple</label>
              <input ref={pastInputRef} value={quizAnswers.past} onChange={e => setQuizAnswers(p => ({...p, past: e.target.value}))} placeholder="Simple Past..." className="w-full mt-1 p-3 border-2 border-slate-200 rounded-xl focus:border-indigo-400 outline-none" disabled={quizStatus !== 'idle'} autoComplete="off" />
            </div>
            {selectedGroup.type === 'irregular' && (
              <div>
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Participio Pasado</label>
                <input value={quizAnswers.part} onChange={e => setQuizAnswers(p => ({...p, part: e.target.value}))} placeholder="Past Participle..." className="w-full mt-1 p-3 border-2 border-slate-200 rounded-xl focus:border-indigo-400 outline-none" disabled={quizStatus !== 'idle'} autoComplete="off" />
              </div>
            )}
            {quizStatus === 'idle' && (
              <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold">Verificar</button>
            )}
          </form>
          {quizStatus !== 'idle' && (
            <div className={`mt-4 p-4 rounded-2xl ${quizStatus === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-bold text-lg ${quizStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>{quizStatus === 'correct' ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
              {quizStatus === 'incorrect' && <p className="text-slate-600 text-sm mt-1">Correcto: <strong>{verb.past}{selectedGroup.type === 'irregular' ? ` / ${verb.part}` : ''}</strong></p>}
              <p className="text-slate-500 text-sm mt-1 italic">💡 {verb.tip}</p>
              <button onClick={() => {
                if (currentIndex < selectedGroup.verbs.length - 1) { setCurrentIndex(currentIndex + 1); setQuizAnswers({ inf: '', past: '', part: '' }); setQuizStatus('idle'); setHintUsed(false); if (pastInputRef.current) pastInputRef.current.focus(); }
                else { setQuizFinished(true); }
              }} className="mt-3 w-full bg-slate-800 text-white py-2 rounded-xl font-bold">
                {currentIndex < selectedGroup.verbs.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderSentences = () => {
    if (!selectedGroup) return null;
    if (quizFinished) {
      return (
        <div className="max-w-md mx-auto text-center">
          <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <Trophy size={60} className="mx-auto text-amber-400 mb-4" />
            <h2 className="text-3xl font-black text-slate-800 mb-2">¡Completado!</h2>
            <p className="text-6xl font-black text-indigo-600 mb-6">{score}/{selectedGroup.verbs.length}</p>
            <button onClick={() => openGroup(selectedGroup, 'sentences')} className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={18}/> Intentar de Nuevo</button>
          </div>
        </div>
      );
    }
    const v = selectedGroup.verbs[currentIndex];
    return (
      <div className="max-w-lg mx-auto">
        <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
        <div className="mb-4 flex justify-between text-slate-500 text-sm font-medium">
          <span>{selectedGroup.title}</span>
          <span>{currentIndex + 1}/{selectedGroup.verbs.length} | Puntos: {score}</span>
        </div>
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <div className="flex gap-2 mb-4">
            <button onClick={() => setTargetTense('past')} className={`flex-1 py-2 rounded-xl font-bold text-sm ${targetTense === 'past' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>Pasado Simple</button>
            {selectedGroup.type === 'irregular' && <button onClick={() => setTargetTense('part')} className={`flex-1 py-2 rounded-xl font-bold text-sm ${targetTense === 'part' ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'}`}>Participio</button>}
          </div>
          <div className="text-center mb-4">
            <span className="text-4xl">{v.emoji}</span>
            <h2 className="text-3xl font-black mt-2">{v.inf}</h2>
            <p className="text-slate-500">{v.es}</p>
            <p className="text-sm text-slate-400 mt-2">Ejemplo: <em>"{v.examples[0]}"</em></p>
          </div>
          <p className="text-center text-slate-600 font-medium mb-3 text-sm">Escribe una oración usando el verbo en <strong>{targetTense === 'past' ? 'pasado simple' : 'participio'}</strong>:</p>
          <form onSubmit={handleSentenceSubmit}>
            <textarea ref={sentenceInputRef} value={sentenceInput} onChange={e => setSentenceInput(e.target.value)} rows={3} placeholder={`Usa "${targetTense === 'past' ? v.past : v.part}" en tu oración...`} className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-indigo-400 outline-none resize-none" disabled={sentenceStatus !== 'idle'} />
            {sentenceStatus === 'idle' && <button type="submit" className="w-full mt-3 bg-indigo-600 text-white py-3 rounded-xl font-bold">Verificar</button>}
          </form>
          {sentenceStatus !== 'idle' && (
            <div className={`mt-4 p-4 rounded-2xl ${sentenceStatus === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-bold ${sentenceStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>{sentenceStatus === 'correct' ? '✅ ¡Excelente!' : '❌ Revisa'}</p>
              <p className="text-slate-600 text-sm mt-1">{sentenceFeedback}</p>
              <button onClick={() => {
                if (currentIndex < selectedGroup.verbs.length - 1) { setCurrentIndex(currentIndex + 1); setSentenceInput(''); setSentenceStatus('idle'); setSentenceFeedback(''); }
                else { setQuizFinished(true); }
              }} className="mt-3 w-full bg-slate-800 text-white py-2 rounded-xl font-bold">
                {currentIndex < selectedGroup.verbs.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderAuxiliaries = () => {
    const tabs = [
      { id: 'learn', label: '📖 Aprende', icon: BookOpen },
      { id: 'quick', label: '⚡ Práctica Rápida', icon: Zap },
      { id: 'full', label: '✍️ Práctica Escrita', icon: PenTool },
    ];

    return (
      <div className="max-w-2xl mx-auto">
        <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20} /> Volver</button>

        {/* Header */}
        <div className="bg-gradient-to-br from-purple-600 to-indigo-700 rounded-3xl p-5 text-white mb-5">
          <h2 className="text-2xl font-black mb-1 flex items-center gap-2"><Compass size={22}/> La Regla de Oro</h2>
          <p className="opacity-90 text-sm">Con auxiliar → el verbo vuelve a su forma base (INF) o usa participio (PART).</p>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-slate-200 rounded-2xl mb-5 shadow-inner">
          {tabs.map(t => (
            <button key={t.id} onClick={() => { setAuxTab(t.id); if(t.id==='quick') startAuxQuickPractice(); if(t.id==='full') startAuxPractice(); }}
              className={`flex-1 py-2.5 px-2 rounded-xl font-bold text-xs transition-all duration-200 ${auxTab === t.id ? 'bg-white text-slate-800 shadow' : 'text-slate-500 hover:text-slate-700'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* LEARN TAB */}
        {auxTab === 'learn' && (
          <div className="space-y-4">
            {/* Formula banner */}
            <div className="bg-slate-900 rounded-2xl p-4 text-center">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-2">La Fórmula Universal</p>
              <div className="flex items-center justify-center gap-3 flex-wrap">
                <span className="bg-purple-500 text-white px-4 py-2 rounded-xl font-black text-lg">AUXILIAR</span>
                <span className="text-white font-black text-2xl">+</span>
                <span className="bg-indigo-500 text-white px-4 py-2 rounded-xl font-black text-lg">VERBO BASE</span>
              </div>
              <p className="text-slate-400 text-xs mt-3">Excepción: have/has/had usan <span className="text-emerald-400 font-bold">PARTICIPIO</span></p>
            </div>

            {/* Rule cards */}
            {auxRuleDetails.map(rule => (
              <div key={rule.id} className={`rounded-2xl border-2 ${rule.lightColor} overflow-hidden`}>
                <div className={`${rule.color} px-5 py-3 flex items-center gap-3`}>
                  <span className="text-2xl">{rule.emoji}</span>
                  <div>
                    <h3 className="font-black text-white text-base">{rule.title}</h3>
                    <p className="text-white/80 text-xs">{rule.subtitle}</p>
                  </div>
                </div>
                <div className="p-4">
                  <div className={`inline-flex items-center gap-2 ${rule.textColor} font-black text-sm bg-white px-3 py-1 rounded-lg border mb-3`}>
                    <Zap size={14}/> {rule.formula}
                  </div>
                  <p className={`text-slate-600 text-sm mb-3`}>{rule.tip}</p>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="bg-red-50 rounded-xl p-3 border border-red-100">
                      <p className="text-red-500 font-bold text-xs mb-1">INCORRECTO</p>
                      {rule.wrong.map((w,i) => <p key={i} className="text-slate-700 text-xs">{w}</p>)}
                    </div>
                    <div className="bg-green-50 rounded-xl p-3 border border-green-100">
                      <p className="text-green-600 font-bold text-xs mb-1">CORRECTO</p>
                      {rule.right.map((r,i) => <p key={i} className="text-slate-700 text-xs">{r}</p>)}
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1 mt-3">
                    {rule.auxList.map(a => <span key={a} className={`${rule.textColor} bg-white border text-xs font-bold px-2 py-0.5 rounded-md`}>{a}</span>)}
                  </div>
                </div>
              </div>
            ))}

            {/* Selector de reglas a practicar */}
            <div className="bg-white rounded-2xl border-2 border-purple-200 p-4 mt-4">
              <p className="text-purple-700 font-black text-xs uppercase tracking-wide mb-2 flex items-center gap-1">
                <Filter size={14}/> ¿Cuáles quieres practicar?
              </p>
              <p className="text-slate-500 text-xs mb-3">Marca solo las que necesites repasar (mínimo 1).</p>
              <div className="grid grid-cols-1 gap-2 mb-3">
                {auxRuleDetails.map(rule => {
                  const checked = auxSelectedRules.includes(rule.id);
                  return (
                    <button key={rule.id} onClick={() => {
                      setAuxSelectedRules(prev => {
                        if (prev.includes(rule.id)) {
                          if (prev.length === 1) return prev; // mínimo 1
                          return prev.filter(id => id !== rule.id);
                        }
                        return [...prev, rule.id];
                      });
                    }} className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left ${checked ? `${rule.lightColor} border-current ${rule.textColor}` : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                      <div className={`w-5 h-5 rounded-md border-2 flex-shrink-0 flex items-center justify-center ${checked ? `${rule.color} border-transparent` : 'bg-white border-slate-300'}`}>
                        {checked && <Check size={14} className="text-white"/>}
                      </div>
                      <span className="text-xl">{rule.emoji}</span>
                      <div className="flex-1">
                        <p className="font-black text-sm">{rule.title}</p>
                        <p className="text-xs opacity-75">{rule.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <button onClick={() => setAuxSelectedRules(['do_does', 'did', 'perfect', 'modal'])} className="flex-1 bg-slate-100 text-slate-600 text-xs font-bold py-2 rounded-lg hover:bg-slate-200">Todas</button>
                <button onClick={() => setAuxSelectedRules(['do_does'])} className="flex-1 bg-slate-100 text-slate-600 text-xs font-bold py-2 rounded-lg hover:bg-slate-200">Solo Presente</button>
                <button onClick={() => setAuxSelectedRules(['did'])} className="flex-1 bg-slate-100 text-slate-600 text-xs font-bold py-2 rounded-lg hover:bg-slate-200">Solo Pasado</button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
              <button onClick={() => { setAuxTab('quick'); startAuxQuickPractice(); }}
                className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-opacity">
                <Zap size={18}/> Práctica Rápida
              </button>
              <button onClick={() => { setAuxTab('full'); startAuxPractice(); }}
                className="w-full bg-gradient-to-r from-indigo-700 to-slate-800 text-white py-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 shadow-lg hover:opacity-90 transition-opacity">
                <PenTool size={18}/> Práctica Escrita
              </button>
            </div>
            <p className="text-center text-xs text-slate-400 mt-2">
              Practicarás: <strong>{auxSelectedRules.length}</strong> {auxSelectedRules.length === 1 ? 'regla' : 'reglas'} seleccionada{auxSelectedRules.length === 1 ? '' : 's'}.
            </p>
          </div>
        )}

        {/* QUICK PRACTICE TAB — rendered inline to keep state */}
        {auxTab === 'quick' && renderAuxQuickPractice()}

        {/* FULL PRACTICE TAB */}
        {auxTab === 'full' && renderAuxPractice()}
      </div>
    );
  };

  const renderAuxQuickPractice = () => {
    if (auxQuickFinished) {
      return (
        <div className="text-center py-6">
          <Trophy size={56} className="mx-auto text-amber-400 mb-4" />
          <h2 className="text-3xl font-black text-slate-800 mb-1">¡Completado!</h2>
          <p className="text-slate-500 mb-4">Práctica Rápida terminada</p>
          <p className="text-6xl font-black text-purple-600 mb-6">{auxQuickScore}/{auxQuickVerbs.length}</p>
          <div className="flex gap-3">
            <button onClick={() => startAuxQuickPractice()} className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={16}/> Otra vez</button>
            <button onClick={() => setAuxTab('full')} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><PenTool size={16}/> Práctica Escrita</button>
          </div>
        </div>
      );
    }
    if (!auxQuickVerbs.length || !auxQuickRule) return null;
    const verb = auxQuickVerbs[auxQuickIndex];
    const ruleDetail = auxRuleDetails.find(r => r.id === auxQuickRule.id);
    const correct = auxQuickRule.requiredForm === 'inf' ? verb.inf : verb.part;
    const progress = ((auxQuickIndex) / auxQuickVerbs.length) * 100;

    return (
      <div>
        {/* Reglas activas */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-2.5 mb-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1 flex-1">
            {auxSelectedRules.map(id => {
              const r = auxRuleDetails.find(x => x.id === id);
              if (!r) return null;
              return <span key={id} className={`${r.textColor} bg-white border text-[10px] font-bold px-2 py-0.5 rounded-md`}>{r.emoji} {r.title.split('/')[0].trim()}</span>;
            })}
          </div>
          <button onClick={() => setAuxTab('learn')} className="bg-white border-2 border-purple-300 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 flex-shrink-0">
            <Filter size={10}/> Cambiar
          </button>
        </div>
        {/* Progress bar */}
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>Pregunta {auxQuickIndex + 1} de {auxQuickVerbs.length}</span>
          <span>⭐ {auxQuickScore} puntos</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-5">
          <div className="bg-purple-500 h-2 rounded-full transition-all duration-500" style={{width: `${progress}%`}} />
        </div>

        {/* Rule badge */}
        {ruleDetail && (
          <div className={`${ruleDetail.lightColor} border-2 rounded-2xl p-3 mb-4 flex items-center gap-3`}>
            <span className="text-2xl">{ruleDetail.emoji}</span>
            <div>
              <p className={`font-black text-sm ${ruleDetail.textColor}`}>{ruleDetail.title}</p>
              <p className="text-slate-500 text-xs font-mono">{ruleDetail.formula}</p>
            </div>
          </div>
        )}

        {/* Question card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mb-3">¿Qué forma usa este verbo?</p>

          {/* Verb display */}
          <div className="text-center mb-5">
            <span className="text-4xl">{verb.emoji}</span>
            <h2 className="text-4xl font-black text-slate-800 mt-2">{verb.inf}</h2>
            <p className="text-slate-500 text-sm">{verb.es}</p>
            <button onClick={() => playAudio(verb.inf)} className="mt-2 p-2 rounded-full bg-slate-100 text-slate-500"><Volume2 size={18}/></button>
          </div>

          {/* Context sentence */}
          <div className="bg-slate-50 rounded-xl p-3 mb-5 text-center">
            <p className="text-slate-600 text-sm">
              {auxQuickRule.id === 'do_does' && <span>She <strong className="text-blue-600">doesn't</strong> <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md font-black">___</span> very often.</span>}
              {auxQuickRule.id === 'did' && <span>They <strong className="text-amber-600">didn't</strong> <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md font-black">___</span> yesterday.</span>}
              {auxQuickRule.id === 'perfect' && <span>I <strong className="text-emerald-600">have</strong> never <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md font-black">___</span> before.</span>}
              {auxQuickRule.id === 'modal' && <span>You <strong className="text-purple-600">should</strong> <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md font-black">___</span> more.</span>}
            </p>
          </div>

          {/* Options */}
          <div className="grid grid-cols-1 gap-2">
            {auxQuickOptions.map((opt, i) => {
              let btnClass = 'w-full py-3 px-4 rounded-xl border-2 font-bold text-base transition-all text-left ';
              if (auxQuickStatus === 'idle') {
                btnClass += 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-slate-700';
              } else if (opt === correct) {
                btnClass += 'border-green-400 bg-green-50 text-green-700';
              } else if (opt === auxQuickSelected && opt !== correct) {
                btnClass += 'border-red-400 bg-red-50 text-red-700';
              } else {
                btnClass += 'border-slate-100 bg-slate-50 text-slate-400';
              }
              return (
                <button key={i} onClick={() => handleAuxQuickAnswer(opt)} className={btnClass} disabled={auxQuickStatus !== 'idle'}>
                  <span className="text-xs text-slate-400 mr-2">{['A','B','C'][i]})</span>
                  {opt}
                  {auxQuickStatus !== 'idle' && opt === correct && <span className="float-right text-green-500">✓</span>}
                  {auxQuickStatus !== 'idle' && opt === auxQuickSelected && opt !== correct && <span className="float-right text-red-500">✗</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback */}
        {auxQuickStatus !== 'idle' && (
          <div className={`rounded-2xl p-4 mb-4 ${auxQuickStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            <p className={`font-black text-base mb-1 ${auxQuickStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {auxQuickStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: "${correct}"`}
            </p>
            <p className="text-slate-600 text-sm">{ruleDetail?.tip}</p>
            <p className="text-slate-500 text-xs mt-1 italic">💡 Tip del verbo: {verb.tip}</p>
            <button onClick={nextAuxQuick} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
              {auxQuickIndex < auxQuickVerbs.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderAuxPractice = () => {
    if (auxQuizFinished) {
      return (
        <div className="text-center py-6">
          <Trophy size={56} className="mx-auto text-amber-400 mb-4" />
          <h2 className="text-3xl font-black text-slate-800 mb-2">¡Práctica Escrita Completada!</h2>
          <p className="text-6xl font-black text-purple-600 mb-6">{auxScore}/{auxPracticeVerbs.length}</p>
          <div className="flex gap-3">
            <button onClick={startAuxPractice} className="flex-1 bg-purple-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={16}/> Otra vez</button>
            <button onClick={() => setAuxTab('quick')} className="flex-1 bg-indigo-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><Zap size={16}/> Rápida</button>
          </div>
        </div>
      );
    }
    if (!auxPracticeVerbs.length || !currentAuxRule) return (
      <div className="text-center py-8">
        <button onClick={startAuxPractice} className="bg-purple-600 text-white py-3 px-8 rounded-xl font-bold flex items-center justify-center gap-2 mx-auto"><Play size={18}/> Iniciar Práctica Escrita</button>
      </div>
    );
    const verb = auxPracticeVerbs[auxPracticeIndex];
    const ruleDetail = auxRuleDetails.find(r => r.id === currentAuxRule.id);
    const progress = ((auxPracticeIndex) / auxPracticeVerbs.length) * 100;
    return (
      <div>
        {/* Reglas activas */}
        <div className="bg-purple-50 border border-purple-200 rounded-xl p-2.5 mb-3 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1 flex-1">
            {auxSelectedRules.map(id => {
              const r = auxRuleDetails.find(x => x.id === id);
              if (!r) return null;
              return <span key={id} className={`${r.textColor} bg-white border text-[10px] font-bold px-2 py-0.5 rounded-md`}>{r.emoji} {r.title.split('/')[0].trim()}</span>;
            })}
          </div>
          <button onClick={() => setAuxTab('learn')} className="bg-white border-2 border-purple-300 text-purple-700 text-[10px] font-bold px-2 py-1 rounded-md flex items-center gap-1 flex-shrink-0">
            <Filter size={10}/> Cambiar
          </button>
        </div>
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>Pregunta {auxPracticeIndex + 1} de {auxPracticeVerbs.length}</span>
          <span>⭐ {auxScore} puntos</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
          <div className="bg-purple-500 h-2 rounded-full transition-all duration-500" style={{width: `${progress}%`}} />
        </div>
        {ruleDetail && (
          <div className={`${ruleDetail.lightColor} border-2 rounded-2xl p-3 mb-4 flex items-center gap-3`}>
            <span className="text-2xl">{ruleDetail.emoji}</span>
            <div>
              <p className={`font-black text-sm ${ruleDetail.textColor}`}>{currentAuxRule.title}</p>
              <p className="text-slate-600 text-xs mt-0.5">{currentAuxRule.prompt}</p>
            </div>
          </div>
        )}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
          <div className="text-center mb-4">
            <span className="text-4xl">{verb.emoji}</span>
            <h2 className="text-3xl font-black mt-2">{verb.inf}</h2>
            <p className="text-slate-500 text-sm">{verb.es}</p>
            <button onClick={() => playAudio(verb.inf)} className="mt-2 p-2 rounded-full bg-slate-100 text-slate-500"><Volume2 size={18}/></button>
          </div>
          <form onSubmit={handleAuxSubmit}>
            <textarea ref={auxInputRef} value={auxInput} onChange={e => setAuxInput(e.target.value)} rows={3}
              placeholder={`Usa el auxiliar + "${currentAuxRule.requiredForm === 'inf' ? verb.inf : verb.part}" en tu oración...`}
              className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-purple-400 outline-none resize-none text-sm"
              disabled={auxStatus !== 'idle'} />
            {auxStatus === 'idle' && <button type="submit" className="w-full mt-3 bg-purple-600 text-white py-3 rounded-xl font-bold">Verificar</button>}
          </form>
          {auxStatus !== 'idle' && (
            <div className={`mt-4 p-4 rounded-2xl ${auxStatus === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-bold ${auxStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>{auxStatus === 'correct' ? '✅ ¡Perfecto!' : '❌ Revisa'}</p>
              <p className="text-slate-600 text-sm mt-1">{auxFeedback}</p>
              <p className="text-slate-400 text-xs mt-1">💡 {verb.tip}</p>
              <button onClick={nextAuxQuestion} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
                {auxPracticeIndex < auxPracticeVerbs.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  const renderPhrasal = () => {
    if (!phrasalGroupId || !phrasalMode) {
      return (
        <div className="max-w-2xl mx-auto">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Volver</button>
          <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-3xl p-5 text-white mb-5">
            <h2 className="text-2xl font-black mb-1">🔗 Phrasal Verbs B1</h2>
            <p className="opacity-90 text-sm">El secreto para sonar B1: get up, look for, give up... Cada uno con mnemotecnia para no olvidarlo.</p>
          </div>
          <div className="space-y-3">
            {phrasalGroups.map(g => (
              <div key={g.id} className={`rounded-2xl border-2 ${g.border} overflow-hidden`}>
                <div className={`bg-gradient-to-r ${g.color} p-4 flex items-center gap-3`}>
                  <span className="text-4xl">{g.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-black text-white text-lg">{g.title}</h3>
                    <p className="text-white/80 text-xs">{g.subtitle} · {g.verbs.length} phrasal verbs</p>
                  </div>
                </div>
                <div className={`p-3 ${g.bg} grid grid-cols-2 gap-2`}>
                  <button onClick={() => startPhrasalGroup(g.id, 'study')} className="bg-white border-2 border-current font-bold py-2.5 rounded-xl text-xs hover:opacity-80 flex items-center justify-center gap-1">
                    <BookOpen size={13}/> Tarjetas
                  </button>
                  <button onClick={() => startPhrasalGroup(g.id, 'quiz')} className={`bg-gradient-to-r ${g.color} text-white font-bold py-2.5 rounded-xl text-xs hover:opacity-90 flex items-center justify-center gap-1`}>
                    <PenTool size={13}/> Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    const g = phrasalGroups.find(x => x.id === phrasalGroupId);
    if (!g) return null;

    if (phrasalMode === 'study') {
      const v = g.verbs[phrasalIndex];
      const total = g.verbs.length;
      const progress = ((phrasalIndex + 1) / total) * 100;
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => { setPhrasalGroupId(null); setPhrasalMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> {g.title}</button>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span>{g.emoji} {g.title}</span>
              <span>{phrasalIndex + 1} / {total}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className={`bg-gradient-to-r ${g.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
            </div>
          </div>
          <div className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer mb-4" onClick={() => setPhrasalFlipped(!phrasalFlipped)}>
            <div className={`w-full h-full absolute transition-all duration-500 preserve-3d ${phrasalFlipped ? 'rotate-y-180' : ''}`}>
              <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-sm flex flex-col items-center justify-center p-6 text-center">
                <span className="text-4xl mb-3">🔗</span>
                <h2 className="text-3xl font-black text-slate-800 leading-snug">{v.phrasal}</h2>
                <p className="text-slate-400 text-xs mt-3">Toca para ver el significado</p>
              </div>
              <div className={`absolute w-full h-full backface-hidden rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center rotate-y-180 text-white bg-gradient-to-br ${g.color}`}>
                <p className="text-2xl font-black mb-2">{v.es}</p>
                <div className="bg-black/20 rounded-xl p-2.5 mt-2">
                  <p className="text-xs">💡 {v.tip}</p>
                </div>
                <p className="text-sm italic mt-3 opacity-90">"{v.ex}"</p>
                <button onClick={(e) => { e.stopPropagation(); playAudio(v.ex); }} className="mt-3 p-2.5 rounded-full bg-white/20 hover:bg-white/30">
                  <Volume2 size={20}/>
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-between gap-3">
            <button onClick={() => { if (phrasalIndex > 0) { setPhrasalIndex(phrasalIndex - 1); setPhrasalFlipped(false); } }} disabled={phrasalIndex === 0} className="px-6 py-3 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-600 disabled:opacity-40">Anterior</button>
            <button onClick={() => playAudio(v.ex)} className="px-4 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold flex items-center gap-1"><Volume2 size={16}/> Oír</button>
            <button onClick={() => { if (phrasalIndex < total - 1) { setPhrasalIndex(phrasalIndex + 1); setPhrasalFlipped(false); } }} disabled={phrasalIndex === total - 1} className="px-6 py-3 bg-slate-800 text-white rounded-xl font-semibold disabled:opacity-40">Siguiente</button>
          </div>
        </div>
      );
    }

    if (phrasalMode === 'quiz') {
      if (phrasalFinished) {
        const total = g.verbs.length;
        const pct = total > 0 ? Math.round((phrasalScore / total) * 100) : 0;
        return (
          <div className="max-w-md mx-auto text-center py-6">
            <button onClick={() => { setPhrasalGroupId(null); setPhrasalMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-3">{pct === 100 ? '🏆' : pct >= 70 ? '🌟' : '💪'}</div>
              <h2 className="text-3xl font-black text-slate-800 mb-1">¡Quiz terminado!</h2>
              <p className={`text-6xl font-black my-4 ${g.text}`}>{phrasalScore}/{total}</p>
              <p className="text-slate-500 text-sm mb-6">{pct}% de aciertos</p>
              <div className="flex gap-3">
                <button onClick={() => startPhrasalGroup(g.id, 'quiz')} className={`flex-1 bg-gradient-to-r ${g.color} text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2`}><RotateCcw size={16}/> Otra vez</button>
                <button onClick={() => { setPhrasalGroupId(null); setPhrasalMode(null); }} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold">Otros grupos</button>
              </div>
            </div>
          </div>
        );
      }

      const v = g.verbs[phrasalIndex];
      const total = g.verbs.length;
      const progress = (phrasalIndex / total) * 100;
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => { setPhrasalGroupId(null); setPhrasalMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> {g.title}</button>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span>{g.emoji} {g.title}</span>
              <span>{phrasalIndex + 1}/{total} | ✅ {phrasalScore}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className={`bg-gradient-to-r ${g.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 mb-4">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mb-3 text-center">¿Qué significa este phrasal verb?</p>
            <div className={`${g.bg} rounded-2xl p-4 mb-4 text-center`}>
              <p className={`${g.text} text-2xl font-black`}>{v.phrasal}</p>
              <button onClick={() => playAudio(v.phrasal)} className="mt-2 p-1.5 rounded-full bg-white shadow-sm"><Volume2 size={14}/></button>
            </div>
            <div className="grid grid-cols-1 gap-2">
              {phrasalQuizOptions.map((opt, i) => {
                const correct = v.es;
                let cls = 'w-full py-3 px-3 rounded-xl border-2 font-semibold text-sm transition-all text-left ';
                if (phrasalQuizStatus === 'idle') cls += 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-slate-700';
                else if (opt === correct) cls += 'border-green-400 bg-green-50 text-green-700';
                else if (opt === phrasalQuizSelected && opt !== correct) cls += 'border-red-400 bg-red-50 text-red-700';
                else cls += 'border-slate-100 bg-slate-50 text-slate-400';
                return (
                  <button key={i} onClick={() => handlePhrasalAnswer(opt)} className={cls} disabled={phrasalQuizStatus !== 'idle'}>
                    {opt}
                    {phrasalQuizStatus !== 'idle' && opt === correct && <span className="float-right text-green-500">✓</span>}
                    {phrasalQuizStatus !== 'idle' && opt === phrasalQuizSelected && opt !== correct && <span className="float-right text-red-500">✗</span>}
                  </button>
                );
              })}
            </div>
          </div>
          {phrasalQuizStatus !== 'idle' && (
            <div className={`rounded-2xl p-4 mb-4 ${phrasalQuizStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
              <p className={`font-black text-base mb-1 ${phrasalQuizStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                {phrasalQuizStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: "${v.es}"`}
              </p>
              <p className="text-slate-600 text-sm italic">💡 {v.tip}</p>
              <p className="text-slate-500 text-xs mt-1">📝 Ejemplo: "{v.ex}"</p>
              <button onClick={nextPhrasal} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
                {phrasalIndex < g.verbs.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const renderExpress = () => {
    const fmt = (s) => {
      const m = Math.floor(s / 60);
      const sec = s % 60;
      return `${m}:${sec.toString().padStart(2, '0')}`;
    };

    if (expressFinished) {
      const total = expressIndex + (expressStatus !== 'idle' ? 1 : 0);
      const pct = total > 0 ? Math.round((expressScore / total) * 100) : 0;
      const completed = expressTimeLeft <= 0 ? 'Tiempo agotado' : '¡Sesión completa!';
      return (
        <div className="max-w-md mx-auto text-center py-6">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-5xl mb-3">⚡</div>
            <h2 className="text-3xl font-black text-slate-800 mb-1">{completed}</h2>
            <p className="text-slate-500 mb-4">Modo Express</p>
            <p className="text-6xl font-black text-yellow-600 mb-2">{expressScore}</p>
            <p className="text-slate-500 text-sm mb-2">aciertos de {total} respondidas</p>
            <p className="text-slate-400 text-xs mb-6">{pct}% de precisión</p>
            <div className="flex gap-3">
              <button onClick={startExpress} className="flex-1 bg-yellow-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={16}/> Otra ronda</button>
              <button onClick={() => setView('home')} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold">Volver</button>
            </div>
          </div>
        </div>
      );
    }

    if (!expressItems.length) return null;
    const item = expressItems[expressIndex];
    const lowTime = expressTimeLeft <= 30;

    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => { setExpressTimerActive(false); setView('home'); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Salir</button>

        {/* Timer y score */}
        <div className={`rounded-2xl p-4 mb-4 flex items-center justify-between ${lowTime ? 'bg-red-500' : 'bg-gradient-to-r from-yellow-500 to-amber-500'} text-white shadow-lg`}>
          <div>
            <p className="text-xs opacity-90 font-bold uppercase tracking-wide">⚡ Modo Express</p>
            <p className="text-3xl font-black">{fmt(expressTimeLeft)}</p>
          </div>
          <div className="text-right">
            <p className="text-xs opacity-90 font-bold uppercase tracking-wide">Aciertos</p>
            <p className="text-3xl font-black">{expressScore}</p>
          </div>
        </div>

        {/* Progreso */}
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>Pregunta {expressIndex + 1} de {expressItems.length}</span>
          <span className="capitalize">{item.type === 'verb' ? '🔤 Verbo' : item.type === 'phrase' ? '🛟 Frase' : '🔗 Phrasal'}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-1.5 mb-4">
          <div className="bg-gradient-to-r from-yellow-500 to-amber-500 h-1.5 rounded-full transition-all duration-500" style={{width: `${(expressIndex / expressItems.length) * 100}%`}}/>
        </div>

        {/* Pregunta */}
        <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 mb-3">
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide mb-2 text-center">{item.subtitle}</p>
          <div className="text-center mb-4">
            <span className="text-3xl">{item.emoji}</span>
            <h2 className="text-xl font-black text-slate-800 mt-2 leading-snug">{item.question}</h2>
          </div>
          <div className="grid grid-cols-1 gap-2">
            {expressOptions.map((opt, i) => {
              let cls = 'w-full py-2.5 px-3 rounded-xl border-2 font-semibold text-sm transition-all text-left ';
              if (expressStatus === 'idle') cls += 'border-slate-200 bg-white hover:border-yellow-400 hover:bg-yellow-50 text-slate-700';
              else if (opt === item.correct) cls += 'border-green-400 bg-green-50 text-green-700';
              else if (opt === expressSelected && opt !== item.correct) cls += 'border-red-400 bg-red-50 text-red-700';
              else cls += 'border-slate-100 bg-slate-50 text-slate-400';
              return (
                <button key={i} onClick={() => handleExpressAnswer(opt)} className={cls} disabled={expressStatus !== 'idle'}>
                  <span className="text-xs text-slate-400 mr-2">{['A','B','C','D'][i]})</span>{opt}
                  {expressStatus !== 'idle' && opt === item.correct && <span className="float-right text-green-500">✓</span>}
                  {expressStatus !== 'idle' && opt === expressSelected && opt !== item.correct && <span className="float-right text-red-500">✗</span>}
                </button>
              );
            })}
          </div>
        </div>

        {expressStatus !== 'idle' && (
          <div className={`rounded-2xl p-3 ${expressStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            <p className={`font-black text-sm ${expressStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {expressStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: "${item.correct}"`}
            </p>
            {item.tip && <p className="text-slate-500 text-xs italic mt-1">💡 {item.tip}</p>}
            <button onClick={nextExpress} className="mt-2 w-full bg-slate-800 text-white py-2 rounded-xl font-bold text-sm">
              {expressIndex < expressItems.length - 1 ? 'Siguiente →' : 'Terminar'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderSurvival = () => {
    // Pantalla de selección de categoría
    if (!survivalCatId || !survivalMode) {
      return (
        <div className="max-w-2xl mx-auto">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Volver</button>

          <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-5 text-white mb-5">
            <h2 className="text-2xl font-black mb-1">🛟 Frases para Defenderte (B1)</h2>
            <p className="opacity-90 text-sm">+135 frases reales para cada situación. Estudia y practica las que más uses.</p>
          </div>

          <div className="space-y-3">
            {survivalCategories.map(cat => (
              <div key={cat.id} className={`rounded-2xl border-2 ${cat.border} overflow-hidden`}>
                <div className={`bg-gradient-to-r ${cat.color} p-4 flex items-center gap-3`}>
                  <span className="text-4xl">{cat.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-black text-white text-lg">{cat.title}</h3>
                    <p className="text-white/80 text-xs">{cat.subtitle} · {cat.phrases.length} frases</p>
                  </div>
                </div>
                <div className={`p-3 ${cat.bg} grid grid-cols-3 gap-2`}>
                  <button onClick={() => startSurvivalCategory(cat.id, 'study')} className="bg-white border-2 border-current font-bold py-2.5 px-2 rounded-xl text-xs hover:opacity-80 transition-opacity flex items-center justify-center gap-1">
                    <BookOpen size={13}/> Tarjetas
                  </button>
                  <button onClick={() => startSurvivalCategory(cat.id, 'quiz', 'es-en')} className={`bg-gradient-to-r ${cat.color} text-white font-bold py-2.5 px-2 rounded-xl text-xs hover:opacity-90`}>
                    🇪🇸→🇬🇧
                  </button>
                  <button onClick={() => startSurvivalCategory(cat.id, 'quiz', 'en-es')} className="bg-slate-700 text-white font-bold py-2.5 px-2 rounded-xl text-xs hover:opacity-90">
                    🇬🇧→🇪🇸
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    const cat = survivalCategories.find(c => c.id === survivalCatId);
    if (!cat) return null;

    // Modo TARJETAS
    if (survivalMode === 'study') {
      const phrase = cat.phrases[survivalIndex];
      const total = cat.phrases.length;
      const progress = ((survivalIndex + 1) / total) * 100;
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => { setSurvivalCatId(null); setSurvivalMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> {cat.title}</button>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span>{cat.emoji} {cat.title}</span>
              <span>{survivalIndex + 1} / {total}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className={`bg-gradient-to-r ${cat.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
            </div>
          </div>

          <div className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer mb-4" onClick={() => setSurvivalFlipped(!survivalFlipped)}>
            <div className={`w-full h-full absolute transition-all duration-500 preserve-3d ${survivalFlipped ? 'rotate-y-180' : ''}`}>
              {/* Frente: español */}
              <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-sm flex flex-col items-center justify-center p-6 text-center">
                <span className="text-4xl mb-3">🇪🇸</span>
                <p className="text-xl font-black text-slate-800 leading-snug">{phrase.es}</p>
                <p className="text-slate-400 text-xs mt-3">Toca para ver en inglés</p>
              </div>
              {/* Reverso: inglés */}
              <div className={`absolute w-full h-full backface-hidden rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center rotate-y-180 text-white bg-gradient-to-br ${cat.color}`}>
                <span className="text-4xl mb-3">🇬🇧</span>
                <p className="text-xl font-black leading-snug">{phrase.en}</p>
                <div className="bg-black/20 rounded-xl p-2 mt-3">
                  <p className="text-xs">💡 {phrase.tip}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); playAudio(phrase.en); }} className="mt-3 p-2.5 rounded-full bg-white/20 hover:bg-white/30">
                  <Volume2 size={20}/>
                </button>
              </div>
            </div>
          </div>

          <div className="flex justify-between gap-3">
            <button onClick={() => { if (survivalIndex > 0) { setSurvivalIndex(survivalIndex - 1); setSurvivalFlipped(false); } }} disabled={survivalIndex === 0} className="px-6 py-3 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-600 disabled:opacity-40">Anterior</button>
            <button onClick={() => playAudio(phrase.en)} className="px-4 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold flex items-center gap-1"><Volume2 size={16}/> Oír</button>
            <button onClick={() => { if (survivalIndex < total - 1) { setSurvivalIndex(survivalIndex + 1); setSurvivalFlipped(false); } }} disabled={survivalIndex === total - 1} className="px-6 py-3 bg-slate-800 text-white rounded-xl font-semibold disabled:opacity-40">Siguiente</button>
          </div>
        </div>
      );
    }

    // Modo QUIZ
    if (survivalMode === 'quiz') {
      if (survivalFinished) {
        const total = cat.phrases.length;
        const pct = total > 0 ? Math.round((survivalScore / total) * 100) : 0;
        return (
          <div className="max-w-md mx-auto text-center py-6">
            <button onClick={() => { setSurvivalCatId(null); setSurvivalMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-3">{pct === 100 ? '🏆' : pct >= 70 ? '🌟' : '💪'}</div>
              <h2 className="text-3xl font-black text-slate-800 mb-1">¡Quiz terminado!</h2>
              <p className={`text-6xl font-black my-4 ${cat.text}`}>{survivalScore}/{total}</p>
              <p className="text-slate-500 text-sm mb-6">{pct}% de aciertos</p>
              <div className="flex gap-3">
                <button onClick={() => startSurvivalCategory(cat.id, 'quiz', survivalQuizDir)} className={`flex-1 bg-gradient-to-r ${cat.color} text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2`}><RotateCcw size={16}/> Otra vez</button>
                <button onClick={() => { setSurvivalCatId(null); setSurvivalMode(null); }} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold">Categorías</button>
              </div>
            </div>
          </div>
        );
      }

      const phrase = cat.phrases[survivalIndex];
      const total = cat.phrases.length;
      const progress = ((survivalIndex) / total) * 100;
      const correct = survivalQuizDir === 'es-en' ? phrase.en : phrase.es;
      const question = survivalQuizDir === 'es-en' ? phrase.es : phrase.en;

      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => { setSurvivalCatId(null); setSurvivalMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> {cat.title}</button>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span>{cat.emoji} {survivalQuizDir === 'es-en' ? '🇪🇸→🇬🇧' : '🇬🇧→🇪🇸'}</span>
              <span>{survivalIndex + 1}/{total} | ✅ {survivalScore}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className={`bg-gradient-to-r ${cat.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-200 mb-4">
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mb-3 text-center">
              {survivalQuizDir === 'es-en' ? '¿Cómo se dice en inglés?' : '¿Qué significa en español?'}
            </p>
            <div className={`${cat.bg} rounded-2xl p-4 mb-4 text-center`}>
              <p className={`${cat.text} text-base font-bold leading-snug`}>"{question}"</p>
              {survivalQuizDir === 'en-es' && (
                <button onClick={() => playAudio(phrase.en)} className="mt-2 p-1.5 rounded-full bg-white shadow-sm"><Volume2 size={14}/></button>
              )}
            </div>

            <div className="grid grid-cols-1 gap-2">
              {survivalQuizOptions.map((opt, i) => {
                let cls = 'w-full py-3 px-3 rounded-xl border-2 font-semibold text-sm transition-all text-left ';
                if (survivalQuizStatus === 'idle') {
                  cls += 'border-slate-200 bg-white hover:border-indigo-300 hover:bg-indigo-50 text-slate-700';
                } else if (opt === correct) {
                  cls += 'border-green-400 bg-green-50 text-green-700';
                } else if (opt === survivalQuizSelected && opt !== correct) {
                  cls += 'border-red-400 bg-red-50 text-red-700';
                } else {
                  cls += 'border-slate-100 bg-slate-50 text-slate-400';
                }
                return (
                  <button key={i} onClick={() => handleSurvivalAnswer(opt)} className={cls} disabled={survivalQuizStatus !== 'idle'}>
                    {opt}
                    {survivalQuizStatus !== 'idle' && opt === correct && <span className="float-right text-green-500">✓</span>}
                    {survivalQuizStatus !== 'idle' && opt === survivalQuizSelected && opt !== correct && <span className="float-right text-red-500">✗</span>}
                  </button>
                );
              })}
            </div>
          </div>

          {survivalQuizStatus !== 'idle' && (
            <div className={`rounded-2xl p-4 mb-4 ${survivalQuizStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
              <p className={`font-black text-base mb-1 ${survivalQuizStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                {survivalQuizStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: "${correct}"`}
              </p>
              <p className="text-slate-600 text-sm italic mt-1">💡 {phrase.tip}</p>
              <button onClick={() => playAudio(phrase.en)} className="mt-2 inline-flex items-center gap-1 text-xs text-slate-500 bg-white px-2 py-1 rounded-lg shadow-sm"><Volume2 size={12}/> Oír</button>
              <button onClick={() => { if (survivalIndex < cat.phrases.length - 1) nextSurvival(); else setSurvivalFinished(true); }} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
                {survivalIndex < cat.phrases.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  const renderDaily = () => {
    if (dailyFinished) {
      const total = dailyItems.length;
      const pct = total > 0 ? Math.round((dailyCorrect / total) * 100) : 0;
      return (
        <div className="max-w-md mx-auto text-center py-6">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-5xl mb-3">{pct === 100 ? '🏆' : pct >= 70 ? '🌟' : '💪'}</div>
            <h2 className="text-3xl font-black text-slate-800 mb-1">¡Sesión completa!</h2>
            <p className="text-slate-500 mb-4">Plan Diario terminado</p>
            <p className="text-6xl font-black text-orange-600 mb-2">{dailyCorrect}/{total}</p>
            <p className="text-slate-500 text-sm mb-6">{pct}% de aciertos</p>
            <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4 mb-4">
              <p className="text-orange-700 font-bold text-sm">🔥 Racha: {srsData.streak} día{srsData.streak !== 1 ? 's' : ''}</p>
              <p className="text-slate-500 text-xs mt-1">Vuelve mañana para mantenerla viva.</p>
            </div>
            <button onClick={() => setView('home')} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold">Volver al inicio</button>
          </div>
        </div>
      );
    }
    if (!dailyItems.length) return null;
    const item = dailyItems[dailyIndex];
    const meta = srsData.items[item.id] || { box: 1 };
    const progress = ((dailyIndex) / dailyItems.length) * 100;

    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Volver</button>

        {/* Header con racha */}
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl p-4 text-white mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-black">📅 Plan Diario</h2>
            <p className="text-orange-100 text-xs">Repetición espaciada — no se te olvida</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-black">🔥 {srsData.streak || 0}</p>
            <p className="text-[10px] uppercase tracking-wide opacity-90">racha</p>
          </div>
        </div>

        {/* Progreso */}
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>Pregunta {dailyIndex + 1} de {dailyItems.length}</span>
          <span>✅ {dailyCorrect} | Caja: {meta.box || 1}/5</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
          <div className="bg-gradient-to-r from-orange-500 to-red-500 h-2 rounded-full transition-all duration-500" style={{width: `${progress}%`}}/>
        </div>

        {/* Tarjeta de pregunta */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mb-3 text-center">{item.subtitle}</p>
          <div className="text-center mb-5">
            <span className="text-5xl">{item.emoji}</span>
            <h2 className="text-2xl font-black text-slate-800 mt-3">{item.question}</h2>
          </div>

          <div className="grid grid-cols-1 gap-2">
            {dailyOptions.map((opt, i) => {
              let cls = 'w-full py-3 px-4 rounded-xl border-2 font-bold text-base transition-all text-left ';
              if (dailyStatus === 'idle') {
                cls += 'border-slate-200 bg-white hover:border-orange-300 hover:bg-orange-50 text-slate-700';
              } else if (opt === item.correct) {
                cls += 'border-green-400 bg-green-50 text-green-700';
              } else if (opt === dailySelected && opt !== item.correct) {
                cls += 'border-red-400 bg-red-50 text-red-700';
              } else {
                cls += 'border-slate-100 bg-slate-50 text-slate-400';
              }
              return (
                <button key={i} onClick={() => handleDailyAnswer(opt)} className={cls} disabled={dailyStatus !== 'idle'}>
                  <span className="text-xs text-slate-400 mr-2">{['A','B','C','D'][i]})</span>
                  {opt}
                  {dailyStatus !== 'idle' && opt === item.correct && <span className="float-right text-green-500">✓</span>}
                  {dailyStatus !== 'idle' && opt === dailySelected && opt !== item.correct && <span className="float-right text-red-500">✗</span>}
                </button>
              );
            })}
          </div>
        </div>

        {dailyStatus !== 'idle' && (
          <div className={`rounded-2xl p-4 mb-4 ${dailyStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            <p className={`font-black text-base mb-1 ${dailyStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {dailyStatus === 'correct' ? `✅ ¡Correcto! Sube a caja ${Math.min(5, (meta.box || 1) + 1)}` : `❌ Era: "${item.correct}" — vuelve a caja 1`}
            </p>
            {item.tip && <p className="text-slate-500 text-xs mt-1 italic">💡 {item.tip}</p>}
            <button onClick={nextDaily} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
              {dailyIndex < dailyItems.length - 1 ? 'Siguiente →' : 'Terminar Sesión'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderListening = () => {
    if (listenFinished) {
      const total = listenItems.length;
      const pct = total > 0 ? Math.round((listenScore / total) * 100) : 0;
      return (
        <div className="max-w-md mx-auto text-center py-6">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-5xl mb-3">{pct === 100 ? '🏆' : '🎧'}</div>
            <h2 className="text-3xl font-black text-slate-800 mb-1">¡Listening completo!</h2>
            <p className="text-6xl font-black text-teal-600 my-4">{listenScore}/{total}</p>
            <p className="text-slate-500 text-sm mb-6">{pct}% de aciertos</p>
            <div className="flex gap-3">
              <button onClick={startListening} className="flex-1 bg-teal-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={16}/> Otra vez</button>
              <button onClick={() => setView('home')} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold">Volver</button>
            </div>
          </div>
        </div>
      );
    }

    // Pantalla setup (filtros) si no hay items
    if (!listenItems.length) {
      const topics = ['all', ...Array.from(new Set(listeningPhrases.map(p => p.topic)))];
      const levels = ['all', 'A1', 'A2', 'B1'];
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Volver</button>
          <div className="bg-gradient-to-br from-teal-500 to-cyan-600 rounded-3xl p-5 text-white mb-5">
            <h2 className="text-2xl font-black mb-1">🎧 Listening + Dictado</h2>
            <p className="opacity-90 text-sm">Escucha y escribe lo que oyes. La metodología más rápida para subir de A2 a B1.</p>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200 mb-4 space-y-4">
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Nivel</p>
              <div className="grid grid-cols-4 gap-2">
                {levels.map(lvl => (
                  <button key={lvl} onClick={() => setListenLevel(lvl)} className={`py-2 px-2 rounded-xl font-bold text-xs ${listenLevel === lvl ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {lvl === 'all' ? 'Todos' : lvl}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Tema</p>
              <div className="grid grid-cols-3 gap-2">
                {topics.map(tp => (
                  <button key={tp} onClick={() => setListenTopic(tp)} className={`py-2 px-2 rounded-xl font-bold text-[11px] capitalize ${listenTopic === tp ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {tp === 'all' ? '🌐 Todos' : tp}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-2">Velocidad</p>
              <div className="grid grid-cols-3 gap-2">
                {[0.7, 0.9, 1.0].map(sp => (
                  <button key={sp} onClick={() => setListenSpeed(sp)} className={`py-2 px-2 rounded-xl font-bold text-xs ${listenSpeed === sp ? 'bg-teal-600 text-white' : 'bg-slate-100 text-slate-600'}`}>
                    {sp}x {sp === 0.7 ? '🐢' : sp === 1.0 ? '🚀' : '⚖️'}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button onClick={startListening} className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white py-4 rounded-2xl font-black text-base flex items-center justify-center gap-2 shadow-lg">
            <Play size={20}/> Empezar Dictado (10 frases)
          </button>

          <div className="mt-4 bg-amber-50 border border-amber-200 rounded-xl p-3">
            <p className="text-amber-800 text-xs font-semibold flex items-start gap-2">
              <Lightbulb size={14} className="mt-0.5 flex-shrink-0"/>
              <span><strong>Método Dictogloss:</strong> escucha → escribe lo que oyes → compara. Trabaja oído + ortografía + gramática a la vez.</span>
            </p>
          </div>
        </div>
      );
    }

    // Práctica activa
    const item = listenItems[listenIndex];
    const progress = ((listenIndex) / listenItems.length) * 100;

    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => { setListenItems([]); setListenFinished(false); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Cambiar filtros</button>

        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>{item.topic} · {item.level}</span>
          <span>{listenIndex + 1}/{listenItems.length} | ✅ {listenScore}</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-4">
          <div className="bg-gradient-to-r from-teal-500 to-cyan-600 h-2 rounded-full transition-all duration-500" style={{width: `${progress}%`}}/>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mb-3 text-center">Escucha y escribe lo que oyes</p>

          <div className="flex justify-center gap-2 mb-4">
            <button onClick={() => playAudioSpeed(item.en, listenSpeed)} className="bg-teal-600 text-white p-4 rounded-full shadow-lg hover:scale-105 transition-transform">
              <Volume2 size={28}/>
            </button>
            <button onClick={() => playAudioSpeed(item.en, 0.6)} className="bg-slate-100 text-slate-600 px-3 rounded-full text-xs font-bold">🐢 Lento</button>
          </div>

          <textarea value={listenInput} onChange={e => setListenInput(e.target.value)} rows={3}
            placeholder="Escribe lo que escuchaste..."
            className="w-full p-3 border-2 border-slate-200 rounded-xl focus:border-teal-400 outline-none resize-none text-sm"
            disabled={listenStatus !== 'idle'} autoComplete="off"/>

          {listenStatus === 'idle' && (
            <div className="grid grid-cols-2 gap-2 mt-3">
              <button onClick={() => setListenShowHint(!listenShowHint)} className="bg-amber-100 text-amber-700 py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-1">
                <HelpCircle size={14}/> {listenShowHint ? 'Ocultar' : 'Pista (ES)'}
              </button>
              <button onClick={checkListening} className="bg-teal-600 text-white py-2.5 rounded-xl font-bold text-sm">Verificar</button>
            </div>
          )}
          {listenShowHint && listenStatus === 'idle' && (
            <p className="text-amber-700 text-xs italic mt-2 text-center">💬 {item.es}</p>
          )}
        </div>

        {listenStatus !== 'idle' && (
          <div className={`rounded-2xl p-4 mb-4 ${listenStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            <p className={`font-black text-base mb-2 ${listenStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {listenStatus === 'correct' ? '✅ ¡Perfecto!' : '❌ Casi'}
            </p>
            <p className="text-slate-700 text-sm font-semibold">"{item.en}"</p>
            <p className="text-slate-500 text-xs italic mt-1">{item.es}</p>
            <button onClick={nextListening} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
              {listenIndex < listenItems.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderTenses = () => {
    const tabs = [
      { id: 'learn',  label: '📖 Aprende',          icon: BookOpen },
      { id: 'detect', label: '🔍 Detector Rápido',  icon: Zap },
    ];

    return (
      <div className="max-w-2xl mx-auto">
        <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Volver</button>

        {/* Header */}
        <div className="bg-gradient-to-br from-rose-500 via-pink-500 to-purple-600 rounded-3xl p-5 text-white mb-5">
          <h2 className="text-2xl font-black mb-1">🕐 Tiempos Verbales</h2>
          <p className="opacity-90 text-sm">Past · Present · Future · con mnemotecnias para que NO se te olvide.</p>
        </div>

        {/* Tabs */}
        <div className="flex p-1 bg-slate-200 rounded-2xl mb-5 shadow-inner">
          {tabs.map(t => (
            <button key={t.id} onClick={() => { setTenseTab(t.id); if (t.id === 'detect') startTenseDetector(); }}
              className={`flex-1 py-2.5 px-2 rounded-xl font-bold text-xs transition-all duration-200 ${tenseTab === t.id ? 'bg-white text-slate-800 shadow' : 'text-slate-500 hover:text-slate-700'}`}>
              {t.label}
            </button>
          ))}
        </div>

        {/* APRENDE TAB */}
        {tenseTab === 'learn' && (
          <div className="space-y-4">
            {/* Línea del tiempo */}
            <div className="bg-slate-900 rounded-2xl p-4">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-3 text-center">📍 La Línea del Tiempo</p>
              <div className="flex items-center justify-between text-white text-xs">
                <div className="flex flex-col items-center flex-1">
                  <div className="text-2xl mb-1">⏪</div>
                  <span className="font-black text-amber-300">PASADO</span>
                  <span className="text-slate-400 text-[10px] mt-0.5">YA pasó</span>
                </div>
                <div className="text-slate-500">→</div>
                <div className="flex flex-col items-center flex-1">
                  <div className="text-2xl mb-1">☀️</div>
                  <span className="font-black text-cyan-300">PRESENTE</span>
                  <span className="text-slate-400 text-[10px] mt-0.5">AHORA / siempre</span>
                </div>
                <div className="text-slate-500">→</div>
                <div className="flex flex-col items-center flex-1">
                  <div className="text-2xl mb-1">🚀</div>
                  <span className="font-black text-fuchsia-300">FUTURO</span>
                  <span className="text-slate-400 text-[10px] mt-0.5">AÚN no pasa</span>
                </div>
              </div>
            </div>

            {/* Mnemotecnia maestra */}
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-4">
              <p className="text-amber-700 font-black text-xs uppercase tracking-wide mb-2 flex items-center gap-1"><Lightbulb size={14}/> Truco maestro</p>
              <div className="space-y-1.5 text-sm text-slate-700">
                <p>📍 <strong>HOY</strong> uso → <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded font-bold">DO / DOES</span></p>
                <p>📅 <strong>AYER</strong> usé → <span className="bg-amber-100 text-amber-700 px-2 py-0.5 rounded font-bold">DID</span> + verbo BASE</p>
                <p>🌉 Conectado al <strong>AHORA</strong> → <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded font-bold">HAVE / HAS</span> + PARTICIPIO</p>
                <p>🚀 <strong>MAÑANA</strong> usaré → <span className="bg-purple-100 text-purple-700 px-2 py-0.5 rounded font-bold">WILL</span> + verbo BASE</p>
                <p>📋 Lo <strong>PLANEÉ</strong> antes → <span className="bg-pink-100 text-pink-700 px-2 py-0.5 rounded font-bold">GOING TO</span> + verbo BASE</p>
              </div>
            </div>

            {/* Tarjetas por tiempo */}
            {tenseTopics.map(topic => (
              <div key={topic.id} className={`rounded-2xl border-2 ${topic.lightColor} overflow-hidden`}>
                <div className={`${topic.color} px-4 py-3 flex items-center gap-3`}>
                  <span className="text-3xl">{topic.timeIcon}</span>
                  <div className="flex-1">
                    <span className="bg-white/20 text-white text-[10px] font-black px-2 py-0.5 rounded-md uppercase tracking-wide">{topic.timeBadge}</span>
                    <h3 className="font-black text-white text-base mt-1">{topic.title}</h3>
                    <p className="text-white/80 text-xs">{topic.subtitle}</p>
                  </div>
                </div>
                <div className="p-4 bg-white">
                  {/* Mnemotecnia */}
                  <div className={`${topic.lightColor} border rounded-xl p-3 mb-3`}>
                    <p className={`${topic.textColor} font-bold text-sm`}>💡 {topic.mnemonic}</p>
                  </div>

                  {/* Fórmulas */}
                  <div className="space-y-2 mb-3">
                    <div className="flex items-start gap-2">
                      <span className="bg-green-100 text-green-700 text-[10px] font-black px-1.5 py-0.5 rounded uppercase mt-0.5">+</span>
                      <p className="text-xs text-slate-700 font-mono leading-tight">{topic.formula.aff}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="bg-red-100 text-red-700 text-[10px] font-black px-1.5 py-0.5 rounded uppercase mt-0.5">−</span>
                      <p className="text-xs text-slate-700 font-mono leading-tight">{topic.formula.neg}</p>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-1.5 py-0.5 rounded uppercase mt-0.5">?</span>
                      <p className="text-xs text-slate-700 font-mono leading-tight">{topic.formula.que}</p>
                    </div>
                  </div>

                  {/* Palabras señal */}
                  <p className="text-slate-400 text-[10px] font-bold uppercase tracking-wide mb-1">Palabras señal</p>
                  <div className="flex flex-wrap gap-1 mb-3">
                    {topic.signals.map(s => (
                      <span key={s} className={`${topic.textColor} bg-white border text-[11px] font-bold px-2 py-0.5 rounded-md`}>{s}</span>
                    ))}
                  </div>

                  {/* Ejemplos */}
                  <div className="bg-slate-50 rounded-xl p-3 space-y-2 mb-3">
                    {topic.examples.map((ex, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <button onClick={() => playAudio(ex.en)} className="p-1.5 rounded-full bg-white shadow-sm flex-shrink-0 mt-0.5"><Volume2 size={12}/></button>
                        <div className="flex-1">
                          <p className="text-slate-800 text-sm font-semibold">{ex.en}</p>
                          <p className="text-slate-500 text-xs italic">{ex.es}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tip rápido */}
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5">
                    <p className="text-amber-800 text-xs font-semibold">{topic.quickTip}</p>
                  </div>
                </div>
              </div>
            ))}

            <button onClick={startTenseDetector}
              className="w-full bg-gradient-to-r from-rose-500 to-purple-600 text-white py-4 rounded-2xl font-black text-base flex items-center justify-center gap-3 shadow-lg hover:opacity-90 transition-opacity mt-2">
              <Zap size={20}/> ¡Empezar Detector Rápido!
            </button>
          </div>
        )}

        {/* DETECTOR TAB */}
        {tenseTab === 'detect' && renderTenseDetector()}
      </div>
    );
  };

  const renderTenseDetector = () => {
    if (tenseDetectFinished) {
      const perfect = tenseDetectScore === tenseDetectItems.length;
      return (
        <div className="text-center py-6">
          <div className="text-5xl mb-3">{perfect ? '🏆' : '📋'}</div>
          <h2 className="text-3xl font-black text-slate-800 mb-1">{perfect ? '¡Perfecto!' : '¡Ronda terminada!'}</h2>
          <p className="text-slate-500 mb-4">Detector Rápido</p>
          <p className="text-6xl font-black text-rose-600 mb-6">{tenseDetectScore}/{tenseDetectItems.length}</p>
          {tenseDetectWrong.length > 0 && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4 text-left">
              <p className="text-amber-800 font-bold text-sm mb-2">Repasa estas ({tenseDetectWrong.length}):</p>
              <div className="space-y-1.5">
                {tenseDetectWrong.map((p, i) => {
                  const t = tenseTopics.find(x => x.id === p.tenseId);
                  return (
                    <div key={i} className="bg-white rounded-lg p-2 text-xs">
                      <p className="text-slate-700 italic">"{p.sentence}"</p>
                      <p className={`${t?.textColor} font-bold mt-0.5`}>{t?.timeIcon} {t?.title} — señal: <span className="bg-slate-100 px-1.5 py-0.5 rounded">{p.signal}</span></p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
          <div className="flex gap-3">
            <button onClick={startTenseDetector} className="flex-1 bg-rose-600 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={16}/> Otra vez</button>
            <button onClick={() => setTenseTab('learn')} className="flex-1 bg-slate-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><BookOpen size={16}/> Repasar</button>
          </div>
        </div>
      );
    }

    if (!tenseDetectItems.length) return null;
    const item = tenseDetectItems[tenseDetectIndex];
    const correctTopic = tenseTopics.find(t => t.id === item.tenseId);
    const progress = (tenseDetectIndex / tenseDetectItems.length) * 100;

    return (
      <div>
        {/* Progreso */}
        <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
          <span>Pregunta {tenseDetectIndex + 1} de {tenseDetectItems.length}</span>
          <span>⭐ {tenseDetectScore} puntos</span>
        </div>
        <div className="w-full bg-slate-200 rounded-full h-2 mb-5">
          <div className="bg-gradient-to-r from-rose-500 to-purple-600 h-2 rounded-full transition-all duration-500" style={{width: `${progress}%`}}/>
        </div>

        {/* Tarjeta de oración */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          <p className="text-xs text-slate-400 font-bold uppercase tracking-wide mb-3 text-center">¿Qué tiempo verbal es?</p>
          <div className="bg-slate-50 rounded-2xl p-4 mb-4 text-center">
            <p className="text-slate-800 text-lg font-semibold leading-relaxed">"{item.sentence}"</p>
            <button onClick={() => playAudio(item.sentence)} className="mt-2 p-2 rounded-full bg-white shadow-sm"><Volume2 size={16}/></button>
          </div>

          {/* Opciones */}
          <div className="grid grid-cols-1 gap-2">
            {tenseDetectOptions.map((optId, i) => {
              const t = tenseTopics.find(x => x.id === optId);
              if (!t) return null;
              let cls = 'w-full py-3 px-3 rounded-xl border-2 font-bold text-sm transition-all text-left flex items-center gap-2 ';
              if (tenseDetectStatus === 'idle') {
                cls += 'border-slate-200 bg-white hover:border-rose-300 hover:bg-rose-50 text-slate-700';
              } else if (optId === item.tenseId) {
                cls += 'border-green-400 bg-green-50 text-green-700';
              } else if (optId === tenseDetectSelected && optId !== item.tenseId) {
                cls += 'border-red-400 bg-red-50 text-red-700';
              } else {
                cls += 'border-slate-100 bg-slate-50 text-slate-400';
              }
              return (
                <button key={i} onClick={() => handleTenseDetectAnswer(optId)} className={cls} disabled={tenseDetectStatus !== 'idle'}>
                  <span className="text-xl">{t.timeIcon}</span>
                  <span className="flex-1">{t.title}</span>
                  {tenseDetectStatus !== 'idle' && optId === item.tenseId && <span className="text-green-500">✓</span>}
                  {tenseDetectStatus !== 'idle' && optId === tenseDetectSelected && optId !== item.tenseId && <span className="text-red-500">✗</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback */}
        {tenseDetectStatus !== 'idle' && (
          <div className={`rounded-2xl p-4 mb-4 ${tenseDetectStatus === 'correct' ? 'bg-green-50 border-2 border-green-200' : 'bg-red-50 border-2 border-red-200'}`}>
            <p className={`font-black text-base mb-1 ${tenseDetectStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
              {tenseDetectStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: ${correctTopic?.title}`}
            </p>
            <p className="text-slate-600 text-sm">🔑 Pista clave: <strong>"{item.signal}"</strong></p>
            <p className="text-slate-500 text-xs mt-1 italic">{correctTopic?.quickTip}</p>
            <button onClick={nextTenseDetect} className="mt-3 w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
              {tenseDetectIndex < tenseDetectItems.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
            </button>
          </div>
        )}
      </div>
    );
  };

  const renderVocab = () => {
    const cat = vocabCategories.find(c => c.id === vocabSection);

    // Pantalla de selección (sin modo elegido)
    if (!vocabMode || !cat) {
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => setView('home')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
          <h2 className="text-2xl font-black text-slate-800 mb-6">Vocabulario</h2>
          <div className="space-y-4">
            {vocabCategories.map(c => (
              <div key={c.id} className={`rounded-2xl border-2 ${c.border} overflow-hidden`}>
                <div className={`bg-gradient-to-r ${c.color} p-4 flex items-center gap-3`}>
                  <span className="text-4xl">{c.emoji}</span>
                  <div className="flex-1">
                    <h3 className="font-black text-white text-xl">{c.title}</h3>
                    <p className="text-white/80 text-xs">{c.subtitle} · {c.data.length} palabras</p>
                  </div>
                </div>
                <div className={`p-4 ${c.bg}`}>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => openVocab(c.id, 'study')} className="bg-white border-2 border-current font-bold py-2.5 px-3 rounded-xl flex items-center justify-center gap-2 text-sm hover:opacity-80 transition-opacity col-span-2">
                      <BookOpen size={15}/> Tarjetas (voltear)
                    </button>
                    <button onClick={() => openVocab(c.id, 'quiz', 'es-en')} className={`bg-gradient-to-r ${c.color} text-white font-bold py-2.5 px-2 rounded-xl flex items-center justify-center gap-1 text-xs hover:opacity-90 transition-opacity`}>
                      🇪🇸→🇬🇧 Fácil
                    </button>
                    <button onClick={() => openVocab(c.id, 'quiz', 'en-es')} className="bg-slate-700 text-white font-bold py-2.5 px-2 rounded-xl flex items-center justify-center gap-1 text-xs hover:opacity-90 transition-opacity">
                      🇬🇧→🇪🇸 Difícil
                    </button>
                    <button onClick={() => startContext(c.id)} className="bg-amber-500 text-white font-bold py-2.5 px-2 rounded-xl flex items-center justify-center gap-1 text-xs hover:opacity-90 transition-opacity col-span-2">
                      ✍️ Práctica en Oración
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {/* Práctica Mixta */}
          <button onClick={() => startContext('mixed')} className="w-full mt-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white font-black py-4 rounded-2xl flex items-center justify-center gap-2 text-base shadow-lg hover:opacity-90 transition-opacity">
            🎯 Práctica Mixta — Todas las categorías
          </button>
        </div>
      );
    }

    // Modo TARJETAS
    if (vocabMode === 'study') {
      const word = cat.data[vocabIndex];
      const total = cat.data.length;
      const progress = ((vocabIndex + 1) / total) * 100;
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => { setVocabMode(null); }} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> {cat.title}</button>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span>{cat.title} — Tarjetas</span>
              <span>{vocabIndex + 1} / {total}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className={`bg-gradient-to-r ${cat.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
            </div>
          </div>
          <div className="relative w-full aspect-[4/3] perspective-1000 cursor-pointer mb-6" onClick={() => setVocabIsFlipped(!vocabIsFlipped)}>
            <div className={`w-full h-full absolute transition-all duration-500 preserve-3d ${vocabIsFlipped ? 'rotate-y-180' : ''}`}>
              {/* Frente: inglés */}
              <div className="absolute w-full h-full backface-hidden bg-white border-2 border-slate-200 rounded-3xl shadow-sm flex flex-col items-center justify-center p-6 text-center">
                <span className="text-6xl mb-4">{word.emoji}</span>
                <h2 className="text-4xl font-black text-slate-800">{word.en}</h2>
                <p className="text-slate-400 text-sm mt-3">Toca para ver en español</p>
              </div>
              {/* Reverso: español */}
              <div className={`absolute w-full h-full backface-hidden rounded-3xl shadow-lg flex flex-col items-center justify-center p-6 text-center rotate-y-180 text-white bg-gradient-to-br ${cat.color}`}>
                <span className="text-6xl mb-4">{word.emoji}</span>
                <h2 className="text-4xl font-black">{word.es}</h2>
                <div className="bg-black/20 rounded-xl px-3 py-1.5 mt-4">
                  <p className="text-sm font-medium">💡 {word.tip}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); playAudio(word.en); }} className="mt-4 p-2.5 rounded-full bg-white/20 hover:bg-white/30">
                  <Volume2 size={20}/>
                </button>
              </div>
            </div>
          </div>
          <div className="flex justify-between gap-3">
            <button onClick={() => { if (vocabIndex > 0) { setVocabIndex(vocabIndex - 1); setVocabIsFlipped(false); } }} disabled={vocabIndex === 0} className="px-6 py-3 bg-white border-2 border-slate-200 rounded-xl font-semibold text-slate-600 disabled:opacity-40">Anterior</button>
            <button onClick={() => { if (vocabIndex < total - 1) { setVocabIndex(vocabIndex + 1); setVocabIsFlipped(false); } }} disabled={vocabIndex === total - 1} className="px-6 py-3 bg-slate-800 text-white rounded-xl font-semibold disabled:opacity-40">Siguiente</button>
          </div>
        </div>
      );
    }

    // Modo QUIZ
    if (vocabMode === 'quiz') {
      if (vocabFinished) {
        return (
          <div className="max-w-md mx-auto text-center">
            <button onClick={() => setVocabMode(null)} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-6xl mb-4">{cat.emoji}</div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">¡Quiz terminado!</h2>
              <p className="text-6xl font-black mb-6" style={{background: `linear-gradient(to right, var(--tw-gradient-stops))`, WebkitBackgroundClip: 'text'}}>
                <span className={cat.text}>{vocabScore}/{cat.data.length}</span>
              </p>
              <button onClick={() => openVocab(cat.id, 'quiz', vocabDirection)} className={`w-full bg-gradient-to-r ${cat.color} text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2`}><RotateCcw size={18}/> Intentar de nuevo</button>
            </div>
          </div>
        );
      }
      const word = cat.data[vocabIndex];
      const total = cat.data.length;
      const progress = ((vocabIndex + 1) / total) * 100;
      return (
        <div className="max-w-md mx-auto">
          <button onClick={() => setVocabMode(null)} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> {cat.title}</button>
          <div className="mb-3">
            <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
              <span>{cat.title} — {vocabDirection === 'es-en' ? '🇪🇸→🇬🇧 Fácil' : '🇬🇧→🇪🇸 Difícil'}</span>
              <span>{vocabIndex + 1}/{total} | Puntos: {vocabScore}</span>
            </div>
            <div className="w-full bg-slate-200 rounded-full h-1.5">
              <div className={`bg-gradient-to-r ${cat.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
            </div>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200">
            <div className="text-center mb-6">
              <span className="text-6xl">{word.emoji}</span>
              <h2 className="text-3xl font-black text-slate-800 mt-3">
                {vocabDirection === 'es-en' ? word.es : word.en}
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                {vocabDirection === 'es-en' ? '¿Cómo se dice en inglés?' : '¿Cómo se dice en español?'}
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {vocabQuizOptions.map((opt, i) => {
                const correctAnswer = vocabDirection === 'es-en' ? word.en : word.es;
                let base = 'border-2 rounded-xl py-3 px-2 font-semibold text-sm text-center transition-all';
                let style = 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-400';
                if (vocabQuizStatus !== 'idle') {
                  if (opt === correctAnswer) style = 'border-green-400 bg-green-50 text-green-700';
                  else if (opt === vocabQuizSelected) style = 'border-red-400 bg-red-50 text-red-700';
                  else style = 'border-slate-200 bg-slate-50 text-slate-400 opacity-60';
                }
                return (
                  <button key={i} onClick={() => handleVocabAnswer(opt)} disabled={vocabQuizStatus !== 'idle'} className={`${base} ${style}`}>
                    {opt}
                  </button>
                );
              })}
            </div>
            {vocabQuizStatus !== 'idle' && (
              <div className={`p-3 rounded-2xl mb-3 ${vocabQuizStatus === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
                <p className={`font-bold ${vocabQuizStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                  {vocabQuizStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: ${vocabDirection === 'es-en' ? word.en : word.es}`}
                </p>
                <p className="text-slate-400 text-xs mt-0.5">{vocabDirection === 'es-en' ? word.es : word.en} = {vocabDirection === 'es-en' ? word.en : word.es}</p>
                <p className="text-slate-500 text-xs mt-1">💡 {word.tip}</p>
              </div>
            )}
            {vocabQuizStatus !== 'idle' && (
              <button onClick={nextVocabQuestion} className="w-full bg-slate-800 text-white py-2.5 rounded-xl font-bold">
                {vocabIndex < total - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            )}
          </div>
        </div>
      );
    }
    return null;
  };

  const renderVocabContext = () => {
    const catMeta = ctxCatId === 'mixed'
      ? { title: 'Práctica Mixta', emoji: '🎯', color: 'from-orange-500 to-amber-500', text: 'text-orange-700' }
      : vocabCategories.find(c => c.id === ctxCatId) || {};

    if (ctxFinished) {
      const perfect = ctxScore === ctxItems.length;
      return (
        <div className="max-w-md mx-auto text-center">
          <button onClick={() => setView('vocab')} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20}/> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <div className="text-5xl mb-3">{perfect ? '🏆' : '📋'}</div>
            <h2 className="text-2xl font-black text-slate-800 mb-1">{perfect ? '¡Perfecto!' : '¡Ronda terminada!'}</h2>
            <p className={`text-5xl font-black mb-4 ${catMeta.text}`}>{ctxScore}/{ctxItems.length}</p>
            {ctxWrong.length > 0 && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-4 text-left">
                <p className="text-amber-800 font-bold text-sm mb-2">Practica estas ({ctxWrong.length}):</p>
                <div className="flex flex-wrap gap-1.5">
                  {ctxWrong.map((p, i) => (
                    <span key={i} className="bg-amber-100 text-amber-800 text-xs font-semibold px-2 py-1 rounded-lg">{p.emoji} {p.answer}</span>
                  ))}
                </div>
              </div>
            )}
            <div className="flex gap-2">
              {ctxWrong.length > 0 && (
                <button onClick={() => {
                  const pool = ctxWrong.sort(() => 0.5 - Math.random());
                  setCtxItems(pool); setCtxIndex(0); setCtxScore(0); setCtxSelected(null);
                  setCtxStatus('idle'); setCtxFinished(false); setCtxWrong([]);
                  setCtxOptions(buildCtxOptions(pool[0], contextPhrases));
                }} className="flex-1 bg-amber-500 text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-1">
                  <RotateCcw size={15}/> Repasar fallidas
                </button>
              )}
              <button onClick={() => startContext(ctxCatId)} className="flex-1 bg-slate-800 text-white py-2.5 rounded-xl font-bold text-sm flex items-center justify-center gap-1">
                <RotateCcw size={15}/> Nuevo intento
              </button>
            </div>
          </div>
        </div>
      );
    }

    const phrase = ctxItems[ctxIndex];
    if (!phrase) return null;
    const parts = phrase.sentence.split('___');
    const total = ctxItems.length;
    const progress = ((ctxIndex + 1) / total) * 100;

    return (
      <div className="max-w-md mx-auto">
        <button onClick={() => setView('vocab')} className="flex items-center text-slate-500 hover:text-slate-800 mb-4 font-medium"><ChevronLeft size={20}/> Volver</button>
        <div className="mb-3">
          <div className="flex justify-between text-xs text-slate-500 font-medium mb-1">
            <span>{catMeta.emoji} {catMeta.title} — En Oración</span>
            <span>{ctxIndex + 1}/{total} | ✅ {ctxScore}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-1.5">
            <div className={`bg-gradient-to-r ${catMeta.color} h-1.5 rounded-full transition-all duration-500`} style={{width: `${progress}%`}}/>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-3">
          {/* Oración con el hueco */}
          <div className="text-center mb-5">
            <span className="text-4xl">{phrase.emoji}</span>
            <p className="text-lg font-semibold text-slate-700 mt-3 leading-relaxed">
              {parts[0]}
              <span className={`inline-block mx-1 px-3 py-0.5 rounded-lg border-2 font-black text-base ${
                ctxStatus === 'idle' ? 'border-dashed border-amber-400 text-amber-400 bg-amber-50 min-w-[80px]' :
                ctxStatus === 'correct' ? 'border-green-400 bg-green-100 text-green-700' :
                'border-red-400 bg-red-100 text-red-700'
              }`}>
                {ctxStatus === 'idle' ? '  ?  ' : phrase.answer}
              </span>
              {parts[1]}
            </p>
            <p className="text-slate-400 text-xs mt-2 italic">Pista: <span className="font-semibold">{phrase.hint}</span></p>
          </div>

          {/* Opciones */}
          <div className="grid grid-cols-2 gap-2">
            {ctxOptions.map((opt, i) => {
              let cls = 'border-2 rounded-xl py-3 px-2 font-bold text-sm text-center transition-all cursor-pointer';
              if (ctxStatus === 'idle') cls += ' border-slate-200 bg-slate-50 text-slate-700 hover:border-amber-400 hover:bg-amber-50';
              else if (opt === phrase.answer) cls += ' border-green-400 bg-green-50 text-green-700';
              else if (opt === ctxSelected) cls += ' border-red-400 bg-red-50 text-red-700';
              else cls += ' border-slate-100 bg-slate-50 text-slate-400 opacity-50';
              return (
                <button key={i} onClick={() => handleCtxAnswer(opt)} disabled={ctxStatus !== 'idle'} className={cls}>
                  {opt}
                </button>
              );
            })}
          </div>
        </div>

        {/* Feedback */}
        {ctxStatus !== 'idle' && (
          <div className={`p-4 rounded-2xl mb-3 ${ctxStatus === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
            <div className="flex items-center gap-2">
              <button onClick={() => playAudio(phrase.answer)} className="p-2 rounded-full bg-white shadow-sm flex-shrink-0"><Volume2 size={15}/></button>
              <div>
                <p className={`font-bold text-sm ${ctxStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>
                  {ctxStatus === 'correct' ? '✅ ¡Correcto!' : `❌ Era: "${phrase.answer}"`}
                </p>
                <p className="text-slate-500 text-xs mt-0.5 italic">{phrase.hint} = {phrase.answer}</p>
              </div>
            </div>
          </div>
        )}
        {ctxStatus !== 'idle' && (
          <button onClick={nextCtxQuestion} className="w-full bg-slate-800 text-white py-3 rounded-xl font-bold">
            {ctxIndex < total - 1 ? 'Siguiente →' : 'Ver Resultados'}
          </button>
        )}
      </div>
    );
  };

  const renderMasterSetup = () => (
    <div className="max-w-2xl mx-auto">
      <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
      <div className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-3xl p-6 text-white mb-6">
        <h2 className="text-2xl font-black mb-2 flex items-center gap-2"><Trophy size={24}/> Configura tu Desafío Maestro</h2>
        <p className="opacity-90 text-sm">Selecciona los grupos que quieres mezclar en tu prueba aleatoria.</p>
      </div>
      <div className="flex gap-3 mb-4">
        <button onClick={selectAllMasterGroups} className="flex-1 py-2 bg-slate-800 text-white rounded-xl font-bold text-sm">Seleccionar Todo</button>
        <button onClick={deselectAllMasterGroups} className="flex-1 py-2 bg-white border-2 border-slate-300 text-slate-700 rounded-xl font-bold text-sm">Deseleccionar</button>
      </div>
      <div className="grid grid-cols-2 gap-3 mb-6">
        {verbGroups.map(g => (
          <button key={g.id} onClick={() => toggleMasterGroup(g.id)} className={`p-3 rounded-2xl border-2 text-left text-sm font-semibold transition-all ${masterSelectedGroups.includes(g.id) ? `${g.color} border-current` : 'bg-white border-slate-200 text-slate-400'}`}>
            {g.title}
          </button>
        ))}
      </div>
      <button onClick={startMasterChallenge} className="w-full bg-gradient-to-r from-amber-500 to-orange-500 text-white py-4 rounded-2xl font-black text-lg flex items-center justify-center gap-3 shadow-lg hover:opacity-90 transition-opacity">
        <Play size={22}/> ¡Iniciar Desafío ({masterSelectedGroups.length} grupos)!
      </button>
    </div>
  );

  const renderMaster = () => {
    if (!selectedGroup) return null;
    if (quizFinished) {
      // Fin de ronda 1 con errores → pantalla de repaso
      if (masterRound === 1 && masterWrongVerbs.length > 0) {
        return (
          <div className="max-w-md mx-auto text-center">
            <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
            <div className="bg-white rounded-3xl p-8 shadow-lg">
              <div className="text-5xl mb-4">📋</div>
              <h2 className="text-2xl font-black text-slate-800 mb-1">Ronda 1 terminada</h2>
              <p className="text-slate-500 mb-4">Puntaje: <span className="font-black text-indigo-600 text-xl">{score}/{masterRound1Total}</span></p>
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 mb-6">
                <p className="text-amber-800 font-bold text-sm mb-2">Verbos a repasar ({masterWrongVerbs.length}):</p>
                <div className="flex flex-wrap gap-2 justify-center">
                  {masterWrongVerbs.map((v, i) => (
                    <span key={i} className="bg-amber-100 text-amber-800 text-xs font-bold px-2 py-1 rounded-lg">{v.emoji} {v.es}</span>
                  ))}
                </div>
              </div>
              <button onClick={() => {
                setMasterRound1Score(score);
                setSelectedGroup(prev => ({ ...prev, verbs: masterWrongVerbs }));
                setMasterRound(2);
                setCurrentIndex(0);
                setScore(0);
                setQuizAnswers({ inf: '', past: '', part: '' });
                setQuizStatus('idle');
                setQuizFinished(false);
                setHintUsed(false);
                setMasterHintVisible(false);
                setMasterWrongVerbs([]);
                if (pastInputRef.current) pastInputRef.current.focus();
              }} className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2">
                <RotateCcw size={18}/> Repasar los {masterWrongVerbs.length} verbos fallidos
              </button>
            </div>
          </div>
        );
      }
      // Fin de ronda 1 sin errores O fin de ronda 2 → resultado final
      const isRound2 = masterRound === 2;
      return (
        <div className="max-w-md mx-auto text-center">
          <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
          <div className="bg-white rounded-3xl p-8 shadow-lg">
            <Trophy size={60} className="mx-auto text-amber-400 mb-4" />
            <h2 className="text-3xl font-black text-slate-800 mb-2">
              {isRound2 ? '¡Repaso completado!' : '¡Perfecto! ¡Sin errores!'}
            </h2>
            {isRound2 ? (
              <div className="space-y-2 mb-6">
                <div className="flex justify-between items-center bg-slate-50 rounded-xl px-4 py-2">
                  <span className="text-slate-500 text-sm font-medium">Ronda 1</span>
                  <span className="font-black text-slate-700">{masterRound1Score}/{masterRound1Total}</span>
                </div>
                <div className="flex justify-between items-center bg-amber-50 rounded-xl px-4 py-2">
                  <span className="text-amber-700 text-sm font-medium">Repaso</span>
                  <span className="font-black text-amber-600">{score}/{selectedGroup.verbs.length}</span>
                </div>
              </div>
            ) : (
              <p className="text-6xl font-black text-amber-500 mb-6">{score}/{masterRound1Total}</p>
            )}
            <button onClick={startMasterChallenge} className="w-full bg-amber-500 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2"><RotateCcw size={18}/> Nuevo Desafío</button>
          </div>
        </div>
      );
    }
    const verb = selectedGroup.verbs[currentIndex];
    return (
      <div className="max-w-md mx-auto">
        <button onClick={goBack} className="flex items-center text-slate-500 hover:text-slate-800 mb-6 font-medium"><ChevronLeft size={20} /> Volver</button>
        <div className="mb-4 flex justify-between text-slate-500 text-sm font-medium">
          <span>Desafío Maestro</span>
          <span>{currentIndex + 1}/{selectedGroup.verbs.length} | Puntos: {score}</span>
        </div>
        {verb.groupTitle && <span className="text-xs bg-slate-100 text-slate-500 px-2 py-1 rounded-full mb-4 inline-block">{verb.groupTitle}</span>}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 mb-4">
          <div className="text-center mb-6">
            <span className="text-6xl">{verb.emoji}</span>
            <h2 className="text-3xl font-black text-slate-800 mt-3">{verb.es}</h2>
            <p className="text-slate-400 text-sm mt-1 font-medium uppercase tracking-wide">¿Cuáles son las 3 formas?</p>
          </div>
          <form onSubmit={handleMasterSubmit} className="space-y-3">
            <div>
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Infinitivo</label>
                <span className="text-xs text-amber-600 font-semibold">{verb.es}</span>
              </div>
              <input ref={pastInputRef} value={quizAnswers.inf} onChange={e => setQuizAnswers(p => ({...p, inf: e.target.value}))} placeholder="Infinitive..." className="w-full mt-1 p-3 border-2 border-slate-200 rounded-xl focus:border-amber-400 outline-none" disabled={quizStatus !== 'idle'} autoComplete="off" />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Pasado Simple</label>
                <span className="text-xs text-amber-600 font-semibold">{verb.esPast}</span>
              </div>
              <input value={quizAnswers.past} onChange={e => setQuizAnswers(p => ({...p, past: e.target.value}))} placeholder="Simple Past..." className="w-full mt-1 p-3 border-2 border-slate-200 rounded-xl focus:border-amber-400 outline-none" disabled={quizStatus !== 'idle'} autoComplete="off" />
            </div>
            <div>
              <div className="flex justify-between items-center">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wide">Participio Pasado</label>
                <span className="text-xs text-amber-600 font-semibold">{verb.esPart}</span>
              </div>
              <input value={quizAnswers.part} onChange={e => setQuizAnswers(p => ({...p, part: e.target.value}))} placeholder="Past Participle..." className="w-full mt-1 p-3 border-2 border-slate-200 rounded-xl focus:border-amber-400 outline-none" disabled={quizStatus !== 'idle'} autoComplete="off" />
            </div>
            {quizStatus === 'idle' && (
              <div className="flex gap-2 pt-1">
                <div className="relative"
                  onMouseEnter={() => setMasterHintVisible(true)}
                  onMouseLeave={() => setMasterHintVisible(false)}>
                  <button type="button"
                    className="h-full px-4 bg-slate-100 hover:bg-amber-100 text-slate-500 hover:text-amber-600 rounded-xl font-bold text-sm border-2 border-slate-200 hover:border-amber-300 transition-colors flex items-center gap-1.5">
                    <HelpCircle size={16}/> Pista
                  </button>
                  {masterHintVisible && (
                    <div className="absolute bottom-full left-0 mb-2 w-64 bg-slate-800 text-white text-xs rounded-xl p-3 shadow-xl z-10">
                      <p className="font-bold text-amber-300 mb-1">💡 Pista del patrón:</p>
                      <p>{verb.tip}</p>
                      <p className="mt-1.5 text-slate-400">Empieza con: <span className="text-white font-bold">{verb.inf[0].toUpperCase()}...</span></p>
                    </div>
                  )}
                </div>
                <button type="submit" className="flex-1 bg-amber-500 text-white py-3 rounded-xl font-bold">Verificar</button>
              </div>
            )}
          </form>
          {quizStatus !== 'idle' && (
            <div className={`mt-4 p-4 rounded-2xl ${quizStatus === 'correct' ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'}`}>
              <p className={`font-bold text-lg ${quizStatus === 'correct' ? 'text-green-700' : 'text-red-700'}`}>{quizStatus === 'correct' ? '✅ ¡Correcto!' : '❌ Incorrecto'}</p>
              {quizStatus === 'incorrect' && <p className="text-slate-600 text-sm mt-1">Correcto: <strong>{verb.inf} / {verb.past} / {verb.part}</strong></p>}
              <div className="flex items-center gap-2 mt-2">
                <button onClick={() => playAudio(`${verb.inf}, ${verb.past}, ${verb.part}`)} className="p-2 rounded-full bg-slate-100 text-slate-600 flex-shrink-0"><Volume2 size={16}/></button>
                <p className="text-slate-500 text-sm italic">💡 {verb.tip}</p>
              </div>
              <button onClick={() => {
                if (currentIndex < selectedGroup.verbs.length - 1) { setCurrentIndex(currentIndex + 1); setQuizAnswers({ inf: '', past: '', part: '' }); setQuizStatus('idle'); setHintUsed(false); setMasterHintVisible(false); if (pastInputRef.current) pastInputRef.current.focus(); }
                else { setQuizFinished(true); }
              }} className="mt-3 w-full bg-slate-800 text-white py-2 rounded-xl font-bold">
                {currentIndex < selectedGroup.verbs.length - 1 ? 'Siguiente →' : 'Ver Resultados'}
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-indigo-100 selection:text-indigo-900 pb-12">
      <style dangerouslySetInnerHTML={{__html: `.perspective-1000 { perspective: 1000px; } .preserve-3d { transform-style: preserve-3d; } .backface-hidden { backface-visibility: hidden; } .rotate-y-180 { transform: rotateY(180deg); }`}} />
      <header className="bg-white border-b border-slate-200 px-6 py-4 mb-8 sticky top-0 z-20">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 text-white p-2 rounded-lg"><BookOpen size={24} /></div>
            <span className="text-xl font-bold text-slate-800">VerbosPro</span>
          </div>
          <button onClick={startExpress} className="bg-gradient-to-r from-yellow-500 to-amber-500 text-white font-bold text-xs px-3 py-2 rounded-xl shadow hover:opacity-90 transition-opacity flex items-center gap-1">
            <Zap size={14}/> 3 min
          </button>
        </div>
      </header>
      <main className="max-w-4xl mx-auto px-6">
        {view === 'home' && renderHome()}
        {view === 'study' && renderStudy()}
        {view === 'quiz' && renderQuiz()}
        {view === 'sentences' && renderSentences()}
        {view === 'auxiliaries' && renderAuxiliaries()}
        {view === 'master-setup' && renderMasterSetup()}
        {view === 'master' && renderMaster()}
        {view === 'vocab' && renderVocab()}
        {view === 'vocab-context' && renderVocabContext()}
        {view === 'tenses' && renderTenses()}
        {view === 'daily' && renderDaily()}
        {view === 'listening' && renderListening()}
        {view === 'survival' && renderSurvival()}
        {view === 'phrasal' && renderPhrasal()}
        {view === 'express' && renderExpress()}
      </main>
    </div>
  );
}
