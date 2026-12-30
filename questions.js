// lvl: 1 — лёгкий, 2 — средний, 3 — сложный
const ALL_QUESTIONS = [];
const mix = a => [...a].sort(() => Math.random() - .5);
function add(lvl, q, right, wrong) {
    const w = mix([...new Set(wrong)].filter(v => v !== right)).slice(0, 3);
    ALL_QUESTIONS.push({ n: ALL_QUESTIONS.length + 1, lvl, q, a: [right, ...w], c: 0 });
}
const list = s => s.trim().split(/;\s*/);

// Словарь: «испанский=русский»
const words = (lvl, s) => { const l = list(s).map(p => p.split('=')); l.forEach(([es, ru]) => add(lvl, `Как переводится «${es}»?`, ru, l.map(p => p[1]))); };
words(1, `casa=дом;perro=собака;gato=кошка;agua=вода;pan=хлеб;leche=молоко;libro=книга;mesa=стол;silla=стул;puerta=дверь;ventana=окно;calle=улица;ciudad=город;país=страна;amigo=друг;madre=мать;padre=отец;hermano=брат;hermana=сестра;niño=мальчик;niña=девочка;escuela=школа;maestro=учитель;sol=солнце;luna=луна;mar=море;río=река;montaña=гора;árbol=дерево;flor=цветок;manzana=яблоко;naranja=апельсин;carne=мясо;pescado=рыба (еда);queso=сыр;huevo=яйцо;día=день;noche=ночь;mañana=утро;tarde=вечер;año=год;rojo=красный;azul=синий;verde=зелёный;amarillo=жёлтый;negro=чёрный;blanco=белый;grande=большой;pequeño=маленький;bueno=хороший;malo=плохой;nuevo=новый;viejo=старый;hola=привет;adiós=до свидания;gracias=спасибо;por favor=пожалуйста;lo siento=мне жаль;sí=да;hoy=сегодня;ayer=вчера;siempre=всегда;nunca=никогда;aquí=здесь;mucho=много;poco=мало;coche=машина;tren=поезд;avión=самолёт;dinero=деньги`);
words(2, `aeropuerto=аэропорт;billete=билет;equipaje=багаж;habitación=комната;cocina=кухня;baño=ванная;llave=ключ;cuchara=ложка;tenedor=вилка;cuchillo=нож;vaso=стакан;plato=тарелка;desayuno=завтрак;almuerzo=обед;cena=ужин;cuenta=счёт;tienda=магазин;mercado=рынок;precio=цена;ropa=одежда;zapatos=обувь;abrigo=пальто;falda=юбка;camisa=рубашка;rodilla=колено;hombro=плечо;cabeza=голова;corazón=сердце;salud=здоровье;médico=врач;enfermedad=болезнь;trabajo=работа;sueldo=зарплата;jefe=начальник;vecino=сосед;pueblo=деревня;bosque=лес;isla=остров;nube=облако;lluvia=дождь;nieve=снег;viento=ветер;barato=дешёвый;caro=дорогой;rápido=быстрый;lento=медленный;ancho=широкий;estrecho=узкий;lleno=полный;vacío=пустой;limpio=чистый;sucio=грязный;temprano=рано;todavía=ещё;pronto=скоро;quizás=возможно;además=кроме того;alrededor=вокруг;debajo=под;encima=сверху`);
words(3, `embarazada=беременная;éxito=успех;fracaso=провал;desarrollo=развитие;medio ambiente=окружающая среда;ayuntamiento=мэрия;huelga=забастовка;apellido=фамилия;carpeta=папка;alfombra=ковёр;sensible=чувствительный;actualmente=в настоящее время;realmente=действительно;asistir=присутствовать;lograr=добиваться;aprovechar=использовать с пользой;echar de menos=скучать;sin embargo=однако;aunque=хотя;a pesar de=несмотря на;por lo tanto=следовательно;mientras=пока;apenas=едва;de repente=внезапно;desafío=вызов;ventaja=преимущество;amenaza=угроза;conocimiento=знание;propósito=намерение;confianza=доверие;orgullo=гордость;esperanza=надежда;recuerdo=воспоминание;investigación=исследование;ciudadano=гражданин`);

// Правильные глаголы: формы строятся по окончаниям
const P = ['yo', 'tú', 'él', 'nosotros', 'vosotros', 'ellos'];
const E3 = {
    ar: { pres: 'o as a amos áis an', past: 'é aste ó amos asteis aron', imp: 'aba abas aba ábamos abais aban' },
    er: { pres: 'o es e emos éis en', past: 'í iste ió imos isteis ieron', imp: 'ía ías ía íamos íais ían' },
    ir: { pres: 'o es e imos ís en', past: 'í iste ió imos isteis ieron', imp: 'ía ías ía íamos íais ían' }
};
const FUT = 'é ás á emos éis án'.split(' ');
const verbs = 'hablar cantar bailar trabajar mirar escuchar comprar cocinar viajar caminar nadar tomar usar ayudar esperar comer beber correr aprender vender responder temer vivir escribir abrir recibir subir partir decidir permitir'.split(' ');
const forms = (v, t) => t === 'fut' ? FUT.map(e => v + e) : E3[v.slice(-2)][t].split(' ').map(e => v.slice(0, -2) + e);
[['pres', 'настоящее время (presente)', 1], ['past', 'прошедшее (pretérito indefinido)', 2], ['imp', 'прошедшее (imperfecto)', 3], ['fut', 'будущее (futuro)', 2]].forEach(([t, name, lvl], k) =>
    verbs.forEach((v, i) => {
        const p = (i + k) % 6, own = forms(v, t);
        add(lvl, `«${v}», ${name}, лицо «${P[p]}»?`, own[p], [...own, ...forms(v, t === 'pres' ? 'fut' : 'pres')]);
    }));
// Пропуски и неправильные формы: «предложение|верно|ошибки»
const gap = (lvl, s) => s.trim().split('\n').forEach(l => { const [q, ok, ...bad] = l.split('|'); add(lvl, `Заполните пропуск: ${q}`, ok, bad); });
gap(1, `Yo ___ estudiante. (ser)|soy|eres|es|estoy
Tú ___ muy alto. (ser)|eres|es|soy|estás
Nosotros ___ en casa. (estar)|estamos|somos|están|estáis
Ella ___ veinte años. (tener)|tiene|tene|tienes|es
Yo ___ al colegio. (ir)|voy|vo|va|iyo
¿Cómo te ___?|llamas|llamo|llama|llaman
___ un libro en la mesa.|Hay|Es|Está|Son
Me ___ el chocolate.|gusta|gusto|gustan|gustas
Me ___ los perros.|gustan|gusta|gusto|gustáis
Yo ___ la cena. (hacer)|hago|haco|hazo|hace
Yo ___ la verdad. (decir)|digo|deco|dico|dice
Yo no ___. (saber)|sé|sabo|sepo|sabe`);
gap(2, `Ayer yo ___ al cine. (ir)|fui|iba|voy|andé
Ayer él ___ la tarea. (hacer)|hizo|hació|haze|hice
Ellos ___ tarde. (venir, indefinido)|vinieron|venieron|venimos|vinieren
Yo ___ un coche ayer. (ver)|vi|veí|viste|veo
Hemos ___ la puerta. (abrir)|abierto|abrido|abriendo|abrimos
He ___ una carta. (escribir)|escrito|escribido|escribiendo|escribo
Has ___ la mesa. (poner)|puesto|ponido|poniendo|pones
Estoy ___. (dormir)|durmiendo|dormiendo|dormido|dormir
Este regalo es ___ ti.|para|por|de|a
Gracias ___ tu ayuda.|por|para|de|con
Madrid ___ en España.|está|es|hay|son
La sopa ___ fría hoy.|está|es|hay|ser
Mañana nosotros ___ a salir. (ir)|vamos|imos|van|voy
Yo ___ venir mañana. (poder)|puedo|podo|puede|podemos
¿Cuánto ___ estos zapatos? (costar)|cuestan|costan|cuesta|cuestas`);
gap(3, `Quiero que tú ___. (venir)|vengas|vienes|venes|vendrás
Espero que ___ buen tiempo. (hacer)|haga|hace|hará|haza
Si ___ dinero, viajaría. (tener)|tuviera|tengo|tendría|tenga
Cuando ___ mayor, seré médico. (ser)|sea|seré|sería|fuera
No creo que él ___ razón. (tener)|tenga|tiene|tendrá|tena
Mañana ___ la verdad. (yo, saber)|sabré|saberé|sepré|supe
Yo que tú, no lo ___. (hacer)|haría|haré|hacería|hice
Ojalá ___ pronto el verano. (llegar)|llegue|llega|llegará|llege
Me pidió que le ___. (ayudar)|ayudara|ayudaría|ayudo|ayudaré
¡No ___ eso! (tú, decir)|digas|dices|di|diga`);

// Род и артикль
const art = (lvl, s) => list(s).forEach(r => { const [w, ok] = r.split('='); add(lvl, `Какой артикль нужен: ___ ${w}?`, ok, ['el', 'la', 'los', 'las']); });
art(1, `perro=el;casa=la;libros=los;mesas=las;sol=el;luna=la;coche=el;calle=la;niños=los;flores=las`);
art(2, `día=el;mano=la;mapa=el;foto=la;problema=el;leche=la;puente=el;clave=la;idioma=el;ciudades=las`);
art(3, `agua (ед. число)=el;moto=la;planeta=el;sal=la;sistema=el;nariz=la;clima=el;imagen=la;análisis (мн. число)=los;crisis (мн. число)=las`);
// Числа
list(`uno=1;dos=2;tres=3;cuatro=4;cinco=5;seis=6;siete=7;ocho=8;nueve=9;diez=10;once=11;doce=12;trece=13;catorce=14;quince=15;veinte=20;treinta=30;cuarenta=40;cincuenta=50;sesenta=60;setenta=70;ochenta=80;noventa=90;cien=100;quinientos=500;setecientos=700;novecientos=900;mil=1000`).forEach(r => { const [w, v] = r.split('='); add(1, `Какое число означает «${w}»?`, v, [+v + 1, +v + 10, +v * 10, +v + 2, Math.abs(+v - 1)].map(String)); });
words(1, `tío=дядя;tía=тётя;abuelo=дедушка;abuela=бабушка;hijo=сын;hija=дочь;pájaro=птица;caballo=лошадь;vaca=корова;cerdo=свинья;oso=медведь;lobo=волк;conejo=кролик;pollo=курица;arroz=рис;sal=соль;azúcar=сахар;fresa=клубника;uva=виноград;cebolla=лук;patata=картофель;mano=рука;pie=ступня;ojo=глаз;boca=рот;nariz=нос;oreja=ухо;diente=зуб;lunes=понедельник;martes=вторник;miércoles=среда;jueves=четверг;viernes=пятница;sábado=суббота;domingo=воскресенье;enero=январь;mayo=май;verano=лето;invierno=зима;primavera=весна;otoño=осень;cielo=небо;estrella=звезда;cama=кровать;reloj=часы`);
words(2, `espejo=зеркало;almohada=подушка;manta=одеяло;toalla=полотенце;jabón=мыло;escalera=лестница;techo=потолок;suelo=пол;pared=стена;techumbre=кровля;carretera=шоссе;puente=мост;esquina=угол;semáforo=светофор;parada=остановка;maleta=чемодан;sello=марка;sobre=конверт;periódico=газета;pantalla=экран;teclado=клавиатура;ordenador=компьютер;bolígrafo=ручка;cuaderno=тетрадь;tijeras=ножницы;aguja=игла;martillo=молоток;bosquejo=набросок;tormenta=гроза;niebla=туман;hielo=лёд;fuego=огонь;humo=дым;arena=песок;piedra=камень`);
words(3, `alcalde=мэр;juez=судья;abogado=адвокат;ley=закон;gobierno=правительство;guerra=война;paz=мир;libertad=свобода;pobreza=бедность;riqueza=богатство;crecimiento=рост;disminución=уменьшение;peligro=опасность;suerte=удача;pereza=лень;envidia=зависть;sabiduría=мудрость;juventud=молодость;vejez=старость;soledad=одиночество;amistad=дружба;belleza=красота;tristeza=грусть;alegría=радость;miedo=страх;vergüenza=стыд;sombra=тень;orilla=берег;cumbre=вершина;cosecha=урожай;herramienta=инструмент;rendimiento=производительность;asignatura=учебный предмет;plazo=срок;reto=испытание;hallazgo=находка;madrugada=раннее утро;sobremesa=беседа после еды`);
words(2, `llave inglesa=гаечный ключ;abeja=пчела;hormiga=муравей;mariposa=бабочка`);
ALL_QUESTIONS.length = 500;
