/* NeuroGuIA — programa principal (fuera de index.html por la protección CSP, 24 dic 2026). */
document.addEventListener("error",e=>{const t=e.target;if(t&&t.tagName==="IMG"&&t.hasAttribute("data-quitar-si-falla"))t.remove();},true);

/* ================= Contenido ================= */
const DOM={
 SEN:{n:"Sensorial",it:["Se tapa los oídos o se altera con ruidos (licuadora, secador, fiestas).","Rechaza ropa, etiquetas o texturas de alimentos.","Se incomoda con luces fuertes o lugares con mucho movimiento.","Busca estímulos todo el tiempo: gira, salta o toca todo.","Se desorganiza en lugares concurridos (supermercado, centro comercial)."]},
 COM:{n:"Comunicación y lenguaje",it:["Le cuesta pedir con palabras lo que necesita.","No sigue instrucciones de más de un paso.","Toma todo al pie de la letra (bromas, frases hechas).","Repite frases de videos o de otras personas fuera de contexto.","Le cuesta mantener una conversación."]},
 SOC:{n:"Interacción social",it:["Prefiere jugar solo aunque haya otros niños.","Le cuesta esperar turnos o compartir.","No parece notar cómo se sienten los demás.","Tiene conflictos frecuentes con hermanos, primos o amigos.","Evita reuniones familiares o sociales."]},
 REG:{n:"Regulación emocional y conducta",it:["Tiene crisis o berrinches intensos.","Se altera mucho cuando cambian los planes.","Pasa mucho tiempo en movimientos o juegos repetitivos.","Se hace daño o agrede a otros cuando se altera.","Le cuesta calmarse sin ayuda de un adulto."]},
 ATE:{n:"Atención y organización",it:["Se distrae con facilidad.","Deja las tareas sin terminar.","Olvida objetos o lo que se le pidió.","Le cuesta organizar sus tareas escolares.","No logra estar quieto, por ejemplo en las comidas."]},
 LEC:{n:"Lectura y escritura",it:["Le cuesta leer como otros niños de su edad.","Confunde o invierte letras.","No entiende bien lo que lee.","Su escritura es difícil de entender.","Evita leer o escribir."]},
 CAL:{n:"Cálculo",it:["Le cuesta manejar los números para su edad.","Confunde sumas, restas u otras operaciones.","No logra resolver problemas con palabras.","Usa los dedos para contar más de lo esperado.","Le cuesta memorizar las tablas."]},
 MOT:{n:"Motricidad",it:["Le cuesta usar el lápiz, las tijeras o colorear.","Se cansa rápido al escribir.","Es torpe en juegos o deportes.","Le cuesta vestirse, abotonarse o usar los cubiertos.","Tropieza o choca con objetos con frecuencia."]}
};
const PRE={
 LEC:{n:"Preparación para la lectoescritura",it:["No reconoce su nombre escrito.","Le cuesta identificar el sonido inicial de las palabras.","Muestra poco interés por los cuentos.","Le cuesta ordenar una secuencia de imágenes.","Evita rayar, trazar o dibujar."]},
 CAL:{n:"Nociones numéricas",it:["Le cuesta contar objetos uno a uno.","No compara cantidades (más, menos, igual).","Le cuesta clasificar por color, forma o tamaño.","No reconoce los números del 1 al 5.","Le cuesta seguir patrones sencillos."]}
};
const FORT=["Memoria visual","Interés intenso en temas específicos","Habilidades artísticas","Habilidades musicales","Gusto por la tecnología","Se adapta bien a las rutinas","Atención al detalle","Buena memoria para datos","Cariñoso con su familia","Bueno con rompecabezas y construcción"];
const GUIA={
 SEN:{casa:["Anticipe los lugares ruidosos o concurridos y lleve protectores auditivos.","Retire etiquetas de la ropa y respete las texturas que tolera, ampliando poco a poco.","Tenga en casa un rincón tranquilo con luz suave al que pueda ir cuando se sature."],col:["Ubicarlo lejos de puertas, ventanas y fuentes de ruido; permitir protectores auditivos en actividades grupales.","Disponer un espacio de calma al que pueda ir con una señal acordada.","Anticipar actos, simulacros y actividades ruidosas con aviso previo."]},
 COM:{casa:["Dé una instrucción a la vez, con frases cortas y apoyándose en imágenes.","Evite ironías; explique el significado de frases hechas.","Espere su respuesta sin apresurarlo y celebre cada intento de comunicarse."],col:["Entregar las instrucciones por escrito y con pictogramas, además de la explicación oral.","Dar una instrucción a la vez y verificar que la comprendió.","Permitir respuestas orales, señaladas o con apoyos visuales en las evaluaciones."]},
 SOC:{casa:["Organice encuentros cortos con uno o dos niños y una actividad estructurada.","Use historias sociales para enseñar turnos, saludos y cómo resolver conflictos.","Juegue a esperar turnos con juegos de mesa sencillos."],col:["Asignar roles concretos en el trabajo en grupo.","Designar un compañero tutor para recreos y actividades grupales.","Ofrecer opciones de juego estructurado en el recreo."]},
 REG:{casa:["Use una agenda visual y avise los cambios de planes con anticipación.","Acuerde con la familia un plan de calma: lugar, objeto y frase que le ayudan.","Durante una crisis hable poco, con voz baja, y proteja su seguridad; converse cuando esté tranquilo."],col:["Anticipar los cambios de rutina con aviso previo y apoyo visual.","Conocer y aplicar el plan de manejo de crisis acordado con la familia.","Permitir salidas breves y acordadas a un espacio de calma."]},
 ATE:{casa:["Divida las tareas en pasos cortos con pausas de movimiento.","Use listas de chequeo y un temporizador visual.","Estudie en un lugar fijo, ordenado y sin pantallas encendidas."],col:["Dividir tareas y evaluaciones en bloques cortos con pausas activas.","Ubicarlo cerca del docente y lejos de distractores.","Conceder tiempo adicional en las evaluaciones."]},
 LEC:{casa:["Lean juntos 10 a 15 minutos al día sobre temas que le interesen.","Use letra grande y textos cortos; lea usted en voz alta cuando haga falta.","Refuerce el esfuerzo más que los errores de ortografía."],col:["Leerle en voz alta los enunciados de tareas y evaluaciones.","No penalizar la ortografía en áreas distintas a lenguaje.","Reducir la copia del tablero y entregar resúmenes impresos."]},
 CAL:{casa:["Practique los números en situaciones reales: compras, recetas, juegos.","Permita material concreto (fichas, regletas) mientras aprende.","Practique pocos ejercicios bien hechos en lugar de muchas planas."],col:["Permitir material concreto o tabla de apoyo según el objetivo de la clase.","Enseñar las operaciones con secuencias visuales paso a paso.","Reducir el número de ejercicios manteniendo el objetivo evaluado."]},
 MOT:{casa:["Juegue con plastilina, pinzas y ensartados para fortalecer las manos.","Use lápices gruesos o adaptadores de agarre.","Dé tiempo extra para vestirse y practique con ropa de broches grandes."],col:["Permitir lápices gruesos, adaptadores de agarre y tijeras adaptadas.","Reducir la escritura a mano y permitir pausas.","Evaluar educación física por progreso individual."]}
};
const LECC=[
 ["Trámites: el Certificado Único",`<p>La Ley 2628 de 2026 creó un Certificado Único para las personas con autismo y otras condiciones del neurodesarrollo. Es voluntario y busca facilitar el acceso a beneficios en salud, educación y otros servicios.</p><p>La ley todavía está en proceso de reglamentación, así que los pasos exactos para obtenerlo pueden cambiar. Mientras tanto, organice en la sección "Estudios y resultados" los diagnósticos, informes y órdenes de su hijo: los necesitará para el trámite.</p>`],
 ["Sus derechos en salud ante la EPS",`<p>Su hijo tiene derecho a diagnóstico, terapias y medicamentos formulados a través de su EPS. Pida siempre por escrito las órdenes y, si un servicio es negado, solicite la negación por escrito con el motivo.</p><p>Si no hay respuesta, puede presentar una petición, queja o reclamo ante la EPS y luego ante la Superintendencia Nacional de Salud. Cuando está en riesgo un derecho fundamental, la acción de tutela es otra vía. Guarde todo en la app: fechas, órdenes y respuestas.</p>`],
 ["¿Qué son las condiciones del neurodesarrollo?",`<p>Son formas distintas en que el cerebro se desarrolla y procesa la información. Incluyen el trastorno del espectro autista, el TDAH, los trastornos del aprendizaje (como la dislexia) y otras condiciones.</p><p>No son una enfermedad que se "cura", sino una condición con la que su hijo puede aprender, desarrollarse y ser feliz con los apoyos adecuados. Mientras más temprano se identifiquen las necesidades, mejores resultados.</p>`],
 ["Anticipar: la herramienta más poderosa",`<p>Muchos niños con autismo o TDAH se angustian con lo inesperado. Anticipar significa contarles antes, de forma clara y visual, qué va a pasar.</p><p>Use la agenda del día con dibujos o fotos, avise los cambios con tiempo y prepare las salidas nuevas (una cita médica, una fiesta) mostrando fotos del lugar o contando una historia corta sobre lo que ocurrirá.</p>`],
 ["Cómo actuar durante una crisis",`<p>Una crisis no es mala conducta: es un desborde porque su hijo no logra manejar lo que siente o percibe. Durante la crisis no es momento de enseñar ni castigar.</p><p>Mantenga la calma, hable poco y en voz baja, reduzca el ruido y la luz, y proteja su seguridad. Cuando esté tranquilo, identifiquen juntos qué la provocó. Registrarlo en el diario ayuda a encontrar patrones.</p><p>Si su hijo se hace daño o agrede con frecuencia, consulte a un profesional.</p>`],
 ["El sueño importa",`<p>Dormir mal aumenta la irritabilidad, las crisis y las dificultades de atención. Mantenga horarios fijos para acostarse y levantarse, incluso los fines de semana.</p><p>Apague pantallas al menos una hora antes de dormir y cree una rutina corta y predecible: baño, pijama, cuento, luz apagada. Registre las horas de sueño en el diario para ver su relación con las crisis.</p>`],
 ["Alimentación selectiva",`<p>Es común que rechacen alimentos por su textura, color u olor. Obligar suele empeorar el rechazo.</p><p>Ofrezca el alimento nuevo junto a uno que ya acepta, en porciones muy pequeñas y sin presión. Pueden hacer falta muchas exposiciones antes de que lo pruebe. Si la dieta es muy limitada o hay pérdida de peso, consulte al médico.</p>`],
 ["Medicamentos: uso seguro",`<p>Administre solo los medicamentos formulados por el médico, en la dosis y el horario indicados. No suspenda ni cambie la dosis sin consultarlo.</p><p>Anote en la app cualquier efecto que note (sueño, apetito, irritabilidad) y lleve ese registro a la consulta. Guarde los medicamentos fuera del alcance de los niños.</p>`],
 ["Los derechos de su hijo en el colegio",`<p>En Colombia, el Decreto 1421 de 2017 establece que los colegios deben elaborar un Plan Individual de Ajustes Razonables (PIAR) para los estudiantes con discapacidad, con participación de la familia.</p><p>La Ley 2628 de 2026 fortalece la atención e inclusión de las personas con autismo y otras condiciones del neurodesarrollo en salud, educación y trabajo, y crea un Certificado Único de carácter voluntario. Parte de la ley está en proceso de reglamentación.</p><p>Usted puede compartir con el colegio las orientaciones que genera NeuroGuIA como aporte para construir el PIAR.</p>`],
 ["Cómo hablar con el colegio",`<p>Pida una reunión con el director de grupo y el docente de apoyo. Lleve el documento de orientaciones de NeuroGuIA y, si los tiene, los informes de los profesionales.</p><p>Hable de lo que funciona en casa, no solo de las dificultades. Acuerden pocos ajustes concretos, quién los aplica y cuándo revisarán los avances. Pida que los acuerdos queden por escrito.</p>`],
 ["Cuidar a quien cuida",`<p>Acompañar a un hijo con necesidades de apoyo es exigente. Su bienestar también cuenta: busque espacios de descanso, apóyese en la familia y en grupos de padres.</p><p>Pedir ayuda no es fallar. Si se siente agotado o desbordado, hable con un profesional.</p>`]
];

const LEGAL={"politica": [["Política de tratamiento de datos personales de NeuroGuIA", null], ["1. Responsable del tratamiento", ["SKYNETGENESIS S.A.S., NIT 902.115.017-1, con domicilio en Calle 22 No. 18-18, local 3, barrio Catalina 2000, Santa Marta (Magdalena), Colombia. Correo: soporte@skynetgenesis.com. WhatsApp: 304 437 5758. NeuroGuIA es una aplicación de SKYNETGENESIS S.A.S.."]], ["2. Normas que se aplican", ["Constitución Política (artículos 15 y 44), Ley Estatutaria 1581 de 2012, Decreto 1074 de 2015 (Capítulo 25, que compila el Decreto 1377 de 2013), Ley 1098 de 2006 (Código de la Infancia y la Adolescencia), Sentencia C-748 de 2011 de la Corte Constitucional y las instrucciones de la Superintendencia de Industria y Comercio."]], ["3. Qué datos tratamos", ["Del acudiente y de los cuidadores: nombre, correo, teléfono, parentesco y datos de ingreso a la aplicación.", "Del niño, niña o adolescente: nombre, edad, nivel y grado escolar, colegio, y la información que la familia registre: diario, crisis, sueño, alimentación, medicamentos, evaluaciones, estudios y resultados, plan de crisis, rutina y documentos.", "Buena parte de esta información es dato sensible (salud) y corresponde a menores de edad: por eso recibe la máxima protección.", "Datos de pago: los procesa la pasarela Bold o, en la app de Android, Google Play. NeuroGuIA no recibe ni guarda números de tarjetas ni claves bancarias."]], ["4. Para qué los usamos (finalidades)", ["Prestar los servicios de la aplicación a la familia: registro diario, recordatorios y alarmas, evaluación mensual, estadísticas, documentos de orientación y plan de crisis.", "Permitir que los cuidadores invitados por el titular registren y consulten la información que les corresponde.", "Solo cuando la familia lo pida y lo autorice en ese momento: compartir la historia con Clínica Reina Elizabeth IPS para su atención y seguimiento.", "Gestionar la cuenta, la prueba gratis, los pagos, el soporte y los avisos de servicio por correo.", "Cumplir obligaciones legales. Nunca vendemos ni cedemos los datos, ni los usamos para publicidad de terceros."]], ["5. Datos de niños, niñas y adolescentes", ["Los tratamos únicamente porque responden y respetan su interés superior y para asegurar sus derechos fundamentales, en especial su salud y su educación (artículo 7 de la Ley 1581 de 2012, Sentencia C-748 de 2011 y artículo 2.2.2.25.2.9 del Decreto 1074 de 2015).", "La autorización la da su representante legal (padre, madre o quien tenga la representación), quien declara serlo al crear la cuenta, después de escuchar la opinión del niño, niña o adolescente según su madurez y capacidad de entender el asunto.", "Las cuentas solo pueden crearlas personas mayores de edad."]], ["6. Datos sensibles", ["Usted no está obligado a entregar datos sensibles ni a responder preguntas sobre ellos. Ninguna función se condiciona a entregarlos, salvo la que por su naturaleza los necesita (por ejemplo, el registro de medicamentos). Usted decide qué registra."]], ["7. Sus derechos", ["Conocer, actualizar y rectificar sus datos y los de su hijo o hija.", "Pedir prueba de la autorización que entregó.", "Ser informado sobre el uso que se les ha dado.", "Revocar la autorización y pedir la supresión de los datos cuando no se respeten los principios, derechos y garantías de la ley. Desde «Mi cuenta» puede descargar todos sus datos y eliminar la cuenta con todos sus registros.", "Presentar quejas ante la Superintendencia de Industria y Comercio, después de agotar la consulta o el reclamo ante nosotros.", "Acceder gratis a sus datos."]], ["8. Cómo hacer consultas y reclamos", ["Escriba a soporte@skynetgenesis.com con su nombre, su documento, el correo de la cuenta y lo que pide. El área responsable es la Gerencia de SKYNETGENESIS S.A.S..", "Consultas: se responden en máximo 10 días hábiles (prorrogables 5 más, avisándole el motivo).", "Reclamos (corrección, actualización, supresión o incumplimiento): se responden en máximo 15 días hábiles (prorrogables 8 más, avisándole el motivo). Si el reclamo está incompleto, le pediremos completarlo dentro de los 5 días siguientes."]], ["9. Quién más ayuda a prestar el servicio", ["Para funcionar, NeuroGuIA usa proveedores que tratan los datos por nuestra cuenta y bajo nuestras instrucciones (encargados): Render (servidor) y Neon (base de datos), en Estados Unidos; Brevo (envío de correos), en la Unión Europea; Bold (pagos en la página web), en Colombia; Google Play (pagos en la app de Android), en Estados Unidos.", "Estados Unidos y los países de la Unión Europea están en la lista de países con nivel adecuado de protección de la Superintendencia de Industria y Comercio (Circular Externa 005 de 2017).", "Clínica Reina Elizabeth IPS recibe la historia solo cuando la familia lo pide y lo autoriza, y desde ese momento la trata como responsable bajo su propia política y la reserva de la historia clínica."]], ["10. Seguridad", ["La información de salud se guarda cifrada en la base de datos. Las contraseñas se guardan cifradas y nadie puede leerlas. El ingreso se bloquea tras varios intentos fallidos y cada perfil solo ve lo que le corresponde. Ningún sistema es infalible: si ocurriera un incidente de seguridad lo informaremos a la Superintendencia de Industria y Comercio y a los afectados."]], ["11. Cuánto tiempo guardamos los datos", ["Mientras la cuenta exista. Si la cuenta se cierra por falta de pago, los datos se conservan para que la familia pueda volver. Si usted elimina la cuenta, sus datos se borran de inmediato del sistema y desaparecen de las copias de seguridad en un plazo máximo de 30 días, salvo lo que la ley obligue a conservar (por ejemplo, registros contables de los pagos)."]], ["12. Vigencia y cambios", ["Esta política rige desde el 31 de octubre de 2026. Si la cambiamos de forma importante le avisaremos dentro de la aplicación o por correo antes de aplicar el cambio, y le pediremos una nueva autorización cuando la ley lo exija."]]], "terminos": [["Términos y condiciones de uso de NeuroGuIA", null], ["1. Quién presta el servicio", ["NeuroGuIA es una aplicación de SKYNETGENESIS S.A.S., NIT 902.115.017-1, Calle 22 No. 18-18, local 3, barrio Catalina 2000, Santa Marta (Magdalena), Colombia. Contacto: soporte@skynetgenesis.com, WhatsApp 304 437 5758."]], ["2. Qué es y qué no es NeuroGuIA", ["Es una herramienta de organización, seguimiento y orientación para familias de niños, niñas y jóvenes con autismo, TDAH y otras condiciones del neurodesarrollo.", "No es un servicio de salud, no hace diagnósticos y no reemplaza la valoración ni el tratamiento de profesionales. Las evaluaciones, estadísticas, simulaciones y documentos son orientadores. Ante una urgencia, llame al 123 o acuda al servicio de urgencias.", "Las consultas con Clínica Reina Elizabeth IPS son un servicio de salud aparte, que presta la IPS bajo su responsabilidad."]], ["3. Cuenta", ["Solo personas mayores de edad pueden crear una cuenta, como padre, madre o representante legal del niño, niña o adolescente. Usted responde por la veracidad de lo que registra y por cuidar su contraseña. Los cuidadores que invite deben usar su propio usuario."]], ["4. Planes, prueba gratis y pagos", ["La cuenta empieza con 15 días de prueba gratis, sin tarjeta y sin renovación de la prueba.", "Después se paga una mensualidad por familia, con hijos ilimitados: Básico $19.900, Esencial $39.900, Premium $59.900 y Premium Plus $79.900 al mes; o un solo pago por 12 meses: Básico $79.000, Esencial $159.000, Premium $239.000 y Premium Plus $319.000 (pesos colombianos, valores vigentes en la aplicación al momento de pagar; en la app de Android de Google Play rigen los valores que muestra Google Play). En el pago mensual, el primer pago cubre el resto del mes y el mes siguiente; luego se paga mes a mes.", "Los módulos adicionales se pagan una sola vez. En la página web, los pagos se hacen por la pasarela Bold (tarjeta, PSE, Nequi o llave Bre-B); en la app de Android descargada de Google Play, se hacen con Google Play y se cancelan desde Play Store.", "Si un mes no se paga, la cuenta se cierra el día 5 del mes siguiente. El pago anual cubre 12 meses y, si no se renueva, la cuenta se cierra el mismo día en que vence (se avisa por correo antes). Los datos se conservan y la cuenta se abre en cuanto se pague, sin multas ni cobro de los meses cerrados.", "Puede pasar a un plan superior en cualquier momento: durante la prueba sin costo; con meses ya pagados, se cobra la diferencia de esos meses."]], ["5. Derecho de retracto y cancelación", ["Por tratarse de una venta a distancia, usted puede retractarse dentro de los 5 días hábiles siguientes a un pago, escribiendo a soporte@skynetgenesis.com, y se le devolverá el dinero dentro de los 30 días calendario siguientes (artículo 47 de la Ley 1480 de 2011), salvo en los casos que la misma ley exceptúa. Puede dejar de pagar cuando quiera: no hay permanencia mínima."]], ["6. Uso permitido", ["Usar la aplicación solo para el cuidado de su familia. Está prohibido intentar entrar a cuentas ajenas, copiar o revender el contenido, o usar la aplicación para fines ilegales."]], ["7. Propiedad intelectual", ["El software, los textos, las evaluaciones, el simulador, las historias y el diseño son de SKYNETGENESIS S.A.S.. La información que usted registra es suya."]], ["8. Datos personales", ["Se tratan según la Política de tratamiento de datos personales de NeuroGuIA, que hace parte de estos términos."]], ["9. Disponibilidad y responsabilidad", ["Trabajamos para que la aplicación funcione siempre, pero puede haber interrupciones por mantenimiento o fallas de proveedores. Las alarmas dependen de su teléfono: verifique siempre las dosis con la fórmula médica."]], ["10. Peticiones, quejas y reclamos", ["Escriba a soporte@skynetgenesis.com o al WhatsApp 304 437 5758. También puede acudir a la Superintendencia de Industria y Comercio."]], ["11. Ley aplicable", ["Estos términos se rigen por las leyes de Colombia. Vigentes desde el 31 de octubre de 2026."]]]};
function vLegal(t){const d=LEGAL[t];return `<div class="entrada" style="max-width:760px"><button class="volver" data-legal-cerrar="1">← Volver</button><h1 style="font-size:1.6rem">${esc(d[0][0])}</h1><p class="muted">NeuroGuIA · SKYNETGENESIS S.A.S.</p>${d.slice(1).map(([ti,ps])=>`<h2 style="font-size:1.15rem;margin-top:1.1rem">${esc(ti)}</h2>${ps.length>1?`<ul>${ps.map(p=>`<li style="margin:.3rem 0">${esc(p)}</li>`).join("")}</ul>`:`<p>${esc(ps[0])}</p>`}`).join("")}<div class="acciones"><button class="btn sec" data-legal-cerrar="1">← Volver</button></div></div>`;}
document.addEventListener("click",e=>{const a=e.target.closest("[data-legal]");if(a){e.preventDefault();S.legalVer=a.dataset.legal;render();window.scrollTo(0,0);return;}const c=e.target.closest("[data-legal-cerrar]");if(c){S.legalVer=null;render();window.scrollTo(0,0);}});
/* ================= Modo servidor (neuroguia.skynetgenesis.com) ================= */
const SRV=!(window.claude&&window.claude.use);
const API=String(window.NG_API||"").replace(/\/$/,"");
let TOK=null,SES=null;try{TOK=localStorage.getItem("ng:tok");}catch(e){}
async function api(m,p,b){
  const r=await fetch(API+p,{method:m,headers:{"content-type":"application/json",...(TOK?{authorization:"Bearer "+TOK}:{})},body:b?JSON.stringify(b):undefined});
  let j={};try{j=await r.json();}catch(e){}
  if(r.status===402){S.cerradaSrv=true;}
  if(r.status===401&&TOK&&!/\/api\/(entrar|cambiar-clave)/.test(p)){TOK=null;try{localStorage.removeItem("ng:tok");}catch(e){}S.sesion=false;setTimeout(render,0);}
  if(!r.ok)throw Object.assign(new Error(j.error||"No se pudo completar. Revise su conexión."),{status:r.status});
  return j;
}
const snapS=(id,d)=>({id,exists:d!=null,data:()=>d});
const poll=(f,cb,err)=>{let v=true,ult="";const g=async()=>{if(!v)return;try{const r=await f();const s=JSON.stringify(r.docs?r.docs.map(d=>[d.id,d.data()]):[r.exists,r.data()]);if(s!==ult){ult=s;cb(r);}}catch(e){err&&err(e);}};g();const t=setInterval(g,30000);return()=>{v=false;clearInterval(t);};};
function renderSuave(){const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.closest("#main"))return;if(document.querySelector("dialog[open]"))return;render();}
const shimDB={doc:p=>{const o={get:async()=>{const j=await api("GET","/api/doc?clave="+encodeURIComponent(p));return snapS(p.split("/").pop(),j.existe?j.datos:null);},set:async d=>{await api("PUT","/api/doc",{clave:p,datos:d});},onSnapshot:(cb,err)=>poll(o.get,cb,err)};return o;},
  collection:p=>{const o={limit:()=>o,get:async()=>{const a=await api("GET","/api/coleccion?ruta="+encodeURIComponent(p));return {docs:a.map(x=>snapS(x.id,x.datos))};},onSnapshot:(cb,err)=>poll(o.get,cb,err)};return o;}};
const shimUser={id:async()=>SES.usuario.familia||SES.usuario.id,canEdit:async()=>SES.usuario.rol==="ips",isOwner:async()=>false};
function mezclarFamilia(){const f=SES?.familia;if(!f)return;S.fam=f;S.cuenta=S.cuenta||{};Object.assign(S.cuenta,{plan:f.plan,modulos:f.modulos||{},pruebaHasta:f.pruebaHasta,pagadoHasta:f.pagadoHasta,interna:f.interna,ciclo:f.ciclo||"mensual"});}
let PLAY_REV=false;
async function refrescarSesion(){try{SES=await api("GET","/api/sesion");mezclarFamilia();S.cerradaSrv=false;}catch(e){}render();cargarContenido();if(!PLAY_REV&&SES){PLAY_REV=true;revisarComprasPlay();}}
const MANU={general:"Manual general",padres:"Manual para padres",cuidador:"Manual para cuidadores","profesional-ips":"Manual para profesionales de la IPS"};
function manualesMios(){const r=SES?.usuario?.rol;return Object.keys(MANU).filter(t=>({general:1,padres:r==="titular"||r==="super",cuidador:r!=="ips",["profesional-ips"]:r==="ips"||r==="super"})[t]&&(r!=="titular"||t!=="profesional-ips"));}
function panelManuales(){if(!SRV||S.demo||!SES)return "";return `<div class="panel c1 noprint"><h2><span class="ic">📘</span>Manuales de uso</h2><div class="acciones">${manualesMios().map(t=>`<button class="btn sec" data-manual="${t}">${MANU[t]} (PDF)</button>`).join("")}</div></div>`;}
async function descargarManual(t){try{const r=await fetch(API+"/api/manual/"+t,{headers:{authorization:"Bearer "+TOK}});if(!r.ok)throw new Error();await save_(`NeuroGuIA-${MANU[t].normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-")}.pdf`,await r.blob());}catch(e){toast("No se pudo descargar el manual",1);}}
document.addEventListener("click",e=>{const b=e.target.closest("[data-manual]");if(b)descargarManual(b.dataset.manual);});
document.addEventListener("click",async e=>{const b=e.target.closest("#misDatos,#elimCuenta");if(!b)return;
  if(b.id==="misDatos"){try{const r=await fetch(API+"/api/mis-datos",{headers:{authorization:"Bearer "+TOK}});if(!r.ok)throw new Error();await save_(`NeuroGuIA-mis-datos-${hoy()}.json`,await r.blob());}catch(er){toast("No se pudieron descargar sus datos",1);}return;}
  const dl=document.getElementById("dlgElim");document.getElementById("elClave").value="";document.getElementById("elConf").value="";dl.showModal();});
document.getElementById("dlgElim").addEventListener("close",async e=>{if(e.target.returnValue!=="ok")return;const cl=document.getElementById("elClave").value,cf=document.getElementById("elConf").value.trim();
  if(!cl){toast("Escriba su contraseña para eliminar la cuenta",1);return;}if(cf!=="ELIMINAR"){toast("No se eliminó la cuenta: escriba ELIMINAR en mayúsculas",1);return;}
  try{await api("POST","/api/eliminar-cuenta",{clave:cl,confirmar:cf});TOK=null;try{localStorage.removeItem("ng:tok");}catch(er){}S.sesion=false;S.ent="inicio";render();toast("Su cuenta y todos sus datos fueron eliminados.");setTimeout(()=>location.replace(location.pathname),2500);}catch(er){toast(er.message,1);}});
async function cargarContenido(){if(!SRV||S.demo||!SES?.familia)return;for(const [m,arr] of [["sim",CASOS],["hist",HIST]]){if(!tieneMod(m)||S["cont_"+m])continue;try{const d=await api("GET","/api/contenido/"+m);if(Array.isArray(d)&&d.length){arr.splice(0,arr.length,...d);S["cont_"+m]=true;}}catch(e){}}if(["Simulador","Historias sociales"].includes(S.view))render();}
async function cargarCuidadores(){if(!SRV||!SES?.familia)return;try{S.cuidSrv=await api("GET","/api/cuidadores");}catch(e){S.cuidSrv=[];}if(S.view==="Mi cuenta")render();}
async function pagarSrv(p){
  try{const body=p.tipo==="plan"||p.tipo==="anual"?{tipo:p.tipo,plan:p.plan}:p.tipo==="mods"?{tipo:"mods",mods:S.pedido||[]}:{tipo:p.tipo};
    const j=await api("POST","/api/bold/firma",body);
    if(j.gratis){await refrescarSesion();toast("Listo: su plan cambió sin costo durante la prueba gratis");return;}
    toast("Abriendo la pasarela de pago…");abrirBold(j);
  }catch(e){toast(e.message,1);}
}
function abrirBold(j){
  document.getElementById("boldBox")?.remove();const box=document.createElement("div");box.id="boldBox";box.style.cssText="position:fixed;left:-9999px;top:0";document.body.appendChild(box);
  const s=document.createElement("script");s.src="https://checkout.bold.co/library/boldPaymentButton.js";
  const at={"data-bold-button":"dark-L","data-order-id":j.orderId,"data-currency":"COP","data-amount":String(j.amount),"data-api-key":j.apiKey,"data-integrity-signature":j.signature||j.integritySignature||j.hash,"data-redirection-url":j.redirectionUrl||location.origin+"/","data-description":j.description||"NeuroGuIA"};
  Object.entries(at).forEach(([k,v])=>v&&s.setAttribute(k,v));box.appendChild(s);
  let n=0;const t=setInterval(()=>{const b=box.querySelector("button")||box.querySelector("bold-payment-button")?.shadowRoot?.querySelector("button");if(b||++n>48){clearInterval(t);if(b)b.click();else toast("No se pudo abrir la pasarela de pago. Intente de nuevo.",1);}},250);
}
/* ================= Estado y almacenamiento ================= */
const SECC=[["Día a día",[["Inicio","🏠"],["Diario","📔"],["Plan de crisis","🆘"],["Medicamentos","💊"],["Recordatorios","⏰"]]],
 ["Seguimiento",[["Metas","🏁"],["Evaluación","🌼"],["Estadísticas","📊"],["Estudios y resultados","🔬"],["Documentos","📄"]]],
 ["Aprender y practicar",[["Ruta de 12 semanas","🧭"],["Aprender","📚"],["Simulador","🎯"],["Historias sociales","📖"],["Comunicador","🗣️"]]],
 ["Apoyo",[["Solicite ayuda médica","🩺"],["Mi bienestar","💚"],["Derechos y trámites","⚖️"]]],
 ["Cuenta",[["Planes y módulos","🛒"],["Mi cuenta","👤"]]]];
const ICO={"Panel IPS":"🏥","Mi día":"🌈"};SECC.forEach(s=>s[1].forEach(([n,i])=>ICO[n]=i));
const MENU=SECC.flatMap(s=>s[1].map(x=>x[0]));
const MENU_CUID=["Inicio","Plan de crisis","Diario","Medicamentos","Comunicador","Aprender"];
const RUTINA0=[["🛏️","Levantarme"],["🚿","Bañarme"],["👕","Vestirme"],["🥣","Desayunar"],["🪥","Cepillarme"],["🎒","Ir al colegio"],["🍽️","Almorzar"],["📚","Tareas"],["🌙","Dormir"]];
const PICTOS=[["Mañana",[["⏰","Despertar"],["🛏️","Tender la cama"],["🚿","Bañarse"],["🪥","Cepillarse"],["👕","Vestirse"],["🧦","Medias"],["👟","Zapatos"],["💇","Peinarse"]]],
 ["Comidas",[["🥣","Desayuno"],["🍎","Fruta"],["🥪","Merienda"],["🍽️","Almuerzo"],["🍲","Comida"],["🥛","Leche"],["💧","Agua"],["💊","Medicamento"]]],
 ["Colegio",[["🎒","Maleta"],["🚌","Ruta escolar"],["🏫","Colegio"],["📚","Tareas"],["✏️","Escribir"],["📖","Leer"],["🧮","Números"],["🎨","Arte"]]],
 ["Terapias y salud",[["🧩","Terapia"],["🗣️","Terapia de lenguaje"],["🤸","Terapia física"],["🧠","Psicología"],["🏥","Médico"],["🦷","Odontólogo"],["🩹","Curación"],["🧘","Calma"]]],
 ["Juego",[["⚽","Pelota"],["🧸","Juguetes"],["🎮","Videojuego"],["🧱","Construir"],["🎵","Música"],["🛝","Parque"],["🐶","Mascota"],["📺","Televisión"]]],
 ["Salidas",[["🚗","Carro"],["🛒","Supermercado"],["🏊","Piscina"],["👵","Abuelos"],["🎂","Cumpleaños"],["⛪","Iglesia"],["✈️","Viaje"],["💈","Peluquería"]]],
 ["Noche",[["🛁","Bañera"],["👚","Pijama"],["📕","Cuento"],["🤗","Abrazo"],["🚽","Ir al baño"],["🌙","Dormir"],["⭐","Estrella"],["❤️","Te quiero"]]]];
const BIEN=[["Cansancio y descanso",[["Me siento agotado o agotada.",-1],["Duermo lo suficiente para recuperarme.",1],["Tengo energía para el día.",1]]],
 ["Apoyo y compañía",[["Cuento con alguien que me ayuda con el cuidado.",1],["Siento que tengo que hacerlo todo solo o sola.",-1],["Me siento comprendido o comprendida por mi familia.",1]]],
 ["Emociones",[["Me siento tranquilo o tranquila la mayor parte del tiempo.",1],["Me preocupo todo el tiempo por el futuro de mi hijo.",-1],["Me siento desbordado o sin esperanza.",-1,"crit"]]],
 ["Logros y tiempo para mí",[["Celebro los avances de mi hijo, aunque sean pequeños.",1],["Me siento capaz de ayudar a mi hijo.",1],["Tengo momentos de alegría con mi hijo.",1],["Tengo un tiempo para mí cada semana.",1]]]];
const BIEN_ITEMS=BIEN.flatMap(b=>b[1]);
const WA="573128886611";
const TIPOS_RES=["Laboratorio general","Estudio genético","Imagen diagnóstica","Otro estudio","Consulta","Interconsulta"];
const ESPEC=["Especialista en neurodivergencia","Medicina general","Pediatría","Neuropediatría","Psiquiatría infantil","Psicología","Neuropsicología","Terapia ocupacional","Fonoaudiología"];
const PLANES=[{n:"Básico",v:19900,d:"Diario con registro rápido, plan de crisis, medicamentos con horarios y alarma, recordatorios, estudios, cuidadores, rutina visual y lecciones."},
 {n:"Esencial",v:39900,d:"Todo lo del Básico, más evaluación mensual con progreso, estadísticas, informe mensual y documentos PDF para el colegio y para el médico."},
 {n:"Premium",v:59900,d:"Todo lo del Esencial, más el Simulador de situaciones, las Historias sociales y las Orientaciones para toda la red incluidos, con atención prioritaria y descuento en consultas."},
 {n:"Premium Plus",v:79900,d:"Todo lo del Premium, más todos los módulos incluidos (también Comunicación y Red de cuidadores), con atención prioritaria y precio preferencial en consultas presenciales en Clínica Reina Elizabeth, Santa Marta."}];
PLANES.forEach(p=>p.precio="$"+p.v.toLocaleString("es-CO"));
/* Pago anual (decisión del dueño, 21 nov 2026): un pago por 12 meses; se cierra el mismo día en que vence */
const ANUAL_V={"Básico":79000,"Esencial":159000,"Premium":239000,"Premium Plus":319000};PLANES.forEach(p=>{p.a=ANUAL_V[p.n];});
const MODS=[{id:"sim",n:"Simulador de situaciones",ico:"🎯",v:29900,vista:"Simulador",d:"Ocho situaciones reales (crisis, cambios de planes, comida, sueño, hermanos, colegio nuevo, fiestas y tareas) para practicar cómo responder, con la explicación de lo que recomiendan los especialistas.",incl:["Premium","Premium Plus"]},
 {id:"hist",n:"Historias sociales",ico:"📖",v:19900,vista:"Historias sociales",d:"Cuentos cortos con dibujos y el nombre de su hijo que lo preparan para situaciones nuevas: médico, odontólogo, peluquería, cumpleaños, colegio nuevo y ruido. Se leen en voz alta y se descargan en PDF.",incl:["Premium","Premium Plus"]},
 {id:"com",n:"Comunicador con pictogramas",ico:"🗣️",v:24900,vista:"Comunicador",d:"Tablero de dibujos que habla en voz alta, para niños que todavía no se comunican con palabras: necesidades, emociones, comidas, juegos y personas.",incl:["Premium Plus"]},
 {id:"orient",n:"Orientaciones para toda la red",ico:"🤝",v:14900,vista:"Documentos",req:"Esencial",d:"Además del documento para el colegio: orientaciones en PDF para la familia en casa, para abuelos y cuidadores, y para terapeutas y otros profesionales.",incl:["Premium","Premium Plus"]},
 {id:"cuid",n:"Más cuidadores",ico:"👵",v:9900,vista:"Mi cuenta",d:"Amplía de 3 a 8 los cuidadores de la familia (abuelos, niñera, el otro padre, terapeuta en casa).",incl:["Premium Plus"]}];
const RANGO={"Básico":0,"Esencial":1,"Premium":2,"Premium Plus":3};

/* ================= Google Play (app Android de Play Store) =================
   En Colombia lo digital que se compra dentro de una app de Play Store se paga con Google Play, no con Bold.
   Precios de Play = web + 15 % (decisión del 13 nov 2026). La web sigue con Bold. */
const PLAY_PRECIOS={"Básico":22900,"Esencial":45900,"Premium":68900,"Premium Plus":91900,sim:34400,hist:22900,com:28600,orient:17100,cuid:11400};
const PLAY_SKU={"Básico":"plan_basico","Esencial":"plan_esencial","Premium":"plan_premium","Premium Plus":"plan_plus"};
const PLAY_ANUAL={"Básico":90900,"Esencial":182900,"Premium":274900,"Premium Plus":366900};const PLAY_SKU_ANUAL={"Básico":"plan_basico_anual","Esencial":"plan_esencial_anual","Premium":"plan_premium_anual","Premium Plus":"plan_plus_anual"};
const PLAY=(()=>{try{if(String(document.referrer).startsWith("android-app://com.skynetgenesis.neuroguia"))sessionStorage.setItem("ng:play","1");return sessionStorage.getItem("ng:play")==="1"&&"getDigitalGoodsService" in window;}catch(e){return false;}})();
if(PLAY){PLANES.forEach(p=>{p.v=PLAY_PRECIOS[p.n];p.a=PLAY_ANUAL[p.n];p.precio="$"+p.v.toLocaleString("es-CO");});MODS.forEach(m=>{m.v=PLAY_PRECIOS[m.id];});}
const playVig=()=>!!SES?.familia?.play?.vigente;
let PLAY_OCUP=false;
async function comprarPlay(sku){
  if(PLAY_OCUP)return false;PLAY_OCUP=true;
  try{
    const svc=await window.getDigitalGoodsService("https://play.google.com/billing");
    const det=await svc.getDetails([sku]);if(!det||!det.length){toast("Este producto todavía no está disponible en Google Play. Intente más tarde.",1);return false;}
    const data={sku},pv=SES?.familia?.play;
    if(sku.startsWith("plan_")&&pv?.vigente&&pv.sku!==sku){const comp=await svc.listPurchases();const v=comp.find(c=>c.itemId===pv.sku);if(v){data.oldSku=pv.sku;data.purchaseToken=v.purchaseToken;data.prorationMode="immediateAndChargeProratedPrice";}}
    const pr=new PaymentRequest([{supportedMethods:"https://play.google.com/billing",data}],{total:{label:"Total",amount:{currency:"COP",value:"0"}}});
    const resp=await pr.show(),token=resp.details&&resp.details.purchaseToken;
    if(!token){await resp.complete("fail");toast("Google Play no confirmó la compra.",1);return false;}
    toast("Confirmando su compra con Google Play…");
    let r;try{r=await api("POST","/api/play/compra",{sku,token});}catch(e){r={ok:false,error:e.message};}
    await resp.complete(r.ok?"success":"fail").catch(()=>{});
    if(r.ok){toast(r.modulo?"Módulo activado: ya puede usarlo":`Listo: plan ${r.plan} activo hasta el ${fmtL(r.hasta)}`);await refrescarSesion();return true;}
    toast(r.error||"No se pudo confirmar la compra.",1);return false;
  }catch(e){if(e&&e.name!=="AbortError")toast("No se pudo abrir el pago de Google Play. Intente de nuevo.",1);return false;}
  finally{PLAY_OCUP=false;}
}
async function revisarComprasPlay(){ // compras hechas pero no confirmadas (se cerró la app, sin conexión): el servidor no las duplica
  if(!PLAY||!SES?.familia||SES?.usuario?.rol!=="titular")return;
  try{const svc=await window.getDigitalGoodsService("https://play.google.com/billing");const comp=await svc.listPurchases();let cambio=false;
    for(const c of comp){const conocida=c.itemId.startsWith("plan_")?SES.familia.play?.sku===c.itemId&&SES.familia.play?.vigente:!!SES.familia.modulos?.[c.itemId.replace("mod_","")];
      if(!conocida){const r=await api("POST","/api/play/compra",{sku:c.itemId,token:c.purchaseToken}).catch(()=>null);if(r&&r.ok)cambio=true;}}
    if(cambio)await refrescarSesion();}catch(e){}
}
function textoPlay(){if(!SRV||S.demo)return "";const pv=SES?.familia?.play;
  if(pv?.vigente)return `<div class="adj" style="border-color:#1866B0;background:#E8F1FA"><strong>▶ Suscripción de Google Play:</strong> plan ${esc(pv.plan)}, ${pv.estado==="cancelada"?`cancelada; sigue activa hasta el ${fmtL(pv.expira)}`:`se renueva sola el ${fmtL(pv.expira)}`}. Para cambiarla o cancelarla: Play Store → Pagos y suscripciones → Suscripciones.</div>`;
  return PLAY?`<p class="muted" style="font-size:.88rem">En esta app de Android los pagos se hacen con Google Play.</p>`:"";}
function tieneMod(id){const m=MODS.find(x=>x.id===id);const pl=S.cuenta?.plan||"Básico";return !!(m&&(m.incl.includes(pl)||S.cuenta?.modulos?.[id]));}
const money=v=>"$"+Number(v||0).toLocaleString("es-CO");
const OCULTO={"Básico":["Evaluación","Documentos","Estadísticas"],"Esencial":[],"Premium":[],"Premium Plus":[]};
const ESTADOS=["Enviada","Confirmada","Atendida","Cancelada"];
const LKEY="neuroguia:app:local", UIKEY="neuroguia:app:ui";
let S={kids:[],cur:null,view:"Inicio",cuenta:null,misSol:[],estados:{},evol:{},ipsAll:[],estadosAll:{},subs:{},evolAdmin:null,panelTab:"Solicitudes",panelPac:null,localIps:[],admin:false,mode:"cargando",resFiltro:"Todos"};
let DB=null,UID=null,BASE=null;
const clone=o=>JSON.parse(JSON.stringify(o));
const isTit=()=>!S.perfil||S.perfil.tipo==="titular";
const esIps=()=>S.perfil?.tipo==="ips";
function perfilNombre(){if(isTit())return S.cuenta?.acudiente||"Titular";if(S.perfil.tipo==="nino")return kid()?.nombre||"Niño";if(esIps())return "Profesional IPS";return (S.cuenta?.cuidadores||[]).find(c=>c.id===S.perfil.id)?.nombre||"Cuidador";}
function menu(){
  if(S.perfil?.tipo==="nino")return tieneMod("com")?["Mi día","Comunicador"]:["Mi día"];
  if(esIps())return ["Panel IPS"];
  if(S.perfil?.tipo==="cuidador")return MENU_CUID.filter(x=>x!=="Comunicador"||tieneMod("com"));
  const pl=S.cuenta?.plan||"Básico";const m=MENU.filter(x=>!(OCULTO[pl]||[]).includes(x));if(S.admin&&!S.demo)m.push("Panel IPS");return m;}
function migrate(k){k.evals=k.evals||(k.eval?[k.eval]:[]);k.evals.sort((a,b)=>a.fecha.localeCompare(b.fecha));k.eval=k.evals[k.evals.length-1]||null;k.resultados=k.resultados||[];k.meds=k.meds||[];k.recs=k.recs||[];k.tomas=k.tomas||{};k.leidas=k.leidas||[];k.docSel=k.docSel||{};
  k.rutina=k.rutina||RUTINA0.map(r=>({icon:r[0],txt:r[1]}));k.rutinaHoy=k.rutinaHoy||{fecha:"",done:[]};k.estrellas=k.estrellas||0;
  k.crisisPlan=k.crisisPlan||{senales:"",calma:"",evitar:"",pasos:"",contactos:[{n:"",t:""},{n:"",t:""}],medico:""};k.preguntas=k.preguntas||"";k.inicio=k.inicio||(k.creado||new Date().toISOString()).slice(0,10);
  k.meds.forEach(m=>{if(!m.unidad){m.unidad="";}});(k.diario||[]).forEach((d,i)=>{if(!d.id)d.id="d"+i+"_"+d.fecha;});}
async function init(){
  render();
  let db=null,user=null,uid=null;
  try{if(window.claude?.use)[db,user]=await Promise.all([window.claude.use("db"),window.claude.use("user")]);}catch(e){}
  if(SRV){
    if(location.hash.startsWith("#docente=")){S.docenteTok=location.hash.slice(9);S.mode="nube";render();cargarDocentePublico();return;}
    if(location.hash==="#privacidad")S.legalVer="politica";if(location.hash==="#terminos")S.legalVer="terminos";
    {const q=new URLSearchParams(location.search.slice(1)+"&"+location.hash.replace(/^#(registro)?&?/,""));const pm={basico:"Básico",esencial:"Esencial",premium:"Premium",plus:"Premium Plus"}[(q.get("plan")||"").toLowerCase()];const md=(q.get("mods")||"").split(",").filter(id=>MODS.some(m=>m.id===id));if(location.hash==="#demo"){S.irDemo=true;history.replaceState(null,"",location.pathname);}if(pm||md.length||location.hash.startsWith("#registro")){S.prePlan=pm||null;S.preMods=md;if(!TOK)S.ent="crear";history.replaceState(null,"",location.pathname);}}
    if(location.hash.startsWith("#clave=")){S.claveTok=location.hash.slice(7);history.replaceState(null,"",location.pathname);S.ent="nuevaClave";}
    if(TOK){try{SES=await api("GET","/api/sesion");db=shimDB;user=shimUser;}catch(e){SES=null;}}
    try{if("serviceWorker" in navigator)navigator.serviceWorker.register("sw.js");}catch(e){}
    if(!SES){S.mode="nube";S.sesion=false;render();if(S.irDemo){S.irDemo=false;entrarDemo();}return;}
    if(SES.usuario.rol==="super"){S.mode="nube";S.sesion=true;S.superMode=true;render();cargarSuper();return;}
  }
  try{uid=user?await user.id():null;}catch(e){}
  try{const ui=JSON.parse(localStorage.getItem(UIKEY)||"{}");if(ui.view)S.view=ui.view;if(ui.cur)S.cur=ui.cur;if(ui.perfil)S.perfil=ui.perfil;S.pedido=Array.isArray(ui.pedido)?ui.pedido:[];}catch(e){}
  if(db&&uid){
    DB=db;UID=uid;BASE=`data/users/${uid}`;S.mode="nube";
    if(!SRV||SES.usuario.familia)try{
      const snap=await db.collection(BASE).limit(1000).get(),dias={};
      snap.docs.forEach(d=>{const x=d.data();if(!x)return;
        if(d.id==="cuenta")S.cuenta=clone(x);
        else if(d.id.startsWith("hijo_"))S.kids.push({...clone(x),diario:[]});
        else if(d.id.startsWith("dia_"))(dias[x.kidId]=dias[x.kidId]||[]).push(...clone(x.entries||[]));});
      S.kids.forEach(k=>k.diario=dias[k.id]||[]);
      S.kids.sort((a,b)=>(a.creado||"").localeCompare(b.creado||""));
      const mine=await db.doc(`ips/${uid}`).get();if(mine.exists)S.misSol=clone(mine.data().solicitudes||[]);
    }catch(e){toast("No se pudieron cargar sus datos. Recargue la página.");}
    try{S.admin=!!(user&&((await user.canEdit())||(await user.isOwner())));}catch(e){}
    const rr=()=>{if(["Solicite ayuda médica","Inicio"].includes(S.view))renderSuave();};
    try{db.doc(`ipsres/${uid}/gestion/estados`).onSnapshot(s=>{S.estados=s.exists?clone(s.data()):{};rr();},()=>{});}catch(e){}
    try{db.collection(`ipsres/${uid}/evol`).onSnapshot(q=>{S.evol={};q.docs.forEach(d=>S.evol[d.id]=clone(d.data().entries||[]));rr();},()=>{});}catch(e){}
    if(S.admin){try{db.collection("ips").limit(1000).onSnapshot(q=>{S.ipsAll=q.docs.map(d=>({id:d.id,...clone(d.data())}));
      S.ipsAll.forEach(f=>{if(S.subs[f.id])return;S.subs[f.id]=true;
        try{db.doc(`ipsres/${f.id}/gestion/estados`).onSnapshot(s=>{S.estadosAll[f.id]=s.exists?clone(s.data()):{};if(S.view==="Panel IPS")renderSuave();},()=>{});}catch(e){}});
      if(S.view==="Panel IPS")renderSuave();},()=>{});}catch(e){}}
  }else{
    S.mode="local";
    try{const r=JSON.parse(localStorage.getItem(LKEY)||"null");if(r){S.kids=r.kids||[];S.cuenta=r.cuenta||null;S.localIps=r.localIps||[];}}catch(e){}
  }
  S.kids.forEach(migrate);
  if(!S.kids.find(k=>k.id===S.cur))S.cur=S.kids[0]?.id||null;
  if(!SRV&&S.cuenta&&!S.cuenta.pruebaHasta&&!S.cuenta.pagadoHasta){S.cuenta.pruebaHasta=addDias(hoy(),14);saveCuenta();}
  S.sesion=SRV?true:leerSesion();if(S.perfil?.tipo==="ips")S.perfil={tipo:"titular"};
  if(SRV){mezclarFamilia();const r=SES.usuario.rol;
    if(r==="ips"){S.perfil={tipo:"ips"};S.admin=true;S.cuenta=S.cuenta||{acudiente:SES.usuario.nombre||"Profesional IPS",cuidadores:[],consent:{fecha:hoy(),version:"1.0"}};}
    else if(r==="cuidador"){S.cuenta.cuidadores=S.cuenta.cuidadores||[];if(!S.cuenta.cuidadores.some(c=>c.id===SES.usuario.id))S.cuenta.cuidadores.push({id:SES.usuario.id,nombre:SES.usuario.nombre||"Cuidador",parentesco:SES.usuario.parentesco||"Cuidador"});if(S.perfil?.tipo!=="nino")S.perfil={tipo:"cuidador",id:SES.usuario.id};}
    else if(S.perfil?.tipo==="cuidador")S.perfil={tipo:"titular"};
    cargarCuidadores();cargarContenido();
    const ref=new URLSearchParams(location.search).get("bold-order-id");
    if(ref){history.replaceState(null,"",location.pathname);api("POST","/api/bold/volver",{ref}).then(async j=>{await refrescarSesion();toast(j.estado==="aplicado"?"¡Pago recibido! Su cuenta ya está al día.":j.estado==="revisar"?"Recibimos su pago y lo estamos revisando. Le avisaremos.":"Su pago está en proceso. En unos minutos se verá aplicado.",j.estado==="revisar");}).catch(()=>toast("Recibimos su regreso de Bold. Si ya pagó, NO pague otra vez: el pago se aplica en unos minutos.",1));}
  }
  render();
}
let tmr=null;const dirty=new Set();let dirtyCta=false;
function saveUI(){if(S.demo)return;try{localStorage.setItem(UIKEY,JSON.stringify({view:S.view,cur:S.cur,perfil:S.perfil,pedido:S.pedido||[]}));}catch(e){}}
function save(){saveUI();const k=kid();if(k)dirty.add(k.id);soon();}
function saveCuenta(){dirtyCta=true;soon();}
function soon(){clearTimeout(tmr);tmr=setTimeout(flush,500);}
function saveErr(e){if(e?.status===402)return;toast(e?.code==="quota_exceeded"?"Se alcanzó el límite de almacenamiento de la versión de prueba.":"Sin conexión: el cambio quedó pendiente y se guardará solo al volver la conexión.",1);}
async function flush(){
  if(S.demo){dirty.clear();dirtyCta=false;return;}
  if(S.mode==="local"){try{localStorage.setItem(LKEY,JSON.stringify({kids:S.kids,cuenta:S.cuenta,localIps:S.localIps}));}catch(e){}dirty.clear();dirtyCta=false;return;}
  if(!DB)return;
  const ids=[...dirty];dirty.clear();
  for(const id of ids){const k=S.kids.find(x=>x.id===id);if(!k)continue;const b=clone(k);delete b.diario;
    const lim=new Date(Date.now()-120*864e5).toISOString().slice(0,10);for(const t in b.tomas)if(t.slice(0,10)<lim)delete b.tomas[t];
    try{await DB.doc(`${BASE}/hijo_${id}`).set(b);}catch(e){saveErr(e);dirty.add(id);setTimeout(soon,15000);}}
  const cta=dirtyCta;
  if(dirtyCta){dirtyCta=false;try{await DB.doc(`${BASE}/cuenta`).set(clone(S.cuenta));}catch(e){saveErr(e);dirtyCta=true;setTimeout(soon,15000);}}
  if(cta||ids.some(id=>S.kids.find(x=>x.id===id)?.compartir)||S.needSync){S.needSync=false;await syncIps();}
}
function snapshotKid(k){return {id:k.id,nombre:k.nombre,edad:k.edad||"",nivel:k.nivel,grado:k.grado||"",colegio:k.colegio||"",
  evals:clone(k.evals||[]),resultados:clone(k.resultados||[]),meds:clone(k.meds||[]),efectos:clone(k.efectos||[]),
  diario:clone(k.diario.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)).slice(0,60)),actualizado:new Date().toISOString(),
  stats:statsOf(k,30),prev:statsOf(k,30,30),preguntas:k.preguntas||"",crisisPlan:clone(k.crisisPlan||{})};}
async function verLecturas(){
  const box=document.getElementById("lectBox");if(!box)return;box.innerHTML=`<p class="muted">Cargando…</p>`;
  try{const L=await api("GET","/api/lecturas");if(!Array.isArray(L))throw new Error("respuesta");
    const quien=x=>x.rol==="ips"?esc(x.nombre||"Profesional")+" · Clínica Reina Elizabeth IPS":"Administración de NeuroGuIA";
    const cuando=f=>{try{return new Date(f).toLocaleString("es-CO",{timeZone:"America/Bogota",dateStyle:"medium",timeStyle:"short"});}catch(e){return f;}};
    box.innerHTML=L.length?`<p class="muted" style="font-size:.9rem">Cada consulta queda registrada (una marca por persona cada hora).</p><div class="tablewrap"><table><tr><th>Fecha</th><th>Quién</th><th>Qué consultó</th></tr>${L.map(x=>`<tr><td>${esc(cuando(x.fecha))}</td><td>${quien(x)}</td><td>${esc(x.que||"")}</td></tr>`).join("")}</table></div>`:`<p class="muted">Nadie ha consultado todavía la historia de su familia.</p>`;
  }catch(e){box.innerHTML=`<p class="muted">No se pudo cargar ahora. Intente de nuevo.</p><button class="btn sec small" id="verLect">Reintentar</button>`;}
}
async function syncIps(){
  if(S.demo)return true;
  if(S.mode!=="nube")return true;
  const pac={};S.kids.filter(k=>k.compartir).forEach(k=>pac[k.id]=snapshotKid(k));
  try{await DB.doc(`ips/${UID}`).set({acudiente:S.cuenta?.acudiente||"",telefono:S.cuenta?.telefono||"",plan:S.cuenta?.plan||"",solicitudes:clone(S.misSol),pacientes:pac,actualizado:new Date().toISOString()});return true;}
  catch(e){saveErr(e);return false;}
}
async function saveDia(k,fecha){
  if(S.demo)return;
  if(S.mode!=="nube"){save();return;}
  const mes=fecha.slice(0,7),entries=k.diario.filter(d=>d.fecha.slice(0,7)===mes);
  try{await DB.doc(`${BASE}/dia_${k.id}_${mes}`).set({kidId:k.id,mes,entries:clone(entries)});}catch(e){saveErr(e);setTimeout(()=>saveDia(k,fecha),15000);}
}
window.addEventListener("pagehide",()=>{clearTimeout(tmr);flush();});
async function cargarEjemplo(){
  const k=demoKid();migrate(k);
  k.crisisPlan={senales:"Se tapa los oídos, repite la misma frase, se esconde debajo de la mesa.",calma:"Su manta azul, música suave, presión fuerte en los hombros, contar hasta 10 con él.",evitar:"Gritar, tocarlo sin avisar, muchas personas alrededor, luces fuertes.",pasos:"1. Bajar la voz y apagar ruidos.\n2. Llevarlo a su rincón tranquilo con la manta azul.\n3. Esperar a su lado sin hablar mucho.\n4. Cuando se calme, ofrecer agua.",contactos:[{n:"Mamá",t:"300 000 0000"},{n:"Papá",t:"301 000 0000"}],medico:"Condición del espectro autista. Sin alergias conocidas."};
  k.preguntas="¿Podemos ajustar la hora de la melatonina? ¿Cuándo repetimos la ferritina?";k.estrellas=7;
  S.kids.push(k);S.cur=k.id;S.view="Inicio";save();
  for(const mes of [...new Set(k.diario.map(d=>d.fecha.slice(0,7)))])await saveDia(k,mes+"-01");
  render();toast("Hijo de ejemplo cargado");
}
function seguimientoDisponible(){return false&&S.cuenta?.plan==="Premium Plus"&&!S.misSol.some(s=>s.incluida&&s.fecha.slice(0,7)===hoy().slice(0,7)&&(S.estados[s.id]?.estado||"Enviada")!=="Cancelada");}
async function enviarSolicitud(){
  const k=kid(),incl=document.getElementById("iTipo").value==="incluida";
  const s={id:"s"+Date.now(),kidId:k.id,fecha:hoy(),momento:new Date().toISOString(),hijo:k.nombre,edad:String(k.edad||""),esp:document.getElementById("iEsp").value,mod:incl?"Presencial en Santa Marta":document.getElementById("iMod").value,mot:document.getElementById("iMot").value,incluida:incl};
  if(S.mode!=="nube"){S.localIps.push(s);saveCuenta();render();toast("Solicitud guardada en este dispositivo");return;}
  if(SRV&&S.slotElegido){try{await api("POST","/api/agenda/reservar",{slotId:S.slotElegido.id,kidId:k.id,nombre:k.nombre});s.cita={fecha:S.slotElegido.fecha,hora:S.slotElegido.hora,profesional:S.slotElegido.profesional||""};}catch(er){toast(er.message,1);return;}S.slotElegido=null;cargarCitasLibres();}
  k.compartir=true;dirty.add(k.id);
  S.misSol.push(s);
  const ok=await syncIps();
  if(!ok){S.misSol=S.misSol.filter(x=>x.id!==s.id);render();toast("No se pudo enviar la solicitud. Intente de nuevo.");return;}
  flush();S.ultimaSol=s.id;S.view="Solicite ayuda médica";saveUI();render();toast("Solicitud recibida en el Panel IPS");
}
async function cambiarEstado(fid,sid,campo,valor){
  if(S.demo){S.estados[sid]={...(S.estados[sid]||{}),[campo]:valor};S.estadosAll.demo=S.estados;toast("Actualizado (demostración)");return;}
  try{const ref=DB.doc(`ipsres/${fid}/gestion/estados`),c=await ref.get(),b=c.exists?clone(c.data()):{};
    b[sid]={...(b[sid]||{}),[campo]:valor,act:new Date().toISOString()};await ref.set(b);toast("Actualizado");}catch(e){toast("No se pudo actualizar.");}
}
async function abrirPaciente(fid,kidId){
  if(S.demo){S.panelPac={fid,kidId};S.evolAdmin=(S.evol[kidId]||[]).slice();render();window.scrollTo(0,0);return;}
  S.panelPac={fid,kidId};S.evolAdmin=null;render();window.scrollTo(0,0);
  try{const c=await DB.doc(`ipsres/${fid}/evol/${kidId}`).get();S.evolAdmin=c.exists?clone(c.data().entries||[]):[];}catch(e){S.evolAdmin=false;toast("No se pudieron cargar las evoluciones. Vuelva a abrir al paciente antes de escribir.",1);}
  render();
}
async function guardarEvol(ev){
  if(S.demo){const {kidId}=S.panelPac;S.evol[kidId]=[...(S.evol[kidId]||[]),ev];S.evolAdmin=S.evol[kidId].slice();render();toast("Evolución guardada (demostración)");return;}
  if(S.evolAdmin===false||S.evolAdmin===null){toast("Primero deben cargar las evoluciones del paciente. Vuelva a abrirlo.",1);return;}
  const {fid,kidId}=S.panelPac;const lista=[...(S.evolAdmin||[]),ev];
  try{await DB.doc(`ipsres/${fid}/evol/${kidId}`).set({kidId,entries:lista});S.evolAdmin=lista;
    const fam=S.ipsAll.find(x=>x.id===fid),st=S.estadosAll[fid]||{};for(const s of (fam?.solicitudes||[]).filter(s=>s.kidId===kidId&&!["Atendida","Cancelada"].includes(st[s.id]?.estado)))await cambiarEstado(fid,s.id,"estado","Atendida");
    render();toast("Evolución guardada: la familia ya puede verla y le llega un aviso por correo");}catch(e){saveErr(e);}
}
/* ================= Entrada, cuentas y demostración ================= */
const SKEY="neuroguia:sesion";
async function hashPw(pw,salt){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(salt+"|"+pw));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");}
function leerSesion(){try{const s=JSON.parse(localStorage.getItem(SKEY)||"null");return !!(s&&s.u===(UID||"local")&&s.hasta>Date.now()&&S.cuenta?.pass);}catch(e){return false;}}
function abrirSesion(){S.sesion=true;try{localStorage.setItem(SKEY,JSON.stringify({u:UID||"local",hasta:Date.now()+12*3600e3}));}catch(e){}}
function cerrarSesion(){if(SRV){api("POST","/api/salir").catch(()=>{});TOK=null;try{localStorage.removeItem("ng:tok");}catch(e){}location.replace(location.pathname);return;}S.sesion=false;try{localStorage.removeItem(SKEY);}catch(e){}S.perfil={tipo:"titular"};S.ent="login";S.view="Inicio";saveUI();render();window.scrollTo(0,0);}
const ocultarCorreo=c=>{const [u,d]=String(c||"").split("@");if(!d)return "";return u.slice(0,2)+"••••••@"+d;};
function ojo(id,ph,ac){return `<div class="ojo"><input type="password" id="${id}" ${ph?`placeholder="${ph}"`:""} autocomplete="${ac||"current-password"}" minlength="10" required><button type="button" data-ojo="${id}">Mostrar</button></div>`;}
function vEntrada(){
  const c=S.cuenta,e=S.ent||(SRV?"inicio":c?.pass?"login":c?.consent?"crearClave":"inicio");
  const cab=`<div class="entrada">${e==="inicio"?`<img class="foto-hero" src="https://images.unsplash.com/photo-1589169011402-8b2cbd1ee593?w=900&h=520&q=70&auto=format&fit=crop" alt="Mamá abraza a su hija, que ríe, en el sofá de la casa" data-quitar-si-falla>`:""}<h1>🧩 Neuro<span style="color:#1866B0">GuIA</span></h1><p class="lema">Acompañamiento para familias en neurodesarrollo</p>`;
  const pie=(e!=="inicio"?`<div style="border-top:1px solid #DCE5EE;margin-top:1.2rem;padding-top:1rem;text-align:center"><p class="muted" style="margin:0 auto .5rem">¿Solo quiere conocer la app?</p><button class="btn azul" id="entDemo">Probar la demostración</button></div>`:"")+`<p class="muted" style="font-size:.78rem;text-align:center;margin-top:1.2rem">Una app de SkyNet Genesis · soporte@skynetgenesis.com · WhatsApp 304 437 5758</p></div>`;
  if(e==="inicio")return cab+`<p style="text-align:center">Diario, plan de crisis, medicamentos con alarma, evaluación mensual, estadísticas y documentos para el colegio, en un solo lugar.</p><p style="text-align:center"><strong>🎁 15 días gratis, sin tarjeta.</strong></p>
    <div class="acciones" style="flex-direction:column"><button class="btn" data-ent="crear" style="font-size:1.1rem">Crear mi cuenta gratis</button><button class="btn sec" data-ent="login">Ya tengo cuenta: ingresar</button><button class="btn azul" id="entDemo">Probar la demostración</button></div>`+pie;
  if(e==="login"){const bl=c?.bloqueo&&c.bloqueo>Date.now();
    return cab+`<h2 style="text-align:center">Ingresar</h2>${bl?`<div class="alert">Por seguridad, el ingreso está bloqueado 15 minutos por varios intentos fallidos. Intente de nuevo a las ${new Date(c.bloqueo).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"})}.</div>`:""}
    <form id="fLogin"><label class="f" for="lgC">Correo</label><input type="email" id="lgC" autocomplete="username" required value="${esc(S.lgC||"")}">
    <label class="f" for="lgP" style="margin-top:.7rem">Contraseña</label>${ojo("lgP")}
    <div class="acciones"><button class="btn" ${bl?"disabled":""}>Ingresar</button></div></form>
    <button class="enlace" data-ent="olvido">¿Olvidó su contraseña?</button>
    <div class="sep">o</div><div class="acciones" style="margin-top:0"><button class="btn sec" data-ent="crear">Crear una cuenta</button></div>`+pie;}
  if(e==="olvido")return cab+`<button class="volver" data-ent="login">← Volver a ingresar</button><h2>Recuperar la contraseña</h2>
    <p>Escriba su correo. Si está registrado, le enviaremos un enlace para crear una contraseña nueva; sirve una sola vez y vence en 1 hora.</p>
    <form id="fOlvido"><label class="f" for="olC">Correo</label><input type="email" id="olC" required><div class="acciones"><button class="btn">Enviar enlace</button><button type="button" class="btn sec" data-ent="login">Cancelar</button></div></form>`+pie;
  if(e==="olvidoOk"&&SRV)return cab+`<h2>Revise su correo</h2><p>Si el correo está registrado, le llegó un enlace para crear su contraseña nueva. Sirve una sola vez y vence en 1 hora. Busque también en "No deseado".</p><div class="acciones"><button class="btn sec" data-ent="login">← Volver a ingresar</button></div>`+pie;
  if(e==="nuevaClave")return cab+`<h2>Cree su contraseña</h2><p>Escriba su contraseña nueva dos veces. Debe tener al menos 10 caracteres.</p><form id="fNueva2"><label class="f" for="n2P">Contraseña nueva</label>${ojo("n2P","","new-password")}<label class="f" for="n2P2" style="margin-top:.6rem">Escríbala otra vez</label>${ojo("n2P2","","new-password")}<div class="acciones"><button class="btn">Guardar contraseña</button></div></form>`+pie;
  if(e==="olvidoOk")return cab+`<h2>Revise su correo</h2><p>Si el correo está registrado, le llegó un enlace a <strong>${esc(S.olvMask||"su correo")}</strong> para crear su contraseña nueva. Busque también en "No deseado".</p>
    <div class="alert" style="border-color:#1866B0">Versión de prueba en Claude: todavía no se envían correos. Para probar el cambio, cree aquí la contraseña nueva.</div>
    <form id="fNuevaClave"><label class="f" for="ncP">Contraseña nueva (mínimo 10 caracteres)</label>${ojo("ncP","","new-password")}<label class="f" for="ncP2" style="margin-top:.6rem">Escríbala otra vez</label>${ojo("ncP2","","new-password")}
    <div class="acciones"><button class="btn">Guardar contraseña</button><button type="button" class="btn sec" data-ent="login">← Volver a ingresar</button></div></form>`+pie;
  if(e==="crearClave")return cab+`<h2>Cree su contraseña</h2><p>Su cuenta de ${esc(c.acudiente||"")} ya tiene datos guardados. Para protegerlos, ahora la app pide correo y contraseña.</p>
    <form id="fCrearClave"><label class="f" for="ccC">Correo</label><input type="email" id="ccC" required>
    <label class="f" for="ccP" style="margin-top:.6rem">Contraseña (mínimo 10 caracteres)</label>${ojo("ccP","","new-password")}<label class="f" for="ccP2" style="margin-top:.6rem">Escríbala otra vez</label>${ojo("ccP2","","new-password")}
    <div class="acciones"><button class="btn">Guardar y entrar</button></div></form>`+pie;
  if(e==="creada")return cab+`<div style="text-align:center;font-size:3rem">🎉</div><h2 style="text-align:center">¡Cuenta creada!</h2><p>Su cuenta con el plan <strong>${esc(c?.plan||"")}</strong> quedó lista. El siguiente paso es registrar a su hijo o hija para empezar.</p>
    <div class="adj" style="background:#E8F1FA;border-color:#1866B0">🎁 Su prueba gratis va hasta el <strong>${fmtL(c?.pruebaHasta||hoy())}</strong>. Úsela completa sin pagar nada; antes de que termine, la app le recuerda pagar. Con el primer pago queda cubierto el resto del mes y el mes siguiente.</div>
    <div class="acciones"><button class="btn" id="entEntrar">Entrar a mi cuenta</button></div>`+pie;
  /* crear */
  return cab+`<button class="volver" data-ent="${c?.pass?"login":"inicio"}">← Volver</button><h2>Crear mi cuenta</h2>
   ${!SRV&&c?.pass?`<div class="alert">En este navegador ya hay una cuenta (${esc(ocultarCorreo(c.correo))}). En la versión de prueba solo cabe una cuenta por usuario de Claude.</div>`:""}
   <form id="fCrear"><h3 style="color:#0B508B">1. Sus datos</h3>
   <label class="f" for="crA">Nombre del acudiente</label><input type="text" id="crA" required>
   <label class="f" for="crT" style="margin-top:.6rem">Teléfono de contacto</label><input type="text" id="crT" inputmode="tel">
   <label class="f" for="crC" style="margin-top:.6rem">Correo (será su usuario)</label><input type="email" id="crC" required autocomplete="username">
   <label class="f" for="crP" style="margin-top:.6rem">Contraseña (mínimo 10 caracteres)</label>${ojo("crP","","new-password")}
   <label class="f" for="crP2" style="margin-top:.6rem">Escríbala otra vez</label>${ojo("crP2","","new-password")}
   <h3 style="color:#0B508B;margin-top:1.2rem">2. Escoja su plan</h3><div class="adj" style="background:#E8F1FA;border-color:#1866B0">🎁 <strong>Los primeros 15 días son gratis</strong>, sin tarjeta. Al terminar, paga el plan escogido mes a mes, por familia y con hijos ilimitados. Puede cambiar de plan cuando quiera.</div>
   ${PLANES.map((p,i)=>`<label class="check"><input type="radio" name="crPlan" value="${p.n}" ${(S.prePlan?p.n===S.prePlan:i===1)?"checked":""}><span><strong>${p.n} · ${p.precio} al mes</strong><br><span class="muted" style="font-size:.88rem">${p.d}</span></span></label>`).join("")}
   ${(S.preMods||[]).length?`<div class="adj" style="background:#E8F1FA;border-color:#0B508B">🧩 Usted escogió en la página: <strong>${S.preMods.map(id=>MODS.find(m=>m.id===id)?.n).filter(Boolean).join(", ")}</strong>. Los módulos se pagan una sola vez; cuando entre a su cuenta los encuentra en <strong>Planes y módulos</strong> y los compra cuando quiera.</div>`:""}
   <h3 style="color:#0B508B;margin-top:1.2rem">3. Autorización de datos</h3>
   <div class="adj" style="font-size:.9rem">NeuroGuIA trata datos de salud de niños, niñas y adolescentes. Por eso, la ley exige que la autorización la dé su padre, madre o representante legal, después de escuchar la opinión del niño según su madurez, y que el uso de los datos responda siempre a su interés superior. Usted no está obligado a entregar datos sensibles. La responsable es SKYNETGENESIS S.A.S. (NIT 902.115.017-1); los datos solo se comparten con Clínica Reina Elizabeth IPS si usted lo pide al solicitar atención. Lea la <a href="#privacidad" data-legal="politica">Política de tratamiento de datos</a> y los <a href="#terminos" data-legal="terminos">Términos y condiciones</a>.</div>
   <label class="check"><input type="checkbox" id="crRep" required><span>Declaro que soy mayor de edad y padre, madre o representante legal del niño, niña o adolescente que voy a registrar.</span></label>
   <label class="check"><input type="checkbox" id="crOk" required><span>Autorizo el tratamiento de mis datos y los de mi hijo o hija, incluidos datos sensibles de salud, según la Política de tratamiento de datos.</span></label>
   <label class="check"><input type="checkbox" id="crTer" required><span>Acepto los Términos y condiciones (prueba gratis de 15 días, mensualidad y derecho de retracto).</span></label>
   <div class="acciones"><button class="btn" style="font-size:1.05rem">Crear mi cuenta</button></div></form>`+pie;
}
function datosDemo(){
  const k=demoKid();migrate(k);
  k.crisisPlan={senales:"Se tapa los oídos, repite la misma frase, se esconde debajo de la mesa.",calma:"Su manta azul, música suave, presión fuerte en los hombros, contar hasta 10 con él.",evitar:"Gritar, tocarlo sin avisar, muchas personas alrededor, luces fuertes.",pasos:"1. Bajar la voz y apagar ruidos.\n2. Llevarlo a su rincón tranquilo con la manta azul.\n3. Esperar a su lado sin hablar mucho.\n4. Cuando se calme, ofrecer agua.",contactos:[{n:"Mamá",t:"300 000 0000"},{n:"Papá",t:"301 000 0000"}],medico:"Condición del espectro autista. Sin alergias conocidas."};
  k.preguntas="¿Podemos ajustar la hora de la melatonina?";k.estrellas=7;k.inicio=dstr(new Date(Date.now()-70*864e5));
  return k;
}
function entrarDemo(){
  S.real={kids:S.kids,cuenta:S.cuenta,cur:S.cur,perfil:S.perfil,view:S.view,misSol:S.misSol,estados:S.estados,evol:S.evol,ipsAll:S.ipsAll,estadosAll:S.estadosAll,admin:S.admin,sesion:S.sesion};
  const k=datosDemo();S.kids=[k];S.cur=k.id;
  S.cuenta={acudiente:"Familia de demostración",telefono:"300 000 0000",correo:"demo@skynetgenesis.com",plan:"Premium Plus",modulos:{},cuidadores:[{id:"cdemo",nombre:"Abuela Rosa",parentesco:"Abuela o abuelo"}],consent:{version:"1.0",fecha:hoy()},bienestar2:[]};
  S.misSol=[{id:"sdemo",kidId:k.id,fecha:hoy(),momento:new Date().toISOString(),hijo:k.nombre,edad:"8",esp:"Programa de neurodivergencia (especialista en neurodivergencia)",mod:"Presencial en Santa Marta",mot:"Control mensual",incluida:false}];
  S.estados={sdemo:{estado:"Confirmada",nota:"Cita el jueves a las 3:00 p. m."}};
  S.evol={[k.id]:[{id:"edemo",fecha:hoy(),especialidad:"Especialista en neurodivergencia",tipo:"Consulta particular",profesional:"Especialista de demostración",motivo:"Control mensual",hallazgos:"La familia reporta menos crisis este mes.",analisis:"",plan:"Continuar terapia ocupacional.",recomendaciones:"Mantener la agenda visual y el horario de sueño.",proximo:""}]};
  S.ipsAll=[];S.estadosAll={};S.admin=false;S.demo=true;S.sesion=true;S.perfil={tipo:"titular"};S.view="Inicio";S.pedido=[];S.panelPac=null;
  render();window.scrollTo(0,0);toast("Está en la demostración: puede cambiar de perfil arriba");
}
function salirDemo(){if(S.real)Object.assign(S,S.real);S.demo=false;S.real=null;S.ent=S.cuenta?.pass?"login":"inicio";S.sesion=false;S.pedido=[];render();window.scrollTo(0,0);}
function ipsDemo(){const k=kid();S.ipsAll=[{id:"demo",acudiente:S.cuenta.acudiente,telefono:S.cuenta.telefono,plan:S.cuenta.plan,solicitudes:S.misSol,pacientes:{[k.id]:snapshotKid(k)}}];S.estadosAll={demo:S.estados};}
/* ================= Cobro: prueba de 15 días y mensualidad ================= */
const addDias=(f,n)=>{const d=new Date(f+"T12:00");d.setDate(d.getDate()+n);return dstr(d);};
const finMes=f=>{const d=new Date(f+"T12:00");return dstr(new Date(d.getFullYear(),d.getMonth()+1,0,12));};
function cubreHasta(ini){const d=new Date(ini+"T12:00");return d.getDate()<=5?finMes(ini):finMes(dstr(new Date(d.getFullYear(),d.getMonth()+1,1,12)));}
function estadoCuenta(){const c=S.cuenta||{},h=hoy();if(S.demo)return {t:"demo"};
  if(SRV){if(S.cerradaSrv)return {t:"cerrada"};const e=S.fam?.estado;if(e)return e.t==="interna"?{t:"activa",hasta:"",interna:true}:e;}
  if(c.pagadoHasta&&c.pagadoHasta>=h)return {t:"activa",hasta:c.pagadoHasta};
  if(c.pruebaHasta&&c.pruebaHasta>=h&&!c.pagadoHasta)return {t:"prueba",hasta:c.pruebaHasta,dias:Math.round((new Date(c.pruebaHasta+"T12:00")-new Date(h+"T12:00"))/864e5)+1};
  if(c.pagadoHasta&&c.ciclo!=="anual"&&h<=addDias(c.pagadoHasta,5))return {t:"pendiente",cierra:addDias(c.pagadoHasta,5)};
  return {t:"cerrada"};}
const addAnio=f=>{const d=new Date(f+"T12:00:00Z");d.setUTCFullYear(d.getUTCFullYear()+1);return d.toISOString().slice(0,10);};
/* Recomendar la app (21 nov 2026): enlace de Play Store para Android y enlace web para los demás */
const APP_PLAY="https://play.google.com/store/apps/details?id=com.skynetgenesis.neuroguia",APP_WEB="https://neuroguia.skynetgenesis.com/";
const TXT_COMP=`Le recomiendo NeuroGuIA, una app que acompaña a las familias de niños con autismo, TDAH y otras condiciones del neurodesarrollo: diario, plan de crisis, medicamentos con alarma, evaluación mensual y documentos para el colegio. 15 días gratis, sin tarjeta.\n\n📱 Android (Play Store): ${APP_PLAY}\n🌐 Desde cualquier celular o computador: ${APP_WEB}`;
async function compartirApp(canal){
  if(canal==="nativo"){if(navigator.share){try{await navigator.share({title:"NeuroGuIA",text:TXT_COMP});return;}catch(e){if(e&&e.name==="AbortError")return;}}canal="wa";}
  if(canal==="wa"){window.open("https://wa.me/?text="+encodeURIComponent(TXT_COMP),"_blank","noopener");return;}
  if(canal==="fb"){window.open("https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(APP_WEB),"_blank","noopener");return;}
  if(canal==="copiar"){try{await navigator.clipboard.writeText(TXT_COMP);toast("Mensaje copiado: péguelo donde quiera compartirlo");}catch(e){prompt("Copie este mensaje:",TXT_COMP);}}
}
function panelRecomendar(){return S.demo?"":`<div class="panel noprint" style="border-color:#1866B0;background:#E8F1FA"><h2><span class="ic">📤</span>¿Conoce otra familia que lo necesite?</h2><p>Compártale NeuroGuIA: tiene 15 días gratis, sin tarjeta.</p><div class="acciones"><button class="btn" id="compNativo2">📲 Compartir</button><button class="btn wa" data-comp="wa">WhatsApp</button><button class="btn sec" data-comp="fb">Facebook</button><button class="btn sec" data-comp="copiar">Copiar enlace</button></div></div>`;}
function pagarAnual(plan){const pl=PLANES.find(p=>p.n===plan)||PLANES.find(p=>p.n===S.cuenta?.plan)||PLANES[0];
  if(PLAY&&!S.demo){comprarPlay(PLAY_SKU_ANUAL[pl.n]);return;}
  if(SRV&&!S.demo&&playVig()){toast("Su plan se paga con Google Play y se renueva solo. Para cambiarlo: abra la app de Android o vaya a Play Store → Pagos y suscripciones.");return;}
  const c=S.cuenta||{},e=estadoCuenta(),ini=e.t==="prueba"?addDias(c.pruebaHasta,1):e.t==="activa"||e.t==="pendiente"?addDias(c.pagadoHasta,1):hoy(),hasta=addDias(addAnio(ini<hoy()?hoy():ini),-1);
  abrirPago("anual",conDtoEg(pl.a),`Pago anual del plan <strong>${pl.n}</strong>: un solo pago por 12 meses.${notaEg()} Queda cubierto hasta el <strong>${fmtL(hasta)}</strong>. Antes de que venza le avisamos para renovar; si no se renueva, la cuenta se cierra el día en que vence.`);S.pagoPend={tipo:"anual",plan:pl.n,valor:conDtoEg(pl.a),hasta};}
function datosMensualidad(){const c=S.cuenta,e=estadoCuenta(),pl=PLANES.find(p=>p.n===c.plan)||PLANES[0];
  const ini=e.t==="prueba"?addDias(c.pruebaHasta,1):e.t==="activa"?addDias(c.pagadoHasta,1):e.t==="pendiente"?addDias(c.pagadoHasta,1):hoy();
  const hasta=e.t==="activa"||e.t==="pendiente"?finMes(ini):(e.t==="cerrada"&&c.pagadoHasta?finMes(ini):cubreHasta(ini));return {pl,ini,hasta};}
function pagarMensualidad(){if(SRV&&!S.demo&&playVig()){toast("Su mensualidad se paga con Google Play y se renueva sola. Para cambiarla: Play Store → Pagos y suscripciones.");return;}
  if(PLAY&&!S.demo){const e=estadoCuenta();if(e.interna){toast("Esta es una cuenta interna de SkyNet Genesis: está activa y no requiere pago.");return;}if(e.t==="activa"){toast(`Su mensualidad ya está pagada hasta el ${fmtL(e.hasta)}. Cuando venza podrá pagarla aquí con Google Play.`);return;}comprarPlay(PLAY_SKU[S.cuenta.plan]||"plan_basico");return;}
  const m=datosMensualidad();abrirPago("mensualidad",conDtoEg(m.pl.v),`Mensualidad del plan <strong>${m.pl.n}</strong>.${notaEg()} Con este pago queda al día hasta el <strong>${fmtL(m.hasta)}</strong>.`);S.pagoPend={tipo:"mensualidad",valor:conDtoEg(m.pl.v),hasta:m.hasta};}
function bannerCobro(){if(!isTit()||S.demo)return "";const e=estadoCuenta();if(e.interna)return "";
  if(e.t==="prueba")return `<div class="adj noprint" style="border-color:#1866B0;background:#E8F1FA;display:flex;flex-wrap:wrap;gap:.6rem;align-items:center;justify-content:space-between"><span>🎁 <strong>Prueba gratis: ${e.dias===1?"hoy es el último día":"quedan "+e.dias+" días"}</strong> (hasta el ${fmtL(e.hasta)}). Si no paga, la cuenta se cierra al terminar; sus datos se conservan.</span><button class="btn small" id="pagarMes">Pagar mi plan</button></div>`;
  if(e.t==="pendiente"){const d=Math.max(1,Math.round((new Date(e.cierra+"T12:00")-new Date(hoy()+"T12:00"))/864e5)+1);return `<div class="alert noprint" style="border-color:#C0392B;background:#FDECEA"><strong style="color:#C0392B">⚠️ Su mensualidad está pendiente: ${d===1?"hoy es el último día":"quedan "+d+" días"}.</strong> El ${fmtL(e.cierra)} a medianoche la cuenta se cierra hasta que se pague; sus datos se conservan. <div class="acciones" style="margin-top:.5rem"><button class="btn small" id="pagarMes">Pagar ahora</button><a class="btn small" style="background:#1F8A4C;color:#fff;text-decoration:none" href="https://wa.me/573044375758?text=Hola%2C%20necesito%20ayuda%20con%20el%20pago%20de%20NeuroGuIA" target="_blank" rel="noopener">Soporte por WhatsApp</a></div></div>`;}
  if(e.t==="activa"&&S.cuenta?.ciclo==="anual"&&!playVig()){const d=Math.round((new Date(e.hasta+"T12:00")-new Date(hoy()+"T12:00"))/864e5)+1;if(d<=30)return `<div class="alert noprint" style="border-color:#C0392B;background:#FDECEA"><strong style="color:#C0392B">⚠️ Su año de NeuroGuIA vence el ${fmtL(addDias(e.hasta,1))}: ${d===1?"mañana":"quedan "+d+" días"}.</strong> Ese día la cuenta se cierra si no se renueva; sus datos se conservan. <div class="acciones" style="margin-top:.5rem"><button class="btn small" data-anual="${esc(S.cuenta.plan)}">Renovar mi año</button><a class="btn small" style="background:#1F8A4C;color:#fff;text-decoration:none" href="https://wa.me/573044375758?text=Hola%2C%20necesito%20ayuda%20con%20el%20pago%20de%20NeuroGuIA" target="_blank" rel="noopener">Soporte por WhatsApp</a></div></div>`;}
  return "";}
function vCerrada(){const pl=PLANES.find(p=>p.n===S.cuenta.plan)||PLANES[0],c=S.cuenta;
  if(!isTit())return `<div class="entrada" style="max-width:520px"><h1>🔒 La cuenta no está disponible</h1><p>Por ahora no se puede usar NeuroGuIA en esta familia. Comuníquese con el titular de la cuenta.</p><div class="acciones"><button class="btn sec" id="btnSalir2">Salir</button></div></div>`;
  return `<div class="entrada" style="max-width:560px"><h1>🔒 Su cuenta está cerrada</h1><p>${c.pagadoHasta?(c.ciclo==="anual"?`Su pago anual cubrió hasta el ${fmtL(c.pagadoHasta)} y no se renovó.`:`La mensualidad pagada llegó hasta el ${fmtL(c.pagadoHasta)} y no se pagó el mes siguiente antes del día 5.`):`Su prueba gratis de 15 días terminó el ${fmtL(c.pruebaHasta)}.`}</p>
   <p><strong>Sus datos están guardados.</strong> Apenas pague, la cuenta se abre de inmediato y todo sigue donde lo dejó. No hay multas ni se cobran los meses en que estuvo cerrada.</p>
   <p>Plan ${pl.n}: <span class="precio">${pl.precio}</span> al mes, o <strong>${money(pl.a)} al año</strong> en un solo pago.</p>
   <div class="acciones"><button class="btn" id="pagarMes">Pagar el mes y abrir mi cuenta</button><button class="btn sec" data-anual="${esc(pl.n)}">Pagar 1 año: ${money(pl.a)}</button><a class="btn wa" href="https://wa.me/573044375758?text=${encodeURIComponent("Hola, necesito ayuda con el pago de NeuroGuIA")}" target="_blank" rel="noopener" style="text-decoration:none">Soporte por WhatsApp</a><button class="btn sec" id="btnSalir2">Salir</button></div></div>`;}
/* ================= Pagos (versión de prueba) ================= */
const esEgresado=()=>!!(SRV&&!S.demo&&SES?.familia?.egresado);const conDtoEg=v=>esEgresado()?Math.round(v*0.4):v;const notaEg=()=>esEgresado()?" <strong>Beneficio de egresado POLIANDES: 60 % de descuento.</strong>":"";
function abrirPago(tipo,valor,detalle){
  const d=document.getElementById("dlgPago");S.pagoPend={tipo,valor,detalle};
  document.getElementById("pagoTxt").innerHTML=`<p><strong>Resumen de su pedido</strong></p><p>${detalle}</p><p>Total a pagar: <span class="precio">${money(valor)}</span></p><p class="muted" style="font-size:.88rem">Revise que todo esté bien antes de continuar.</p>`+(S.demo?`<p>Está en la demostración: aquí no se cobra nada. Para comprar, cree su cuenta: el pedido se paga ${PLAY?"con Google Play":"con todos los medios de pago (tarjeta, PSE, Nequi, llave Bre-B)"}.</p>`:SRV?`<p class="muted" style="font-size:.9rem">Se abrirá la pasarela segura de pago. Puede pagar con tarjeta débito o crédito, PSE, Nequi o llave Bre-B.</p>`:`<div class="alert" style="border-color:#1866B0">Versión de prueba en Claude: el cobro con Bold se conecta al publicar la app. Aquí puede simular el pago aprobado para probar lo que recibe la familia.</div>`);
  document.getElementById("pagoAcc").innerHTML=S.demo?`<button class="btn" value="crear">Crear mi cuenta</button><button class="btn sec" value="cancel">Seguir mirando</button>`:(SRV?`<button class="btn" value="ok">Pagar ${money(valor)}</button><button class="btn sec" value="cancel">Cancelar</button>`:`<button class="btn" value="ok">Simular pago aprobado</button><button class="btn sec" value="cancel">Cancelar</button>`);
  d.showModal();
}
function aplicarPago(){
  const p=S.pagoPend;if(!p)return;
  if(SRV){S.pagoPend=null;pagarSrv(p);return;}
  if(p.tipo==="plan"){S.cuenta.plan=p.plan;toast("Plan "+p.plan+" activado");}
  if(p.tipo==="anual"){S.cuenta.plan=p.plan;S.cuenta.ciclo="anual";S.cuenta.pagadoHasta=p.hasta;toast("Pago anual aprobado: su cuenta queda al día hasta el "+fmtL(p.hasta));}
  if(p.tipo==="mensualidad"){S.cuenta.ciclo="mensual";S.cuenta.pagadoHasta=p.hasta;toast("Pago aprobado: su cuenta queda al día hasta el "+fmtL(p.hasta));}
  if(p.tipo==="mods"){S.cuenta.modulos=S.cuenta.modulos||{};S.pedido.forEach(id=>S.cuenta.modulos[id]={fecha:hoy()});toast("Módulos activados: ya puede usarlos");S.pedido=[];}
  S.pagoPend=null;saveCuenta();saveUI();render();
}
function demoKid(){
  const k=newKid("Samuel (ejemplo)",8,"Primaria","3.º","Colegio de ejemplo");
  const dia=i=>{const d=new Date(Date.now()-i*864e5);return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
  const an=["Tranquilo","Irritable","Muy bien","Inquieto","Tranquilo","Irritable","Muy bien","Tranquilo","Inquieto","Tranquilo"];
  for(let i=9;i>=1;i--){const cr=[8,5,1].includes(i);
    k.diario.push({fecha:dia(i),animo:cr?"Irritable":an[i],sueno:cr?"6":"9",comida:"Comió bien",logro:i===2?"Pidió ayuda con palabras":"",crisis:cr,
      a:cr?"Cambio de planes sin aviso":"",b:cr?"Lloró y se tiró al piso":"",c:cr?"Rincón tranquilo y abrazo fuerte":""});}
  k.meds.push({id:"m1",nombre:"Melatonina",dosis:"3 mg",horas:["20:00"],medico:"Neuropediatra",ind:"30 minutos antes de dormir",activo:true,inicio:dia(9)});
  for(let i=1;i<=9;i++)if(i!==3)k.tomas[`${dia(i)}|m1|20:00`]=true;
  k.efectos=[{fecha:dia(4),t:"Se duerme más rápido desde que toma melatonina."}];
  k.recs.push({id:"r1",titulo:"Terapia ocupacional",tipo:"Terapia",fecha:dia(0),hora:"15:00",rep:"semanal",hechos:[]},
              {id:"r2",titulo:"Revisar agenda visual del día",tipo:"Rutina",fecha:dia(0),hora:"06:30",rep:"diario",hechos:[]});
  const z=[0,0,0,0,0];
  const mesAtras=n=>{const d=new Date();d.setDate(15);d.setMonth(d.getMonth()-n);return d.toISOString().slice(0,10);};
  const fort=["Memoria visual","Interés intenso en temas específicos","Bueno con rompecabezas y construcción"];
  k.evals=[{fecha:mesAtras(2),fort,sc:{SEN:[3,3,2,2,3],COM:[3,2,3,2,2],SOC:[3,2,2,2,2],REG:[3,3,3,1,3],ATE:[2,2,1,1,2],LEC:[1,1,1,1,1],CAL:z,MOT:[1,1,1,1,0]}},
   {fecha:mesAtras(1),fort,sc:{SEN:[3,2,2,2,3],COM:[2,2,3,1,2],SOC:[2,2,2,2,2],REG:[3,3,2,0,3],ATE:[2,1,1,1,2],LEC:[1,1,1,1,1],CAL:z,MOT:[1,1,0,1,0]}},
   {fecha:dia(0),fort,sc:{SEN:[3,2,2,1,3],COM:[2,1,3,1,2],SOC:[2,2,2,1,2],REG:[3,3,2,0,2],ATE:[2,1,1,1,1],LEC:[1,0,1,1,1],CAL:z,MOT:[1,1,0,1,0]}}];
  k.eval=k.evals[2];
  k.resultados=[{id:"x1",fecha:dia(70),tipo:"Laboratorio general",nombre:"Hemograma y ferritina",lugar:"Laboratorio clínico",resultado:"Hemograma normal. Ferritina 18 ng/mL.",conclusion:"Ferritina en límite bajo; el médico indicó control en 3 meses."},
   {id:"x2",fecha:dia(65),tipo:"Estudio genético",nombre:"Microarreglo cromosómico",lugar:"Laboratorio de genética",resultado:"Sin variantes patogénicas.",conclusion:"Resultado normal."},
   {id:"x3",fecha:dia(40),tipo:"Interconsulta",nombre:"Valoración por neuropediatría",lugar:"Clínica Reina Elizabeth IPS",resultado:"Desarrollo compatible con condición del espectro autista. Examen neurológico normal.",conclusion:"Continuar terapias ocupacional y de lenguaje; control en 3 meses."}];
  k.docNota="Le encantan los dinosaurios; usarlos como ejemplo le ayuda a concentrarse.";
  k.leidas=[0,1,2];
  return k;
}

function newKid(nombre,edad,nivel,grado,colegio){return {id:"k"+Date.now()+Math.random().toString(36).slice(2,6),creado:new Date().toISOString(),nombre,edad,nivel,grado,colegio,
  diario:[],meds:[],tomas:{},recs:[],eval:null,docNota:"",docSel:{},solic:[],leidas:[]};}
const activos=()=>S.kids.filter(k=>!k.archivado);
const kid=()=>S.kids.find(k=>k.id===S.cur&&!k.archivado)||activos()[0]||null;
function edadDe(fn){if(!fn)return null;const n=new Date(fn+"T12:00"),h=new Date(hoy()+"T12:00");let a=h.getFullYear()-n.getFullYear();if(h.getMonth()<n.getMonth()||(h.getMonth()===n.getMonth()&&h.getDate()<n.getDate()))a--;return a;}
const esc=t=>String(t??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const hoy=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);};
const fmt=f=>new Date(f+"T12:00").toLocaleDateString("es-CO",{weekday:"short",day:"numeric",month:"short"});
function toast(m,err){const t=document.getElementById("toast");t.textContent=m;t.classList.toggle("err",!!err);t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),4800);}
const fmtL=f=>new Date(f+"T12:00").toLocaleDateString("es-CO",{day:"numeric",month:"long",year:"numeric"});
function doms(k){const d=JSON.parse(JSON.stringify(DOM));if(k.nivel==="Preescolar"){d.LEC=PRE.LEC;d.CAL=PRE.CAL;}return d;}
function nivel(p){return p<=4?["Sin dificultad significativa","b"]:p<=9?["Dificultad moderada","m"]:["Dificultad alta","a"];}
const dstr=d=>new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const fmtC=f=>new Date(f+"T12:00").toLocaleDateString("es-CO",{day:"numeric",month:"short"});
function rango(days,off=0){const fin=new Date(Date.now()-off*864e5),ini=new Date(fin-(days-1)*864e5);return [dstr(ini),dstr(fin)];}
function statsOf(k,days,off=0){
  const [a,b]=rango(days,off),L=k.diario.filter(d=>d.fecha>=a&&d.fecha<=b),cr=L.filter(d=>d.crisis),crD=new Set(cr.map(d=>d.fecha));
  const avg=arr=>{const v=arr.map(x=>parseFloat(x.sueno)).filter(n=>!isNaN(n));return v.length?+(v.reduce((s,n)=>s+n,0)/v.length).toFixed(1):null;};
  const top=key=>{const m={};cr.forEach(d=>{const t=(d[key]||"").trim().toLowerCase();if(t)m[t]=(m[t]||0)+1;});return Object.entries(m).sort((x,y)=>y[1]-x[1]).slice(0,5);};
  const dow=[0,0,0,0,0,0,0];cr.forEach(d=>dow[new Date(d.fecha+"T12:00").getDay()]++);
  let prog=0,dadas=0;(k.meds||[]).filter(m=>m.activo).forEach(m=>{for(let i=0;i<days;i++){const fs=dstr(new Date(Date.now()-(off+i)*864e5));if(fs<m.inicio||fs>=hoy())continue;m.horas.forEach(hh=>{prog++;if(k.tomas[`${fs}|${m.id}|${hh}`])dadas++;});}});
  const animo={};L.forEach(d=>{if(d.animo)animo[d.animo]=(animo[d.animo]||0)+1;});
  const semanas=[];for(let w=Math.ceil(days/7)-1;w>=0;w--){const [s,e]=rango(7,off+w*7);semanas.push({label:fmtC(s),n:cr.filter(d=>d.fecha>=s&&d.fecha<=e).length});}
  return {desde:a,hasta:b,registros:L.length,dias:new Set(L.map(d=>d.fecha)).size,crisis:cr.length,diasCr:crD.size,
    sueCr:avg(L.filter(d=>crD.has(d.fecha))),sueNo:avg(L.filter(d=>!crD.has(d.fecha))),trig:top("a"),ayuda:top("c"),dow,
    adh:prog?Math.round(dadas/prog*100):null,animo,logros:L.filter(d=>d.logro).map(d=>({fecha:d.fecha,t:d.logro})),semanas,
    ultimo:k.diario.map(d=>d.fecha).sort().pop()||null};
}
function alertas(p){
  const A=[],s=p.stats||{},q=p.prev||{},ev=(p.evals||[]).slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)),u=ev[ev.length-1],pv=ev[ev.length-2];
  if(u&&(+u.sc?.REG?.[3]||0)>=1)A.push("Autolesión o agresión reportada");
  if((s.crisis||0)>=2&&(s.crisis||0)>(q.crisis||0))A.push("Crisis en aumento");
  if(s.adh!==null&&s.adh!==undefined&&s.adh<80)A.push(`Medicamentos: ${s.adh}% administrados`);
  if(u&&pv&&sumT(totOf(u))>sumT(totOf(pv)))A.push("Evaluación empeora");
  if(!s.ultimo||s.ultimo<dstr(new Date(Date.now()-14*864e5)))A.push("Sin registros en 14 días");
  return A;
}
function barras(items,color){
  const max=Math.max(1,...items.map(i=>i.n)),bw=46,P=10,W=Math.max(240,items.length*bw+2*P),H=170;
  return `<div class="tablewrap"><svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:${W*1.4}px;height:auto" role="img">${items.map((it,i)=>{const hh=(it.n/max)*(H-48),x=P+i*bw+7,y=H-26-hh;
   return `<rect x="${x}" y="${y}" width="${bw-14}" height="${Math.max(hh,1)}" rx="4" fill="${color||"var(--primary)"}"/><text x="${x+(bw-14)/2}" y="${y-5}" font-size="12" text-anchor="middle" fill="var(--ink)">${it.n}</text><text x="${x+(bw-14)/2}" y="${H-8}" font-size="10.5" text-anchor="middle" fill="var(--muted)">${esc(it.label)}</text>`}).join("")}</svg></div>`;
}
const listaTop=t=>t.length?`<ol style="margin:0;padding-left:1.2rem">${t.map(([x,n])=>`<li>${esc(x)} <span class="muted">(${n})</span></li>`).join("")}</ol>`:`<p class="muted">Aún no hay suficientes datos.</p>`;
function totOf(ev){const r={};if(!ev)return r;for(const d in DOM)r[d]=(ev.sc[d]||[]).reduce((a,b)=>a+(+b||0),0);return r;}
function totals(k){return totOf(k.eval);}
const sumT=t=>Object.values(t).reduce((a,b)=>a+b,0);
const mesTxt=f=>new Date(f+"T12:00").toLocaleDateString("es-CO",{month:"short",year:"numeric"});
function proxEval(k){if(!k.eval)return null;const d=new Date(k.eval.fecha+"T12:00");d.setDate(d.getDate()+30);return dstr(d);}
function lineChart(evs){
  if(evs.length<2)return "";const W=520,H=190,P=36,max=120;
  const pts=evs.map((e,i)=>[P+i*(W-2*P)/(evs.length-1),H-P-(sumT(totOf(e))/max)*(H-2*P)]);
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;max-width:560px;height:auto" role="img" aria-label="Puntaje total por mes">
   ${[0,40,80,120].map(v=>{const y=H-P-(v/max)*(H-2*P);return `<line x1="${P}" x2="${W-P}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${P-6}" y="${y+4}" font-size="11" text-anchor="end" fill="var(--muted)">${v}</text>`}).join("")}
   <polyline fill="none" stroke="var(--primary)" stroke-width="3" points="${pts.map(p=>p.join(",")).join(" ")}"/>
   ${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="5" fill="var(--primary)"/><text x="${p[0]}" y="${H-P+18}" font-size="11" text-anchor="middle" fill="var(--muted)">${mesTxt(evs[i].fecha)}</text><text x="${p[0]}" y="${p[1]-10}" font-size="12" text-anchor="middle" fill="var(--ink)">${sumT(totOf(evs[i]))}</text>`).join("")}</svg>`;
}
function progresoHTML(evs,D){
  if(!evs.length)return `<p class="empty">Sin evaluaciones.</p>`;
  const E=evs.slice(-6),first=totOf(evs[0]),last=totOf(evs[evs.length-1]);
  const flecha=(a,b)=>b<a?`<span style="color:var(--ok)">▼ mejora</span>`:b>a?`<span style="color:var(--high)">▲ aumenta</span>`:`<span class="muted">= igual</span>`;
  return `${lineChart(evs)}<p class="muted" style="font-size:.9rem">Puntaje total de 0 a 120. Una línea que baja significa menos dificultades.</p>
  <div class="tablewrap"><table><tr><th>Área</th>${E.map(e=>`<th>${mesTxt(e.fecha)}</th>`).join("")}<th>Tendencia</th></tr>
  ${Object.keys(DOM).map(x=>`<tr><td>${D[x].n}</td>${E.map(e=>{const v=totOf(e)[x];return `<td><span class="lvl ${nivel(v)[1]}">${v}</span></td>`}).join("")}<td>${evs.length>1?flecha(first[x],last[x]):"—"}</td></tr>`).join("")}
  <tr><td><strong>Total</strong></td>${E.map(e=>`<td><strong>${sumT(totOf(e))}</strong></td>`).join("")}<td>${evs.length>1?flecha(sumT(first),sumT(last)):"—"}</td></tr></table></div>`;
}
function recsHoy(k){const h=hoy(),dow=new Date(h+"T12:00").getDay();
  return k.recs.filter(r=>r.rep==="diario"||(r.rep==="semanal"&&new Date(r.fecha+"T12:00").getDay()===dow&&r.fecha<=h)||(r.rep==="una vez"&&r.fecha===h)).sort((a,b)=>a.hora.localeCompare(b.hora));}
function dosisHoy(k){const out=[];k.meds.filter(m=>m.activo).forEach(m=>m.horas.forEach(h=>out.push({m,h,key:`${hoy()}|${m.id}|${h}`})));return out.sort((a,b)=>a.h.localeCompare(b.h));}

/* ================= Vistas ================= */
function render(){
  const main=document.getElementById("main"),menuEl=document.getElementById("menu"),kb=document.getElementById("kidBox"),pb=document.getElementById("perfilBox"),bc=document.getElementById("btnCrisis"),bs=document.getElementById("btnSalir"),db=document.getElementById("demoBar");
  document.body.classList.toggle("con-demo",!!S.demo);db.hidden=!S.demo;
  if(S.docenteTok){kb.hidden=pb.hidden=bc.hidden=bs.hidden=true;menuEl.innerHTML="";main.innerHTML=vDocentePublico();return;}
  if(S.legalVer){kb.hidden=pb.hidden=bc.hidden=true;menuEl.innerHTML="";main.innerHTML=vLegal(S.legalVer);return;}
  if(S.mode==="cargando"){kb.hidden=pb.hidden=bc.hidden=bs.hidden=true;menuEl.innerHTML="";main.innerHTML=`<div class="empty" style="padding:3rem">Cargando NeuroGuIA…</div>`;return;}
  if(!S.demo&&!S.sesion){kb.hidden=pb.hidden=bc.hidden=bs.hidden=true;menuEl.innerHTML="";main.innerHTML=vEntrada();return;}
  if(S.superMode){kb.hidden=pb.hidden=bc.hidden=true;bs.hidden=false;menuEl.innerHTML=`<button aria-current="true">🛡️ Superadministrador</button>`;main.innerHTML=`<div class="notice">Modo Superadministrador · ${esc(SES?.usuario?.correo||"")}</div><h1>🛡️ Superadministrador de NeuroGuIA</h1>`+vSuper();return;}
  if(S.perfil?.tipo==="cuidador"&&!(S.cuenta.cuidadores||[]).some(c=>c.id===S.perfil.id))S.perfil={tipo:"titular"};
  if(!S.demo&&(!SRV||SES?.familia)&&estadoCuenta().t==="cerrada"){kb.hidden=pb.hidden=bc.hidden=true;bs.hidden=false;menuEl.innerHTML="";main.innerHTML=vCerrada();return;}
  if(esIps()&&S.demo)ipsDemo();
  const M=menu();if(!M.includes(S.view))S.view=M[0];
  kb.hidden=esIps();pb.hidden=false;bc.hidden=!kid()||S.perfil?.tipo==="nino"||esIps();bs.hidden=S.demo;
  document.getElementById("addKid").hidden=!isTit();
  document.documentElement.style.fontSize=S.cuenta?.letraGrande?"118%":"";const bv=document.getElementById("btnVoz");if(bv)bv.style.display=S.cuenta?.lectura?"":"none";
  S.kids.forEach(k=>{const e=edadDe(k.fechaNac);if(e!==null)k.edad=String(e);});
  document.getElementById("kidSel").innerHTML=activos().map(k=>`<option value="${k.id}" ${k.id===S.cur?"selected":""}>${esc(k.nombre)}</option>`).join("")||`<option>Sin hijos registrados</option>`;
  const pv=isTit()?"titular":S.perfil.tipo==="nino"?"nino":esIps()?"ips":"c:"+S.perfil.id;
  const rolS=SRV&&!S.demo?SES?.usuario?.rol:null;
  document.getElementById("perfilSel").innerHTML=rolS==="ips"?`<option value="ips">Profesional de la IPS</option>`:rolS==="cuidador"?`<option value="c:${SES.usuario.id}">${esc(SES.usuario.nombre||"Cuidador")} (${esc(SES.usuario.parentesco||"cuidador")})</option><option value="nino">Vista del niño</option>`:rolS==="titular"?`<option value="titular">${esc(S.cuenta.acudiente||"Titular")} (titular)</option><option value="nino">Vista del niño</option>`:
   `<option value="titular">${esc(S.cuenta.acudiente||"Titular")} (titular)</option>`+(S.cuenta.cuidadores||[]).map(c=>`<option value="c:${c.id}">${esc(c.nombre)} (${esc(c.parentesco||"cuidador")})</option>`).join("")+`<option value="nino">Vista del niño</option>`+(S.demo?`<option value="ips">Profesional de la IPS</option>`:"");
  document.getElementById("perfilSel").value=pv;
  /* menú agrupado por secciones */
  let mh="";if(isTit()&&!esIps()){SECC.forEach(([t,items])=>{const vis=items.filter(([n])=>M.includes(n));if(!vis.length)return;mh+=`<span class="sec-t">${t}</span>`+vis.map(([n,i])=>{const md=MODS.find(m=>m.vista===n&&["sim","hist","com"].includes(m.id));const lk=md&&!tieneMod(md.id);return `<button data-view="${n}" aria-current="${S.view===n}">${i} ${n}${lk?' <span class="lk">🔒</span>':""}</button>`}).join("");});if(M.includes("Panel IPS"))mh+=`<span class="sec-t">IPS</span><button data-view="Panel IPS" aria-current="${S.view==="Panel IPS"}">🏥 Panel IPS</button>`;}
  else mh=M.map(n=>`<button data-view="${n}" aria-current="${S.view===n}">${ICO[n]||""} ${n}</button>`).join("");
  menuEl.innerHTML=mh;
  requestAnimationFrame(()=>menuEl.querySelector('[aria-current="true"]')?.scrollIntoView({block:"nearest",inline:"center"}));
  const k=kid();
  const V={"Inicio":vInicio,"Diario":vDiario,"Medicamentos":vMeds,"Recordatorios":vRecs,"Aprender":vAprender,"Evaluación":vEval,"Documentos":vDocs,"Solicite ayuda médica":vIps,"Mi cuenta":vCuenta,"Panel IPS":vPanel,"Estudios y resultados":vRes,
    "Plan de crisis":vCrisis,"Estadísticas":vStats,"Metas":vMetas,"Mi bienestar":vBien,"Ruta de 12 semanas":vRuta,"Derechos y trámites":vDerechos,"Mi día":vNino,"Planes y módulos":vMarket,"Simulador":vSim,"Historias sociales":vHist,"Comunicador":vCom};
  const notice=SRV&&!S.demo?"":S.demo?"Demostración: los datos son de ejemplo y no se guardan. Cambie de perfil arriba para ver la app como cuidador, como niño o como profesional de la IPS.":S.mode==="nube"?"Versión de prueba en Claude: sus datos se guardan de forma privada en su cuenta. No registre aún información real de pacientes.":"Modo local: los datos se guardan solo en este dispositivo.";
  const needKid=!["Mi cuenta","Panel IPS","Mi bienestar","Aprender","Planes y módulos","Simulador"].includes(S.view);
  const titulo=S.view==="Mi día"?`🌈 Hola, ${esc(k?.nombre?.split(" ")[0]||"")}`:`${ICO[S.view]||""} ${S.view}`;
  const ini=S.view==="Inicio"&&k?`<div class="bienvenida"><div class="avatar">🧒</div><div><h1>${esc(k.nombre)}</h1><p>${esc(k.edad||"—")} años · ${esc(k.nivel)} ${esc(k.grado||"")}${k.colegio?" · "+esc(k.colegio):""}</p>
    <span class="inicio-seg">🗓️ En NeuroGuIA desde el ${fmtL(k.inicio)} · ${(()=>{const n=Math.max(1,Math.round((new Date(hoy()+"T12:00")-new Date(k.inicio+"T12:00"))/864e5)+1);return n+(n===1?" día":" días");})()} de seguimiento</span></div></div>`:"";
  main.innerHTML=(S.perfil?.tipo==="nino"?"":(notice||(!isTit()&&!esIps())?`<div class="notice noprint">${notice}${!isTit()&&!esIps()?` Está usando la app como <strong>${esc(perfilNombre())}</strong>.`:""}</div>`:"")+bannerCobro())+(needKid&&!k?(isTit()?vSinHijos():`<div class="panel empty">El titular aún no ha registrado hijos.</div>`):
   (S.view==="Inicio"?ini:`<h1>${titulo}</h1>`)+`<div id="view">${V[S.view]()}</div>`);
}
function vBienvenida(){
  return `<div class="panel" style="max-width:760px"><h1>Bienvenido a NeuroGuIA</h1>
  <p>Antes de empezar, registre sus datos de contacto y lea la autorización para el tratamiento de la información de su familia.</p>
  <form id="fBien"><div class="row"><div><label class="f" for="bA">Nombre del acudiente</label><input type="text" id="bA" required></div>
  <div><label class="f" for="bT">Teléfono de contacto</label><input type="text" id="bT"></div></div>
  <div class="adj" style="margin-top:1rem;font-size:.93rem"><strong>Autorización para el tratamiento de datos personales (Ley 1581 de 2012)</strong>
  <p style="margin-top:.5rem">Autorizo al responsable de NeuroGuIA para recolectar, almacenar y usar los datos que registre sobre mí y sobre mi hijo o hija, incluidos datos sensibles de salud, con el fin de prestarme los servicios de la aplicación: diario, medicamentos, recordatorios, evaluaciones y documentos de orientación.</p>
  <p>Mis datos solo se compartirán con Clínica Reina Elizabeth IPS cuando yo solicite atención y lo autorice en ese momento. No se venderán ni se entregarán a terceros.</p>
  <p>Sé que no estoy obligado a suministrar datos sensibles, que el tratamiento de datos de menores respeta su interés superior, y que puedo conocer, actualizar, rectificar y suprimir mis datos o revocar esta autorización en cualquier momento.</p></div>
  <label style="display:flex;gap:.5rem;margin-top:.6rem"><input type="checkbox" id="bC" required> He leído y acepto la autorización para el tratamiento de datos personales, incluidos datos sensibles de salud.</label>
  <button class="btn" style="margin-top:1rem">Continuar</button></form></div>`;
}
function vSinHijos(){
  return `<div class="bienvenida"><div class="avatar">👋</div><div><h1>Bienvenido, ${esc((S.cuenta?.acudiente||"").split(" ")[0])}</h1><p>El primer paso es registrar a su hijo o hija.</p></div></div>
  <div class="panel c2" style="max-width:680px"><h2><span class="ic">🧒</span>Empecemos</h2><p>Con su hijo registrado podrá usar el diario, el plan de crisis, los medicamentos con alarma, los recordatorios y la evaluación mensual. La fecha de hoy quedará como inicio del seguimiento.</p>
  <div class="acciones"><button class="btn" id="addKid2">＋ Agregar hijo o hija</button><button class="btn sec" id="demo">Ver un ejemplo</button></div>
  <p class="muted" style="font-size:.9rem;margin-top:.8rem">"Ver un ejemplo" crea a Samuel, un niño ficticio con datos de muestra, para recorrer la app.</p></div>`;
}
function vCuenta(){
  const c=S.cuenta||{},lim=tieneMod("cuid")?8:3,LC=SRV?(S.cuidSrv||[]).filter(x=>x.rol!=="titular").map(x=>({id:x.id,nombre:x.nombre,parentesco:x.parentesco+(x.activo?"":" · invitación enviada"),correo:x.correo})):(c.cuidadores||[]),nc=LC.length;
  return `<div class="panel borde-azul"><h2><span class="ic">👤</span>Datos del acudiente</h2><form id="fCta"><div class="row"><div><label class="f" for="cA">Nombre del acudiente</label><input type="text" id="cA" value="${esc(c.acudiente)}" required></div>
   <div><label class="f" for="cT">Teléfono de contacto</label><input type="text" id="cT" value="${esc(c.telefono)}"></div></div>
   <p class="muted" style="font-size:.9rem;margin-top:.6rem">Correo de ingreso: <strong>${esc(c.correo||SES?.usuario?.correo||"—")}</strong></p><div class="acciones"><button class="btn">Guardar datos</button></div></form></div>
  <div class="panel c1"><h2><span class="ic">🧒</span>Hijos registrados</h2><p class="muted">Una sola suscripción por familia, con hijos ilimitados. La fecha de inicio es el día desde el que se cuenta el seguimiento.</p>
   ${S.kids.map(k=>`<form class="adj" data-kidedit="${k.id}"><div class="row"><div><label class="f">Nombre</label><input type="text" name="nombre" value="${esc(k.nombre)}" required></div><div style="flex:0 1 110px"><label class="f">Edad</label><input type="number" name="edad" min="1" max="30" value="${esc(k.edad)}"></div>
    <div><label class="f">Nivel</label><select name="nivel">${["Preescolar","Primaria","Bachillerato","No escolarizado"].map(n=>`<option ${k.nivel===n?"selected":""}>${n}</option>`).join("")}</select></div></div>
    <div class="row" style="margin-top:.5rem"><div style="flex:0 1 120px"><label class="f">Grado</label><input type="text" name="grado" value="${esc(k.grado)}"></div><div><label class="f">Colegio</label><input type="text" name="colegio" value="${esc(k.colegio)}"></div><div><label class="f">Inicio del seguimiento</label><input type="date" name="inicio" value="${esc(k.inicio)}" max="${hoy()}"></div></div>
    <div class="row" style="margin-top:.5rem"><div style="flex:0 1 150px"><label class="f">Documento</label><select name="tipoDoc">${["Registro civil","Tarjeta de identidad","Cédula","PEP / PPT","Otro"].map(n=>`<option ${k.tipoDoc===n?"selected":""}>${n}</option>`).join("")}</select></div><div><label class="f">Número</label><input type="text" name="documento" value="${esc(k.documento||"")}"></div><div><label class="f">Fecha de nacimiento</label><input type="date" name="fechaNac" value="${esc(k.fechaNac||"")}" max="${hoy()}"></div></div>
    <div class="row" style="margin-top:.5rem"><div><label class="f">Diagnóstico conocido</label><input type="text" name="diagnostico" list="dxLista" value="${esc(k.diagnostico||"")}"></div><div><label class="f">EPS</label><input type="text" name="eps" value="${esc(k.eps||"")}"></div></div>
    <div class="row" style="margin-top:.5rem"><div><label class="f">Alergias</label><input type="text" name="alergias" value="${esc(k.alergias||"")}"></div><div><label class="f">Médico tratante</label><input type="text" name="medico" value="${esc(k.medico||"")}"></div></div>
    <label class="f" style="margin-top:.5rem">Terapias actuales y frecuencia</label><input type="text" name="terapias" value="${esc(k.terapias||"")}">
    <div class="acciones"><button class="btn">Guardar cambios de ${esc(k.nombre.split(" ")[0])}</button>${k.archivado?`<button type="button" class="btn sec" data-desarch="${k.id}">Reactivar</button>`:`<button type="button" class="btn peligro" data-arch="${k.id}">Archivar</button>`}</div>${k.archivado?`<p class="muted" style="font-size:.88rem">Archivado el ${fmtL(k.archivado.fecha)}: ${esc(k.archivado.motivo)}. Su historia se conserva.</p>`:""}</form>`).join("")||`<p class="empty">Aún no hay hijos registrados.</p>`}
   <div class="acciones"><button class="btn sec" id="addKid3">＋ Agregar hijo o hija</button></div></div>
  ${SRV&&!S.demo&&SES?.usuario?.rol==="titular"?(()=>{const T=(S.cuidSrv||[]).filter(x=>x.rol==="titular");return `<div class="panel c3"><h2><span class="ic">👨‍👩‍👧</span>Segundo titular (el otro padre o representante legal)</h2><p class="muted">Tiene los mismos derechos que usted: ve y maneja toda la cuenta. Útil cuando ambos padres cuidan al niño, también si viven separados.</p>
   ${T.length?T.map(x=>`<p>✅ <strong>${esc(x.nombre||x.correo)}</strong> (${esc(x.parentesco||"")}) · ${esc(x.correo)} ${x.activo?"":`<span class="badge">invitación enviada</span>`}</p>`).join(""):`<form id="fCotit"><div class="row"><div><label class="f" for="ctN">Nombre</label><input type="text" id="ctN" required></div><div><label class="f" for="ctC">Correo</label><input type="email" id="ctC" required></div><div><label class="f" for="ctP">Parentesco</label><select id="ctP"><option>Padre</option><option>Madre</option><option>Representante legal</option></select></div></div>
   <label class="check" style="margin-top:.5rem"><input type="checkbox" id="ctOk" required><span>Confirmo que esta persona es padre, madre o representante legal del niño, niña o adolescente.</span></label><div class="acciones"><button class="btn">Invitar segundo titular</button></div></form>`}</div>`;})():""}
  <div class="panel c2"><h2><span class="ic">👵</span>Cuidadores de la familia</h2><p class="muted">Abuelos, niñera, el otro padre o un terapeuta en casa. Ven el plan de crisis, la rutina y los medicamentos del día, y registran lo que pasa en su turno. No ven evaluaciones, estudios, documentos ni la cuenta.</p>
   <p><strong>${nc} de ${lim}</strong> cuidadores ${tieneMod("cuid")?"":`· <button class="enlace" data-view="Planes y módulos">¿Necesita más? Módulo "Más cuidadores"</button>`}</p>
   ${nc?`<table>${LC.map(x=>`<tr><td>${esc(x.nombre)}${x.correo?`<br><span class="muted" style="font-size:.85rem">${esc(x.correo)}</span>`:""}</td><td>${esc(x.parentesco)}</td><td><button class="btn peligro small" data-cuidel="${x.id}">Quitar</button></td></tr>`).join("")}</table>`:""}
   ${nc<lim?`<form id="fCuid" class="row" style="align-items:end;margin-top:.8rem"><div><label class="f" for="cuN">Nombre</label><input type="text" id="cuN" required></div>
   ${SRV?`<div><label class="f" for="cuC">Correo del cuidador</label><input type="email" id="cuC" required></div>`:""}
   <div><label class="f" for="cuP">Parentesco o rol</label><select id="cuP"><option>Abuela o abuelo</option><option>Padre o madre</option><option>Niñera</option><option>Tío o tía</option><option>Hermano o hermana</option><option>Terapeuta en casa</option><option>Otro</option></select></div>
   <div><button class="btn">Agregar cuidador</button></div></form>`:""}
   <p class="muted" style="font-size:.88rem;margin-top:.6rem">${SRV?"Cada cuidador recibe un correo para crear su propia contraseña y entra con su correo. Si lo quita, deja de poder entrar de inmediato.":"En esta versión de prueba, los cuidadores usan la app en el mismo dispositivo eligiendo su nombre arriba en \"Quién usa la app\". En la versión publicada cada uno tendrá su propio usuario y contraseña."}</p>
   <form id="fPin" class="row" style="align-items:end;margin-top:.8rem"><div><label class="f" for="pinN">Clave de 4 números para salir de la "Vista del niño" ${c.pin?"(ya tiene una; escriba otra para cambiarla)":""}</label><input type="password" id="pinN" inputmode="numeric" maxlength="4" pattern="[0-9]{4}"></div><div><button class="btn sec">Guardar clave</button></div></form></div>
  ${SRV&&!S.demo&&SES?.usuario?.rol==="titular"?(esEgresado()?`<div class="panel c3"><h2><span class="ic">🎓</span>Beneficio de egresado POLIANDES</h2><p>Su código ya está activado: tiene el plan ${esc(S.cuenta?.plan||"Premium")} gratis hasta el <strong>${fmtL(S.cuenta?.pagadoHasta)}</strong>. Cuando termine, renueva con <strong>60 % de descuento</strong>${PLAY?"":" en la mensualidad o en el pago anual"}.</p></div>`:`<div class="panel c3"><h2><span class="ic">🎓</span>¿Tiene un código de beneficio?</h2><p class="muted">Si es egresado de POLIANDES (Técnico en Atención a la Primera Infancia), copie aquí el código de su portal de egresado (empieza por NEU6). Recibe 6 meses del plan Premium gratis al instante.</p><div class="row" style="align-items:end"><div><label class="f" for="bnf1">Código de beneficio</label><input type="text" id="bnf1" placeholder="NEU6-XXXXXXXX-XXXXXXXXXXXX" autocomplete="off" style="text-transform:uppercase"></div><div><button class="btn" id="bnfBtn">Activar</button></div></div></div>`):""}
  ${panelRecomendar()}<div class="panel"><h2><span class="ic">🛒</span>Plan y módulos</h2><p>Plan actual: <strong>${esc(c.plan||"Básico")}</strong> (${(PLANES.find(p=>p.n===c.plan)||PLANES[0]).precio} al mes o ${money((PLANES.find(p=>p.n===c.plan)||PLANES[0]).a)} al año)${c.ciclo==="anual"?" · <strong>pago anual</strong>":""}.</p>
   ${(()=>{const e=estadoCuenta();return `<p>Estado: <strong>${e.t==="prueba"?`En prueba gratis: ${e.dias} ${e.dias===1?"día":"días"} (hasta el ${fmtL(e.hasta)})`:e.t==="activa"?(e.interna?"Activa (cuenta interna de SkyNet Genesis)":`Activa, pagada hasta el ${fmtL(e.hasta)}`):e.t==="pendiente"?`Pago pendiente: se cierra el ${fmtL(e.cierra)}`:e.t==="demo"?"Demostración":"Cerrada por pago"}</strong></p>`;})()}
   <p class="muted" style="font-size:.9rem">Puede pagar mes a mes o un año completo en un solo pago. Mensual: si un mes no se paga, la cuenta se cierra el día 5 del mes siguiente. Anual: si no se renueva, se cierra el mismo día en que vence. Al pagar se abre de inmediato, sin multas.${SRV?"":" Versión de prueba: el pago se simula hasta conectar Bold."}</p>
   ${textoPlay()}<div class="acciones">${S.demo||playVig()?"":`<button class="btn" id="pagarMes">Pagar mensualidad</button><button class="btn sec" data-anual="${esc(c.plan||"Básico")}">Pagar 1 año</button>`}<button class="btn sec" data-view="Planes y módulos">Ver planes y módulos</button></div></div>
  <div class="panel"><h2><span class="ic">🔐</span>Seguridad</h2>${S.demo?`<p class="muted">En la demostración no se cambia la contraseña.</p>`:`<form id="fClave"><label class="f" for="caA">Contraseña actual</label>${ojo("caA")}
   <label class="f" for="caN" style="margin-top:.6rem">Contraseña nueva (mínimo 10 caracteres)</label>${ojo("caN","","new-password")}<label class="f" for="caN2" style="margin-top:.6rem">Escríbala otra vez</label>${ojo("caN2","","new-password")}
   <div class="acciones"><button class="btn">Cambiar contraseña</button><button type="button" class="btn peligro" id="btnSalir2">Cerrar sesión</button></div></form>`}</div>
  <div class="panel"><h2><span class="ic">🛡️</span>Datos y privacidad</h2><p>Autorización aceptada el ${c.consent?fmtL(c.consent.fecha):"—"} (versión ${esc(c.consent?.version||"")}).</p>
   <p class="muted">${SRV?"Sus registros se guardan cifrados en el servidor de NeuroGuIA. Los ven usted y los cuidadores que usted invite. La IPS solo recibe lo que usted comparte al pedir atención.":S.mode==="nube"?"Sus registros son privados: solo usted los ve. La IPS únicamente recibe lo que usted comparte al pedir atención.":"Sus registros se guardan solo en este dispositivo."}</p>
   ${panelAccesibilidad()}
   <p><a href="#privacidad" data-legal="politica">Política de tratamiento de datos</a> · <a href="#terminos" data-legal="terminos">Términos y condiciones</a></p>
   ${SRV&&!S.demo&&SES?.usuario?.rol==="titular"?`<div class="acciones"><button class="btn sec" id="misDatos">Descargar todos mis datos</button><button class="btn peligro" id="elimCuenta">Eliminar mi cuenta y todos los datos</button></div>
   <p class="muted" style="font-size:.85rem">Consultas y reclamos sobre sus datos: soporte@skynetgenesis.com. Respondemos consultas en máximo 10 días hábiles y reclamos en máximo 15.</p>`:""}
   ${S.demo||SRV?"":`<button class="btn sec" id="demo">Cargar hijo de ejemplo</button>`}</div>`;
}
function vPanel(){
  if(S.panelPac)return vPaciente();
  const tabs=`<div class="chips" style="margin-bottom:1rem">${["Solicitudes","Pacientes","Agenda"].map(t=>`<button class="btn ${S.panelTab===t?"":"sec"} small" data-ptab="${t}">${t}</button>`).join("")}</div>`;
  if(S.panelTab==="Agenda")return tabs+vAgendaIPS();
  if(S.panelTab==="Pacientes"){
    const P=[];S.ipsAll.forEach(f=>Object.values(f.pacientes||{}).forEach(p=>P.push({f,p})));
    return tabs+`<div class="panel"><h2>Pacientes con historia compartida</h2>${P.length?`<div class="tablewrap"><table><tr><th>Paciente y alertas</th><th>Acudiente</th><th>Plan</th><th>Actualizado</th><th></th></tr>${P.sort((x,y)=>alertas(y.p).length-alertas(x.p).length).map(({f,p})=>`<tr><td>${esc(p.nombre)}<br><span class="muted">${esc(p.edad)} años · ${esc(p.nivel)}</span><br>${alertas(p).map(a=>`<span class="badge">${esc(a)}</span>`).join("")}</td><td>${esc(f.acudiente||"")}<br><span class="muted">${esc(f.telefono||"")}</span></td><td>${esc(f.plan||"")}</td><td>${p.actualizado?fmt(p.actualizado.slice(0,10)):""}</td><td><button class="btn small" data-pac="${esc(f.id)}|${esc(p.id)}">Abrir historia</button></td></tr>`).join("")}</table></div>`:`<p class="empty">Ninguna familia ha compartido todavía la historia de sus hijos.</p>`}</div>`;
  }
  const rows=[];S.ipsAll.forEach(f=>(f.solicitudes||[]).forEach(s=>rows.push({f,s,st:(S.estadosAll[f.id]||{})[s.id]})));
  rows.sort((a,b)=>(b.s.momento||b.s.fecha).localeCompare(a.s.momento||a.s.fecha));
  const pend=rows.filter(r=>!r.st?.estado||r.st.estado==="Enviada").length;
  return tabs+(SRV&&!S.demo&&SES?.usuario?.rol==="ips"?panelManuales():"")+`<div class="panel"><h2>Solicitudes de atención</h2><p class="muted">Solo el equipo de la IPS ve este panel. ${pend} por confirmar.</p>
  ${rows.length?`<div class="tablewrap"><table><tr><th>Fecha</th><th>Acudiente</th><th>Paciente</th><th>Servicio</th><th>Motivo</th><th>Estado y nota</th></tr>${rows.map(({f,s,st})=>`<tr>
   <td>${fmt(s.fecha)}</td><td>${esc(f.acudiente||"Sin nombre")}<br><span class="muted">${esc(f.telefono||"")}</span></td>
   <td>${esc(s.hijo)}${s.edad?` (${esc(s.edad)} años)`:""}${f.pacientes?.[s.kidId]?`<br><button class="btn sec small" data-pac="${esc(f.id)}|${esc(s.kidId)}">Abrir historia</button>`:""}</td>
   <td>${esc(s.esp)}<br><span class="muted">${esc(s.mod)} · ${s.incluida?"<strong>Incluida en Premium Plus</strong>":"Particular"}</span></td><td>${esc(s.mot)}</td>
   <td><select data-estado="${esc(f.id)}|${esc(s.id)}" aria-label="Estado">${ESTADOS.map(o=>`<option ${o===(st?.estado||"Enviada")?"selected":""}>${o}</option>`).join("")}</select>
   <input type="text" data-nota="${esc(f.id)}|${esc(s.id)}" value="${esc(st?.nota||"")}" placeholder="Nota para la familia (fecha y hora de la cita)" style="margin-top:.4rem"></td></tr>`).join("")}</table></div>`:`<p class="empty">No hay solicitudes todavía.</p>`}</div>`;
}
function vPaciente(){
  const {fid,kidId}=S.panelPac,f=S.ipsAll.find(x=>x.id===fid),p=f?.pacientes?.[kidId];
  if(!p)return `<div class="panel"><p>La familia dejó de compartir esta historia.</p><button class="btn sec" id="backPanel">Volver</button></div>`;
  const D=doms(p),ev=(p.evals||[]).slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)),dia=p.diario||[];
  const cr=dia.filter(d=>d.crisis&&d.fecha>=new Date(Date.now()-30*864e5).toISOString().slice(0,10)).length;
  return `<button class="btn sec small" id="backPanel">← Volver al panel</button>
  <div class="panel" style="margin-top:1rem"><h2>${esc(p.nombre)}</h2><p>${esc(p.edad)} años · ${esc(p.nivel)} ${esc(p.grado)}${p.colegio?" · "+esc(p.colegio):""}<br>Acudiente: ${esc(f.acudiente)} · ${esc(f.telefono)} · Plan ${esc(f.plan||"")}</p>
   <p class="muted" style="font-size:.9rem">Información registrada por la familia, actualizada el ${fmt(p.actualizado.slice(0,10))}.</p></div>
  ${(()=>{const s=p.stats||{},q=p.prev||{},A=alertas(p),u=(S.evolAdmin||[]).slice().sort((a,b)=>b.fecha.localeCompare(a.fecha))[0],e2=ev.slice(-2);
    return `<div class="panel" style="border-left:4px solid var(--accent)"><h2>Resumen pre-consulta (últimos 30 días)</h2>
    ${A.length?`<p>${A.map(a=>`<span class="badge">${esc(a)}</span>`).join("")}</p>`:`<p class="muted">Sin alertas.</p>`}
    <ul><li>Crisis: <strong>${s.crisis??0}</strong> (periodo anterior: ${q.crisis??0})${s.trig?.length?`. Desencadenante más frecuente: ${esc(s.trig[0][0])}`:""}${s.ayuda?.length?`. Lo que más ayuda: ${esc(s.ayuda[0][0])}`:""}.</li>
    <li>Sueño promedio: ${s.sueNo??"—"} h en días sin crisis, ${s.sueCr??"—"} h en días con crisis.</li>
    <li>Medicamentos administrados: ${s.adh===null||s.adh===undefined?"sin dosis registradas en el periodo":s.adh+"% de las dosis"}.</li>
    <li>Evaluación de los padres: ${e2.length?e2.map(e=>`${mesTxt(e.fecha)} ${sumT(totOf(e))}/120`).join(" → "):"no realizada"}.</li>
    <li>Logros registrados: ${s.logros?.length||0}. Último registro del diario: ${s.ultimo?fmt(s.ultimo):"ninguno"}.</li>
    ${u?`<li>Plan de la última evolución (${fmt(u.fecha)}): ${esc(u.plan||"—")}</li>`:""}</ul>
    ${p.preguntas?`<h3>Preguntas de la familia para la consulta</h3><p>${esc(p.preguntas)}</p>`:""}</div>`;})()}
  <div class="panel"><h2>Nueva evolución</h2><p class="muted" style="font-size:.9rem">Esta nota es un apoyo para la familia y el equipo. La atención debe registrarse también en la historia clínica oficial de la IPS.</p><form id="fEvo">
   <div class="row"><div><label class="f" for="eF">Fecha</label><input type="date" id="eF" value="${hoy()}"></div>
   <div><label class="f" for="eE">Especialidad</label><select id="eE">${ESPEC.map(x=>`<option>${x}</option>`).join("")}</select></div>
   <div><label class="f" for="eTi">Tipo</label><select id="eTi"><option>Consulta particular</option><option>Interconsulta</option><option>Control</option></select></div></div>
   <div class="row" style="margin-top:.6rem"><div><label class="f" for="eP">Profesional</label><input type="text" id="eP" required placeholder="Nombre completo"></div><div><label class="f" for="eRg">Registro profesional</label><input type="text" id="eRg" placeholder="Número de registro (ReTHUS / tarjeta)"></div></div>
   <label class="f" for="eM" style="margin-top:.6rem">Motivo de consulta</label><textarea id="eM"></textarea>
   <label class="f" for="eH" style="margin-top:.6rem">Evolución y hallazgos</label><textarea id="eH" required></textarea>
   <label class="f" for="eA" style="margin-top:.6rem">Análisis e impresión diagnóstica</label><textarea id="eA"></textarea>
   <label class="f" for="ePl" style="margin-top:.6rem">Plan (estudios, terapias, medicamentos, remisiones)</label><textarea id="ePl"></textarea>
   <label class="f" for="eR" style="margin-top:.6rem">Recomendaciones para la familia (las verá en la app)</label><textarea id="eR"></textarea>
   <label class="f" for="eMt" style="margin-top:.6rem">Metas propuestas para la familia (una por línea)</label><textarea id="eMt" placeholder="Ej. Usar la agenda visual todas las mañanas"></textarea>
   <div class="row" style="margin-top:.6rem"><div style="flex:0 1 220px"><label class="f" for="eX">Próximo control</label><input type="date" id="eX"></div></div>
   <button class="btn" style="margin-top:.8rem">Guardar evolución</button></form></div>
  <div class="panel"><h2>Evoluciones anteriores</h2>${S.evolAdmin===null?`<p class="muted">Cargando…</p>`:S.evolAdmin===false?`<p class="muted">No se pudieron cargar. Vuelva a abrir al paciente.</p>`:evolHTML(S.evolAdmin,kidId,p.nombre)}</div>
  <div class="panel"><h2>Evaluaciones de los padres</h2>${progresoHTML(ev,D)}</div>
  <div class="panel"><h2>Estudios y resultados</h2>${(p.resultados||[]).length?p.resultados.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(r=>`<div class="adj"><strong>${esc(r.nombre)}</strong> <span class="muted">${fmt(r.fecha)} · ${esc(r.tipo)}${r.lugar?" · "+esc(r.lugar):""}</span>${r.resultado?`<p style="margin:.3rem 0 0">${esc(r.resultado)}</p>`:""}${r.conclusion?`<p style="margin:.3rem 0 0"><em>${esc(r.conclusion)}</em></p>`:""}</div>`).join(""):`<p class="empty">Sin resultados registrados.</p>`}</div>
  <div class="panel"><h2>Medicamentos</h2>${(p.meds||[]).length?`<ul>${p.meds.map(m=>`<li>${esc(m.nombre)} ${esc(m.dosis)} (${m.horas.map(esc).join(", ")})${m.activo?"":" — suspendido"}</li>`).join("")}</ul>`:`<p class="muted">Ninguno registrado.</p>`}
   ${(p.efectos||[]).length?`<h3>Efectos observados por la familia</h3><ul>${p.efectos.map(e=>`<li>${fmt(e.fecha)}: ${esc(e.t)}</li>`).join("")}</ul>`:""}</div>
  <div class="panel"><h2>Diario</h2><p>${cr} crisis en los últimos 30 días · ${dia.length} registros recientes.</p>
   ${dia.length?`<div class="tablewrap"><table><tr><th>Fecha</th><th>Estado</th><th>Sueño</th><th>Detalle</th></tr>${dia.slice(0,15).map(d=>`<tr><td>${fmt(d.fecha)}</td><td>${esc(d.animo)}</td><td>${esc(d.sueno)}</td><td>${d.crisis?`Crisis. Antes: ${esc(d.a)}. Ayudó: ${esc(d.c)}`:esc(d.logro||"")}</td></tr>`).join("")}</table></div>`:""}</div>`;
}
function vInicio(){
  const k=kid(),d=dosisHoy(k),r=recsHoy(k);
  const pend=d.filter(x=>!k.tomas[x.key]).length;
  const t=totals(k),prio=Object.keys(t).filter(x=>t[x]>=10),s7=statsOf(k,7);
  const ev=S.evol[k.id]||[],u=ev[ev.length-1],bien=S.cuenta?.bienestar2||[],ub=bien[bien.length-1];
  const tit=isTit();
  return (tit?bloqueInicioExtra(k):"")+`<div class="panel"><h2><span class="ic">✨</span>¿Cómo va el día?</h2><p class="muted" style="margin-bottom:.7rem">Registre con un toque. Lo que anote aquí queda en el Diario y alimenta las estadísticas.</p>
   <div class="quick">${[["😊","Buen día","bien"],["😐","Día regular","regular"],["😣","Día difícil","dificil"],["⚡","Crisis","crisis"],["😴","Durmió mal","sueno"],["⭐","Un logro","logro"]].map(q=>`<button data-quick="${q[2]}"><span>${q[0]}</span>${q[1]}</button>`).join("")}</div></div>
  <div class="stat">
    <div data-ir="Medicamentos" role="button" tabindex="0" style="cursor:pointer"><strong>${pend}</strong>dosis pendientes hoy</div>
    <div data-ir="Recordatorios" role="button" tabindex="0" style="cursor:pointer"><strong>${r.filter(x=>!(x.hechos||[]).includes(hoy())).length}</strong>recordatorios de hoy</div>
    <div data-ir="Diario" role="button" tabindex="0" style="cursor:pointer"><strong>${s7.crisis}</strong>crisis en los últimos 7 días</div>
    <div data-ir="${isTit()?"Estadísticas":"Diario"}" role="button" tabindex="0" style="cursor:pointer"><strong>${k.estrellas||0} ⭐</strong>estrellas ganadas</div></div>
  <div class="panel c1" style="margin-top:1rem"><h2><span class="ic">📅</span>Hoy, ${fmtL(hoy())}</h2>
    ${d.length||r.length?`${d.map(x=>`<label class="check ${k.tomas[x.key]?"done":""}"><input type="checkbox" data-toma="${x.key}" ${k.tomas[x.key]?"checked":""}><span>${esc(x.h)} · ${esc(x.m.nombre)} ${esc(x.m.dosis)}</span></label>`).join("")}
    ${r.map(x=>{const hecho=(x.hechos||[]).includes(hoy()),falta=(x.faltas||[]).includes(hoy()),ter=/Terapia|Cita/.test(x.tipo);return `<label class="check ${hecho||falta?"done":""}"><input type="checkbox" data-rec="${x.id}" ${hecho?"checked":""} ${falta?"disabled":""}><span>${esc(x.hora)} · ${esc(x.titulo)} <span class="muted">(${esc(x.tipo)})</span>${ter?(falta?` <span class="badge">No asistió</span>`:hecho?` <span class="lvl b">Asistió</span>`:` <button type="button" class="btn sec small" data-falta="${x.id}">No asistió</button>`):""}</span></label>`}).join("")}`:`<p class="muted">No hay medicamentos ni recordatorios para hoy.</p>`}
  </div>
  ${s7.logros.length?`<div class="panel c2"><h2><span class="ic">⭐</span>Logros de la semana</h2><ul>${s7.logros.slice(-5).reverse().map(l=>`<li>${fmtC(l.fecha)}: ${esc(l.t)}</li>`).join("")}</ul></div>`:""}
  ${tit&&u?`<div class="panel borde"><h2><span class="ic">🩺</span>Última nota de la IPS</h2><p><strong>${fmt(u.fecha)} · ${esc(u.especialidad)}</strong> — ${esc(u.profesional)}</p>${u.recomendaciones?`<p>${esc(u.recomendaciones)}</p>`:""}<button class="btn sec small" data-view="Solicite ayuda médica">Ver seguimiento</button></div>`:""}
  ${tit&&menu().includes("Evaluación")?`<div class="panel borde-azul"><h2><span class="ic">🌼</span>Evaluación mensual</h2>${!k.eval||!(proxEval(k)>hoy())?`<p><strong>${k.eval?"Ya es momento de la evaluación de este mes.":"Haga la primera evaluación para recibir orientaciones."}</strong></p><button class="btn" data-view="Evaluación">Hacer la evaluación</button>`:`<p>Última evaluación: ${fmt(k.eval.fecha)}. ${prio.length?`Áreas que requieren más apoyo: ${prio.map(x=>doms(k)[x].n.toLowerCase()).join(", ")}.`:"No hay áreas con dificultad alta."} Próxima: ${fmt(proxEval(k))}.</p>`}</div>`:""}
  ${tit&&(!ub||ub.fecha.slice(0,7)!==hoy().slice(0,7))?`<div class="panel c2"><h2><span class="ic">💚</span>¿Y usted cómo está?</h2><p>Cuidar también cansa. Responda unas preguntas cortas sobre su bienestar este mes.</p><button class="btn sec" data-view="Mi bienestar">Responder</button></div>`:""}
  ${!tit?`<div class="panel"><h2>Si se presenta una crisis</h2><p>Revise el plan de crisis: qué lo calma, qué evitar y a quién llamar.</p><button class="btn" data-view="Plan de crisis">Ver plan de crisis</button></div>`:""}${tit?panelRecomendar():""}`;
}
function vCrisis(){
  const k=kid(),c=k.crisisPlan,tit=isTit(),meds=k.meds.filter(m=>m.activo);
  const card=`<div class="crisis-card"><h2 style="margin:0">Plan de crisis de ${esc(k.nombre)}</h2>
   ${[["Señales de que se acerca una crisis",c.senales],["Qué lo calma",c.calma],["Qué evitar",c.evitar],["Qué hacer, paso a paso",c.pasos],["Información médica importante",c.medico]].map(([t,x])=>`<h3>${t}</h3><p>${x?esc(x).replace(/\n/g,"<br>"):`<span class="muted">Sin completar.</span>`}</p>`).join("")}
   ${meds.length?`<h3>Medicamentos actuales</h3><ul>${meds.map(m=>`<li>${esc(m.nombre)} ${esc(m.dosis)} (${m.horas.map(esc).join(", ")})</li>`).join("")}</ul>`:""}
   <h3>A quién llamar</h3><ul>${c.contactos.filter(x=>x.n||x.t).map(x=>`<li>${esc(x.n)}: <a href="tel:${esc(x.t.replace(/\s/g,""))}">${esc(x.t)}</a></li>`).join("")}<li>Clínica Reina Elizabeth IPS (citas y orientación, WhatsApp): <a href="tel:+573128886611">312 888 6611</a></li><li>Línea de emergencias: <a href="tel:123">123</a></li></ul>
   <div class="row noprint" style="margin-top:1rem"><div ><button class="btn wa" data-urg="1">Emergencias</button> <button class="btn sec" id="pdfCrisis">Descargar tarjeta en PDF</button></div></div></div>`;
  if(!tit)return card;
  return card+`<div class="panel" style="margin-top:1rem"><h2>Editar el plan</h2><p class="muted">Escríbalo con palabras sencillas: lo leerán abuelos, niñeras y otros cuidadores en un momento de tensión.</p><form id="fCrisis">
   ${[["cpS","senales","Señales de que se acerca una crisis","Ej. se tapa los oídos, repite frases, se aísla"],["cpC","calma","Qué lo calma","Ej. su manta azul, música suave, presión fuerte en los hombros"],["cpE","evitar","Qué evitar","Ej. gritar, tocarlo sin avisar, muchas personas alrededor"],["cpP","pasos","Qué hacer, paso a paso","1. Bajar la voz y el ruido\n2. Llevarlo al lugar tranquilo\n3. ..."],["cpM","medico","Información médica importante","Ej. diagnóstico, alergias, convulsiones"]].map(([id,key,lab,ph])=>`<label class="f" for="${id}" style="margin-top:.6rem">${lab}</label><textarea id="${id}" placeholder="${ph}">${esc(c[key])}</textarea>`).join("")}
   <h3 style="margin-top:1rem">Contactos</h3>${c.contactos.map((x,i)=>`<div class="row"><div><label class="f" for="cpN${i}">Nombre</label><input type="text" id="cpN${i}" value="${esc(x.n)}"></div><div><label class="f" for="cpT${i}">Teléfono</label><input type="text" id="cpT${i}" value="${esc(x.t)}"></div></div>`).join("")}
   <button class="btn" style="margin-top:1rem">Guardar plan de crisis</button></form></div>`;
}
function vStats(){
  const k=kid(),D=S.statDias||30,s=statsOf(k,D),p=statsOf(k,D,D),dif=s.crisis-p.crisis;
  return `<div class="chips noprint" style="margin-bottom:1rem">${[30,90].map(n=>`<button class="btn ${D===n?"":"sec"} small" data-sdias="${n}">Últimos ${n} días</button>`).join("")}</div>
  <div class="stat"><div><strong>${s.dias}</strong>días con registro</div>
   <div><strong>${s.crisis}</strong>crisis<br><span style="font-size:.85rem">${dif<0?`<span style="color:var(--ok)">▼ ${-dif} menos</span>`:dif>0?`<span style="color:var(--high)">▲ ${dif} más</span>`:"Igual"} que el periodo anterior</span></div>
   <div><strong>${s.adh===null?"—":s.adh+"%"}</strong>de dosis administradas</div><div><strong>${s.logros.length}</strong>${s.logros.length===1?"logro registrado":"logros registrados"}</div></div>
  <div class="panel" style="margin-top:1rem"><h2>Crisis por semana</h2>${s.crisis?barras(s.semanas):`<p class="muted">Sin crisis registradas en este periodo.</p>`}</div>
  <div class="row"><div class="panel"><h2>Sueño y crisis</h2><p>Sueño promedio en días con crisis: <strong>${s.sueCr??"—"} h</strong><br>Sueño promedio en días sin crisis: <strong>${s.sueNo??"—"} h</strong></p>
   ${s.sueCr!==null&&s.sueNo!==null&&s.sueCr<s.sueNo-.5?`<p>Su hijo duerme menos los días en que tiene crisis. Cuidar el horario de sueño puede ayudar.</p>`:""}</div>
   <div class="panel"><h2>Crisis por día de la semana</h2>${barras(["Dom","Lun","Mar","Mié","Jue","Vie","Sáb"].map((l,i)=>({label:l,n:s.dow[i]})),"var(--accent)")}</div></div>
  <div class="row"><div class="panel"><h2>Qué desencadena las crisis</h2>${listaTop(s.trig)}</div><div class="panel"><h2>Qué le ayuda a calmarse</h2>${listaTop(s.ayuda)}</div></div>
  <div class="row"><div class="panel"><h2>Estado de ánimo</h2>${Object.keys(s.animo).length?barras(Object.entries(s.animo).map(([l,n])=>({label:l.split(" ")[0],n})),"var(--wa)"):`<p class="muted">Sin datos.</p>`}</div>
   <div class="panel"><h2>Logros ⭐</h2>${s.logros.length?`<ul>${s.logros.slice().reverse().map(l=>`<li>${fmtC(l.fecha)}: ${esc(l.t)}</li>`).join("")}</ul>`:`<p class="muted">Registre los logros: celebrarlos también es parte del tratamiento.</p>`}</div></div>
  <div class="panel noprint"><button class="btn" id="pdfInforme">Descargar informe mensual en PDF</button></div>`;
}
function puntBien(sc){let carga=0,fort=0,nf=0,nc=0;BIEN_ITEMS.forEach((it,i)=>{const v=+sc[i]||0;if(it[1]<0){carga+=v;nc++;}else{carga+=3-v;fort+=v;nf++;}});return {carga:Math.round(carga/((nc+nf)*3)*100),fort:Math.round(fort/(nf*3)*100)};}
function vBien(){
  const B=S.cuenta.bienestar2||[],u=B[B.length-1];
  let res="";
  if(u){const r=puntBien(u.sc),crit=BIEN_ITEMS.findIndex(x=>x[2]==="crit");
    const msg=r.carga<=33?["Su carga es manejable. Siga cuidando sus espacios de descanso.","b"]:r.carga<=60?["Está cargando mucho. Comparta turnos de cuidado, pida apoyo y reserve un tiempo para usted cada semana.","m"]:["Su carga es alta. Le recomendamos hablar con un profesional; la orientación familiar de la IPS puede ayudarle.","a"];
    let off=0;const bloques=BIEN.map(([t,items])=>{const vals=items.map((it,j)=>({it,v:+u.sc[off+j]||0}));off+=items.length;const pos=vals.filter(x=>x.it[1]>0),neg=vals.filter(x=>x.it[1]<0);
      const bien=Math.round((pos.reduce((a,x)=>a+x.v,0)+neg.reduce((a,x)=>a+3-x.v,0))/(vals.length*3)*100);
      return `<div class="bloque-b"><h3>${t}</h3><div class="barra-b"><i style="width:${bien}%;background:${bien>=67?"#1866B0":bien>=40?"#1866B0":"#C0392B"}"></i></div><span class="muted" style="font-size:.85rem">${bien}% de bienestar en este aspecto</span></div>`;}).join("");
    res=`<div class="panel c1"><h2><span class="ic">💚</span>Resultado del ${fmtL(u.fecha)}</h2>
     <div class="stat"><div><strong>${r.fort}%</strong>sus fortalezas</div><div><strong>${r.carga}%</strong>su nivel de carga</div></div>
     <p style="margin-top:.8rem"><span class="lvl ${msg[1]}">${msg[1]==="b"?"Bien":msg[1]==="m"?"Atención":"Carga alta"}</span> ${msg[0]}</p>${bloques}
     ${(+u.sc[crit]||0)>=2?`<div class="alert"><strong>Usted no tiene que pasar por esto solo.</strong> Si se siente sin esperanza, busque ayuda hoy: hable con alguien de confianza o escriba a la IPS por WhatsApp. Si siente que podría hacerse daño, llame al 123 o acuda a urgencias.</div>`:""}
     ${r.carga>33?`<div class="adj" style="background:#E8F1FA;border-color:#1866B0"><strong>Cuidarse también es cuidar.</strong> Su nivel de carga sugiere que le vendría bien apoyo para usted. Clínica Reina Elizabeth IPS tiene psicología para cuidadores, presencial o por telemedicina.<div class="acciones"><button class="btn" id="openIps" data-psico="1">Pedir cita de psicología para mí</button></div></div>`:""}
     ${B.length>1?`<p class="muted" style="margin-top:.8rem">Meses anteriores: ${B.slice(0,-1).map(b=>{const x=puntBien(b.sc);return `${mesTxt(b.fecha)}: carga ${x.carga}%, fortalezas ${x.fort}%`}).join(" · ")}</p>`:""}</div>`;}
  let i=0;
  return res+`<div class="panel"><h2><span class="ic">📝</span>¿Cómo está usted este mes?</h2><p class="muted">Responda pensando en las últimas semanas: 0 = Nunca, 1 = A veces, 2 = Con frecuencia, 3 = Casi siempre. Solo usted ve estas respuestas.</p><form id="fBienestar">
   ${BIEN.map(([t,items])=>`<div class="bloque-b"><h3>${t}</h3>${items.map(it=>{const n=i++;return `<div class="item"><span>${esc(it[0])}</span><div class="scale">${[0,1,2,3].map(v=>`<label><input type="radio" name="bi${n}" value="${v}" ${v===(it[1]>0?2:0)?"checked":""}><span>${v}</span></label>`).join("")}</div></div>`}).join("")}</div>`).join("")}
   <div class="acciones"><button class="btn">Ver mi resultado</button></div></form></div>`;
}
function vNino(){
  const k=kid();if(k.rutinaHoy.fecha!==hoy())k.rutinaHoy={fecha:hoy(),done:[]};
  const n=k.estrellas||0;
  return `<div class="panel"><h2>Mi día</h2><p>Toca cada paso cuando lo termines.</p>
   <div class="steps">${k.rutina.map((r,i)=>`<button class="step ${k.rutinaHoy.done.includes(i)?"done":""}" data-step="${i}" aria-pressed="${k.rutinaHoy.done.includes(i)}"><span class="pic">${r.icon}</span><span class="t">${esc(r.txt)}</span></button>`).join("")}</div></div>
  <div class="panel"><h2>¿Cómo me siento?</h2><div class="faces">${[["😀","Feliz"],["🙂","Bien"],["😐","Normal"],["😟","Preocupado"],["😠","Enojado"],["😢","Triste"]].map(x=>`<button data-feel="${x[1]}">${x[0]}<span>${x[1]}</span></button>`).join("")}</div><div id="calm" style="margin-top:1rem"></div></div>
  ${tieneMod("com")?`<div class="panel c1"><h2>🗣️ ¿Quieres decir algo?</h2><div class="acciones"><button class="btn" data-view="Comunicador">Abrir mi tablero</button></div></div>`:""}
  <div class="panel c2"><h2>⭐ Mis estrellas</h2><div class="stars">${"⭐".repeat(Math.min(n,30))}${n>30?` +${n-30}`:""}${n?"":"Aún no tienes estrellas. ¡Termina tu rutina para ganar la primera!"}</div></div>`;
}
function vDiario(){
  const k=kid(),L=k.diario.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha));
  const c=L.filter(x=>x.crisis),nc=L.filter(x=>!x.crisis);
  const avg=a=>{const v=a.map(x=>parseFloat(x.sueno)).filter(n=>!isNaN(n));return v.length?(v.reduce((s,n)=>s+n,0)/v.length).toFixed(1):"—";};
  const dias={};c.forEach(x=>{const d=new Date(x.fecha+"T12:00").toLocaleDateString("es-CO",{weekday:"long"});dias[d]=(dias[d]||0)+1;});
  const topd=Object.entries(dias).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="panel"><h2>Registro del día</h2><form id="fDia">
   <div class="row"><div><label class="f" for="dF">Fecha</label><input type="date" id="dF" value="${hoy()}"></div>
   <div><label class="f" for="dA">Cómo estuvo</label><select id="dA"><option>Muy bien</option><option selected>Tranquilo</option><option>Regular</option><option>Inquieto</option><option>Irritable</option><option>Difícil</option><option>Cansado</option><option>Triste</option></select></div>
   <div><label class="f" for="dS">Horas de sueño</label><input type="number" id="dS" min="0" max="16" step=".5"></div>
   <div><label class="f" for="dC">Alimentación</label><select id="dC"><option>Comió bien</option><option>Comió poco</option><option>Rechazó alimentos</option></select></div></div>
   <label class="f" for="dL" style="margin-top:.6rem">Logros del día</label><input type="text" id="dL" placeholder="Ej. Pidió ayuda con palabras">
   <label style="display:flex;gap:.5rem;margin:.8rem 0"><input type="checkbox" id="dX"> Hubo una crisis o conducta difícil</label>
   <div class="row"><div><label class="f" for="d1">¿Qué pasó antes?</label><textarea id="d1"></textarea></div>
   <div><label class="f" for="d2">¿Qué hizo?</label><textarea id="d2"></textarea></div>
   <div><label class="f" for="d3">¿Qué le ayudó a calmarse?</label><textarea id="d3"></textarea></div></div>
   <button class="btn" style="margin-top:.6rem">Guardar registro</button></form></div>
   ${L.length?`<div class="panel"><h2>Patrones</h2><div class="stat">
     ${(()=>{const cd=new Set(c.map(x=>x.fecha));return `<div><strong>${new Set(L.map(x=>x.fecha)).size}</strong>días registrados</div><div><strong>${cd.size}</strong>días con crisis</div>
     <div><strong>${avg(L.filter(x=>cd.has(x.fecha)))} h</strong>sueño promedio en días con crisis</div><div><strong>${avg(L.filter(x=>!cd.has(x.fecha)))} h</strong>sueño promedio en días sin crisis</div>`;})()}</div>
     ${topd?`<p style="margin-top:.8rem">El día con más crisis registradas es el ${esc(topd[0])}.</p>`:""}</div>
   <div class="panel"><h2>Historial</h2><div class="tablewrap"><table><tr><th>Fecha</th><th>Estado</th><th>Sueño</th><th>Crisis</th><th>Detalle</th><th>Registró</th></tr>
   ${L.slice(0,S.diaMas?L.length:60).map(x=>`<tr ${x.id&&x.id===S.ultimoReg?'id="regNuevo" class="nuevo"':""}><td>${fmt(x.fecha)}</td><td>${esc(x.animo)}</td><td>${esc(x.sueno)}</td><td>${x.crisis?"Sí":"No"}</td><td>${[x.logro&&"Logro: "+x.logro,x.a&&"Antes: "+x.a,x.b&&"Hizo: "+x.b,x.c&&"Ayudó: "+x.c].filter(Boolean).map(esc).join("<br>")}</td><td class="muted">${esc(x.quien||"")}</td></tr>`).join("")}</table></div>${L.length>60&&!S.diaMas?`<button class="btn sec small" id="diaMas" style="margin-top:.6rem">Ver los ${L.length} registros</button>`:""}</div>`:""}`;
}
const UNIDADES=["tableta(s)","media tableta","cápsula(s)","ml","cc","gotas","cucharadita(s) de 5 ml","sobre(s)","inhalación(es)","aplicación(es)"];
const HDEF={1:["08:00"],2:["08:00","20:00"],3:["07:00","14:00","21:00"],4:["06:00","12:00","18:00","22:00"],5:["06:00","10:00","14:00","18:00","22:00"],6:["06:00","10:00","14:00","18:00","22:00","02:00"]};
const horasHTML=n=>n==="0"?`<p class="muted" style="margin:.3rem 0">Sin horario fijo: se registra cuando se da.</p>`:(HDEF[n]||HDEF[1]).map((h,i)=>`<div style="flex:0 1 150px"><label class="f">Toma ${i+1}</label><input type="time" class="mHora" value="${h}" required></div>`).join("");
function vMeds(){
  const k=kid(),d=dosisHoy(k);
  let prog=0,dadas=0;for(const m of k.meds.filter(m=>m.activo)){for(let i=1;i<=7;i++){const fs=dstr(new Date(Date.now()-i*864e5));if(fs<m.inicio)continue;m.horas.forEach(h=>{prog++;if(k.tomas[`${fs}|${m.id}|${h}`])dadas++;});}}
  return `<div class="panel c1"><h2><span class="ic">💊</span>Dosis de hoy</h2>${d.length?d.map(x=>`<label class="check ${k.tomas[x.key]?"done":""}"><input type="checkbox" data-toma="${x.key}" ${k.tomas[x.key]?"checked":""}><span><strong>${esc(x.h)}</strong> · ${esc(x.m.nombre)} — ${esc(x.m.dosis)}${x.m.ind?` <span class="muted">(${esc(x.m.ind)})</span>`:""}</span></label>`).join("")+`<p class="muted" style="margin-top:.6rem">Cumplimiento de los últimos 7 días: ${prog?Math.round(dadas/prog*100):0}% (${dadas} de ${prog} dosis).</p>`:`<p class="muted">No hay dosis programadas para hoy.</p>${!k.meds.length&&!k.sinMeds&&isTit()?`<button class="btn sec small" id="sinMeds">Mi hijo no toma medicamentos</button>`:""}`}
   <p class="muted" style="font-size:.88rem">Con la app abierta suena una alarma a la hora de cada dosis. Para que suene aunque la app esté cerrada, use "Agregar a la alarma del celular".</p></div>
   <div class="panel"><h2><span class="ic">📋</span>Medicamentos formulados</h2>
   ${k.meds.length?k.meds.map(m=>`<div class="adj"><div style="display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap"><strong>${esc(m.nombre)}${m.activo?"":" <span class='muted'>(suspendido)</span>"}</strong><span>${esc(m.dosis)}</span></div>
    <div class="muted" style="font-size:.92rem">${m.horas.length?`${m.horas.length} ${m.horas.length===1?"vez":"veces"} al día: ${m.horas.map(esc).join(" · ")}`:"Solo si lo necesita"}${m.medico?` · Formuló: ${esc(m.medico)}`:""}${m.ind?` · ${esc(m.ind)}`:""}</div>
    <div class="acciones" style="margin-top:.5rem">${m.horas.length&&m.activo?`<button class="btn sec small" data-icsmed="${m.id}">⏰ Agregar a la alarma del celular</button>`:""}${isTit()?`<button class="btn sec small" data-medtog="${m.id}">${m.activo?"Suspender":"Reactivar"}</button>`:""}</div></div>`).join(""):`<p class="empty">Aún no hay medicamentos registrados.</p>`}
   ${isTit()?`<form id="fMed" style="margin-top:1rem"><h3 style="color:#0B508B">＋ Agregar medicamento</h3><div class="alert" style="border-color:#1866B0">Copie exactamente lo que dice la fórmula médica. No cambie ni suspenda un medicamento sin consultar al médico.</div>
   <label class="f" for="mN">Nombre del medicamento</label><input type="text" id="mN" required placeholder="Como aparece en la fórmula">
   <div class="row" style="margin-top:.6rem"><div style="flex:0 1 140px"><label class="f" for="mC">Cantidad por toma</label><input type="number" id="mC" min="0.25" step="0.25" required placeholder="Ej. 2"></div>
    <div><label class="f" for="mU">Unidad</label><select id="mU">${UNIDADES.map(u=>`<option>${u}</option>`).join("")}</select></div></div>
   <div class="row" style="margin-top:.6rem"><div><label class="f" for="mF">¿Cuántas veces al día?</label><select id="mF">${[1,2,3,4,5,6].map(n=>`<option value="${n}">${n} ${n===1?"vez":"veces"} al día</option>`).join("")}<option value="0">Solo si lo necesita</option></select></div>
    <div><label class="f" for="mDesde">Desde</label><input type="date" id="mDesde" value="${hoy()}"></div></div>
   <div class="row" id="mHoras" style="margin-top:.6rem">${horasHTML("1")}</div>
   <div class="row" style="margin-top:.6rem"><div><label class="f" for="mM">Médico que lo formuló</label><input type="text" id="mM"></div><div><label class="f" for="mI">Indicaciones</label><input type="text" id="mI" placeholder="Ej. después del desayuno"></div></div>
   <div class="acciones"><button class="btn">Guardar medicamento</button></div></form>`:""}</div>
   <div class="panel c2"><h2><span class="ic">📝</span>Efectos observados</h2><form id="fEfe" class="row" style="align-items:end"><div><label class="f" for="eT">Anote cambios en sueño, apetito o conducta para la próxima consulta</label><input type="text" id="eT"></div><div><button class="btn">Guardar nota</button></div></form>
   ${(k.efectos||[]).length?`<ul style="margin-top:.8rem">${k.efectos.slice().reverse().map(e=>`<li>${fmt(e.fecha)}: ${esc(e.t)}</li>`).join("")}</ul>`:""}</div>`;
}
function pickerHTML(sel){return `<div class="picker" id="ruPick">${PICTOS.map(([g,arr])=>`<span class="gr">${g}</span>`+arr.map(([e,n])=>`<button type="button" title="${n}" data-picto="${e}" data-pn="${n}" class="${sel===e?"sel":""}">${e}</button>`).join("")).join("")}</div>`;}
function vRecs(){
  const k=kid(),r=k.recs.slice().sort((a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora));
  return `<div class="panel c1"><h2><span class="ic">⏰</span>Nuevo recordatorio</h2><form id="fRec">
   <label class="f" for="rT">Qué recordar</label><input type="text" id="rT" placeholder="Ej. Terapia ocupacional" required>
   <div class="row" style="margin-top:.6rem"><div><label class="f" for="rTi">Tipo</label><select id="rTi"><option>Cita médica</option><option>Terapia</option><option>Colegio</option><option>Rutina</option><option>Otro</option></select></div>
   <div><label class="f" for="rF">Fecha</label><input type="date" id="rF" value="${hoy()}"></div><div><label class="f" for="rH">Hora</label><input type="time" id="rH" value="08:00"></div>
   <div><label class="f" for="rR">Repetir</label><select id="rR"><option>una vez</option><option>diario</option><option>semanal</option></select></div></div>
   <div class="acciones"><button class="btn">Guardar recordatorio</button></div></form></div>
   <div class="panel"><h2><span class="ic">🔔</span>Mis recordatorios</h2><p class="muted" style="font-size:.9rem">Con la app abierta, cada recordatorio suena a su hora. Para que el celular lo avise aunque la app esté cerrada, toque "Agregar a la alarma del celular": se agrega al calendario del teléfono con alarma.</p>
   ${r.length?r.map(x=>`<div class="adj"><div style="display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap"><strong>${esc(x.titulo)}</strong><span class="muted">${esc(x.tipo)}</span></div>
    <div>${x.rep==="una vez"?fmtL(x.fecha):x.rep==="diario"?"Todos los días":"Cada "+new Date(x.fecha+"T12:00").toLocaleDateString("es-CO",{weekday:"long"})} · ${esc(x.hora)}</div>
    <div class="acciones" style="margin-top:.5rem"><button class="btn sec small" data-icsrec="${x.id}">⏰ Agregar a la alarma del celular</button><button class="btn peligro small" data-recdel="${x.id}">Eliminar</button></div></div>`).join(""):`<p class="empty">Agregue citas, terapias y tareas del colegio para verlas en el inicio de cada día.</p>`}</div>
   <div class="panel c2"><h2><span class="ic">🌈</span>Rutina visual del niño</h2><p class="muted">Son los pasos que su hijo ve en "Vista del niño". Al completarlos todos gana una estrella.</p>
   <div class="chips" style="margin-bottom:.8rem">${k.rutina.map((r,i)=>`<span class="adj" style="margin:0;padding:.3rem .6rem;display:inline-flex;align-items:center;gap:.3rem">${r.icon} ${esc(r.txt)} <button class="btn peligro small" data-rutdel="${i}" aria-label="Quitar ${esc(r.txt)}">✕</button></span>`).join("")}</div>
   <label class="f">1. Toque un dibujo</label>${pickerHTML(S.ruSel||"⏰")}
   <div class="row" style="align-items:end;margin-top:.6rem"><div style="flex:0 0 70px;font-size:2.4rem;text-align:center" id="ruVer">${S.ruSel||"⏰"}</div><div><label class="f" for="ruT">2. Nombre del paso</label><input type="text" id="ruT" placeholder="Ej. Terapia" value="${esc(S.ruNom||"")}"></div><div><button class="btn" id="ruAdd">Agregar paso</button></div></div></div>`;
}
function vAprender(){
  return panelManuales()+vAprender0();}
function vAprender0(){
  const k=kid();
  return `<p class="muted">Lecciones cortas para acompañar a su hijo en casa. Marque cada una cuando la haya leído.</p>`+LECC.map((l,i)=>`<details class="lesson"><summary>${k.leidas.includes(i)?"✓ ":""}${esc(l[0])}</summary>${l[1]}<button class="btn ${k.leidas.includes(i)?"sec":""} small" data-leida="${i}">${k.leidas.includes(i)?"Marcar como no leída":"Marcar como leída"}</button></details>`).join("");
}
function flower(t){
  const keys=Object.keys(DOM),cx=190,cy=190,R=120,col=v=>v>=10?"var(--high)":v>=5?"var(--mid)":"var(--ok)";
  let g=[R,R*9.5/15,R*4.5/15].map((r,i)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="var(--line)" ${i?'stroke-dasharray="3 4"':""}/>`).join("");
  keys.forEach((k,i)=>{const a=i/keys.length*Math.PI*2-Math.PI/2,v=t[k]||0,len=Math.max(8,R*v/15),w=22,x=cx+Math.cos(a)*len,y=cy+Math.sin(a)*len,px=Math.cos(a+Math.PI/2)*w,py=Math.sin(a+Math.PI/2)*w,mx=cx+Math.cos(a)*len*.5,my=cy+Math.sin(a)*len*.5;
    g+=`<path d="M${cx},${cy} Q${mx+px},${my+py} ${x},${y} Q${mx-px},${my-py} ${cx},${cy}Z" fill="${col(v)}" fill-opacity=".8"/><text x="${cx+Math.cos(a)*(R+34)}" y="${cy+Math.sin(a)*(R+34)}" text-anchor="middle" dominant-baseline="middle" font-size="13" fill="var(--ink)">${k} ${v}</text>`;});
  return `<svg class="flower" viewBox="0 0 380 380" role="img" aria-label="Perfil por áreas">${g}<circle cx="${cx}" cy="${cy}" r="6" fill="var(--ink)"/></svg>`;
}
function vEval(){
  const k=kid(),D=doms(k),sc=k.eval?.sc||{},t=totals(k);
  let res="";const prox=proxEval(k),mesAct=k.eval&&k.eval.fecha.slice(0,7)===hoy().slice(0,7);
  if(k.evals.length)res+=`<div class="panel"><h2><span class="ic">📈</span>Progreso mes a mes</h2>${progresoHTML(k.evals,D)}
   <p class="muted" style="font-size:.9rem">Evaluaciones hechas: ${k.evals.map(e=>`${fmtL(e.fecha)} (${sumT(totOf(e))}/120)`).join(" · ")}</p>
   <p style="margin-top:.8rem">${prox&&prox>hoy()?`Próxima evaluación sugerida: <strong>${fmt(prox)}</strong>.`:`<strong>Ya es momento de su evaluación mensual.</strong>`}</p></div>`;
  if(k.eval){const crit=(+sc.REG?.[3]||0)>=1;
    const tot=sumT(t),altas=Object.keys(DOM).filter(x=>t[x]>=10).length,mods=Object.keys(DOM).filter(x=>t[x]>=5&&t[x]<10).length;
    res+=`<div class="panel c1"><h2><span class="ic">🌼</span>Resultado de la evaluación del ${fmtL(k.eval.fecha)}</h2>
     <p style="font-size:1.05rem"><strong>Puntaje total: ${tot} de 120</strong> (menos puntos = menos dificultades). ${altas?`${altas} ${altas===1?"área":"áreas"} con dificultad alta`:"Ninguna área con dificultad alta"}${mods?` y ${mods} con dificultad moderada`:""}.</p>${crit?`<div class="alert"><strong>Importante:</strong> usted reporta que su hijo se hace daño o agrede cuando se altera. Le recomendamos una valoración profesional. <button class="btn small" data-view="Solicite ayuda médica">Solicitar atención</button></div>`:""}
    <div class="result"><div>${flower(t)}</div><div><table>${Object.keys(DOM).map(x=>{const n=nivel(t[x]);return `<tr><td>${D[x].n}</td><td>${t[x]}/15</td><td><span class="lvl ${n[1]}">${n[0]}</span></td></tr>`}).join("")}</table>
    <p class="muted" style="font-size:.9rem;margin-top:.6rem">Esta evaluación orienta a la familia y no es un diagnóstico. Si hay áreas con dificultad alta, consulte a un profesional.</p></div></div></div>
    ${Object.keys(DOM).filter(x=>t[x]>=5).map(x=>`<div class="panel"><h3>${D[x].n}: qué puede hacer en casa</h3><ul>${GUIA[x].casa.map(s=>`<li>${esc(s)}</li>`).join("")}</ul></div>`).join("")}
    <div class="panel"><div class="acciones"><button class="btn" data-view="Documentos">Preparar documentos de orientación</button></div></div>`;}
  return res+`<div class="panel"><h2><span class="ic">📝</span>${mesAct?"Corregir la evaluación de este mes":"Evaluación de hoy, "+fmtL(hoy())}</h2>
   <p class="muted">Se hace una vez al mes para ver el progreso. ${mesAct?"Si la vuelve a enviar, reemplaza la de este mes. ":""}Piense en las últimas 4 semanas. 0 = Nunca, 1 = A veces, 2 = Con frecuencia, 3 = Casi siempre.</p><form id="fEval">
   <h3>Fortalezas e intereses de su hijo</h3><div class="chips">${FORT.map(f=>`<label><input type="checkbox" name="fort" value="${f}" ${k.eval?.fort?.includes(f)?"checked":""}>${f}</label>`).join("")}</div>
   ${Object.entries(D).map(([x,d])=>`<h3 style="margin-top:1.3rem">${d.n}</h3>${d.it.map((q,i)=>`<div class="item"><span>${i+1}. ${esc(q)}</span><div class="scale" role="radiogroup" aria-label="${esc(q)}">${[0,1,2,3].map(v=>`<label><input type="radio" name="${x}${i}" value="${v}" ${(sc[x]?.[i]??0)==v?"checked":""}><span>${v}</span></label>`).join("")}</div></div>`).join("")}`).join("")}
   <button class="btn" style="margin-top:1rem">Ver resultado</button></form></div>`;
}
const DEST={colegio:{n:"Colegio",ico:"🏫",t:"Orientaciones de la familia para el colegio"},familia:{n:"Familia en casa",ico:"🏠",t:"Orientaciones para la familia en casa"},
 cuidadores:{n:"Abuelos y cuidadores",ico:"👵",t:"Guía para abuelos y cuidadores"},terapeutas:{n:"Terapeutas y profesionales",ico:"🧑‍⚕️",t:"Resumen de la familia para terapeutas y profesionales"}};
function docData(k){
  const t=totals(k),D=doms(k),bar=Object.keys(DOM).filter(x=>t[x]>=5).sort((a,b)=>t[b]-t[a]);
  const sug=[];bar.forEach(x=>GUIA[x].col.forEach((s,i)=>{const id=x+i;if(k.docSel[id]!==false)sug.push({area:D[x].n,s});}));
  const ayuda=[...new Set(k.diario.map(d=>d.c).filter(Boolean))].slice(-5);
  return {t,D,bar,sug,ayuda};
}
function docSecciones(k,dest){
  const {t,D,bar,sug,ayuda}=docData(k),meds=k.meds.filter(m=>m.activo),c=k.crisisPlan||{},s30=statsOf(k,30),S2=[];
  const fort=k.eval?.fort?.length?k.eval.fort.join(", ")+".":"No registradas.";
  const areas=bar.map(x=>`${D[x].n}: ${nivel(t[x])[0].toLowerCase()}`);
  if(dest==="colegio"){S2.push(["⭐","Fortalezas e intereses",[fort]],["🧩","Áreas en las que necesita apoyo (observación en casa)",areas.length?areas:["Sin áreas con dificultad significativa."]],["🏫","Sugerencias de ajustes en el aula",sug.length?sug.map(x=>x.s):["Sin sugerencias seleccionadas."]]);
    if(ayuda.length)S2.push(["🤗","Lo que le ayuda a calmarse en casa",ayuda]);if(k.docMeds&&meds.length)S2.push(["💊","Medicamentos actuales",meds.map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")||"si lo necesita"})`)]);}
  if(dest==="familia"){S2.push(["⭐","Lo que hace bien y le gusta",[fort]]);bar.forEach(x=>S2.push(["🏠",`${D[x].n}: qué hacer en casa`,GUIA[x].casa]));
    S2.push(["🗓️","Rutina del día",k.rutina.map(r=>r.txt)]);if(ayuda.length)S2.push(["🤗","Lo que le ayuda a calmarse",ayuda]);if(s30.logros.length)S2.push(["🎉","Logros recientes para celebrar en familia",s30.logros.slice(-5).map(l=>l.t)]);}
  if(dest==="cuidadores"){S2.push(["⚠️","Señales de que se acerca una crisis",[c.senales||"Sin completar."]],["🤗","Qué lo calma",[c.calma||"Sin completar."]],["🚫","Qué evitar",[c.evitar||"Sin completar."]],["🧭","Qué hacer, paso a paso",[(c.pasos||"Sin completar.")]],
     ["🗓️","Rutina del día",k.rutina.map(r=>r.txt)],["💊","Medicamentos que debe dar",meds.length?meds.map(m=>`${m.horas.join(", ")||"Si lo necesita"}: ${m.nombre}, ${m.dosis}${m.ind?" ("+m.ind+")":""}`):["Ninguno."]],
     ["📞","A quién llamar",[...(c.contactos||[]).filter(x=>x.n||x.t).map(x=>`${x.n}: ${x.t}`),"Clínica Reina Elizabeth IPS (citas y orientación, WhatsApp): 312 888 6611","Emergencias: 123"]]);
    const casa=bar.slice(0,3).flatMap(x=>GUIA[x].casa.slice(0,1));if(casa.length)S2.push(["🏠","Consejos para el cuidado",casa]);}
  if(dest==="terapeutas"){S2.push(["🧩","Perfil por áreas (evaluación de los padres)",k.eval?Object.keys(DOM).map(x=>`${D[x].n}: ${t[x]}/15 (${nivel(t[x])[0].toLowerCase()})`):["Sin evaluación."]],
     ["📈","Evolución de la evaluación (0-120; menos es mejor)",k.evals.length?k.evals.slice(-6).map(e=>`${fmtL(e.fecha)}: ${sumT(totOf(e))}`):["Sin evaluaciones."]],
     ["📊","Últimos 30 días",[`Crisis registradas: ${s30.crisis}`,`Desencadenante más frecuente: ${s30.trig[0]?.[0]||"sin datos"}`,`Lo que más ayuda: ${s30.ayuda[0]?.[0]||"sin datos"}`,`Sueño promedio: ${s30.sueNo??"-"} h sin crisis y ${s30.sueCr??"-"} h con crisis`]],
     ["💊","Medicamentos",meds.length?meds.map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")||"si lo necesita"})`):["Ninguno."]],["🔬","Estudios recientes",k.resultados.length?k.resultados.slice(-4).map(r=>`${fmtL(r.fecha)} - ${r.nombre}: ${r.conclusion||r.resultado||""}`):["Sin estudios registrados."]]);
    if(k.preguntas)S2.push(["❓","Preguntas de la familia",[k.preguntas]]);}
  if(k.docNota)S2.push(["💬","Mensaje de la familia",[k.docNota]]);
  return S2;
}
function vDocs(){const out=vDocs0();if(out.includes("Informes para salud y trámites"))return out;
  return out+panelDocente()+`<div class="panel c1"><h2><span class="ic">🩺</span>Informes para salud y trámites</h2><p class="muted">Con gráficas, para el neuropediatra, la EPS o el Certificado Único.</p><div class="acciones"><button class="btn sec" id="pdfEvo3">Informe de evolución: 3 meses</button><button class="btn sec" id="pdfEvo6">Informe de evolución: 6 meses</button><button class="btn sec" id="pdfExp">Expediente para trámites</button></div></div>`;}
function vDocs0(){
  const k=kid(),dest=S.docDest||"colegio",okExtra=tieneMod("orient");
  if(!k.eval&&(dest==="colegio"||dest==="terapeutas"))return selDest(dest,okExtra)+`<div class="panel empty">Para este documento primero complete la evaluación mensual.<div class="acciones" style="justify-content:center"><button class="btn" data-view="Evaluación">Hacer la evaluación</button></div></div>`;
  if(dest!=="colegio"&&!okExtra){const m=MODS.find(x=>x.id==="orient");return selDest(dest,okExtra)+`<div class="panel c2"><h2><span class="ic">🔒</span>${DEST[dest].t}</h2><p>Este documento es parte del módulo <strong>${m.n}</strong>. ${m.d}</p><p class="precio">${money(m.v)} <span class="muted" style="font-size:1rem">pago único</span></p>
    <p class="muted" style="font-size:.9rem">Incluido en los planes Premium y Premium Plus.</p><div class="acciones"><button class="btn" data-addmod="orient">Agregar al pedido</button><button class="btn sec" data-view="Planes y módulos">Ver planes y módulos</button></div></div>`;}
  const {t,D,bar}=docData(k);
  return selDest(dest,okExtra)+`<div class="panel"><h2><span class="ic">${DEST[dest].ico}</span>${DEST[dest].t}</h2>
   ${dest==="colegio"?`<div class="adj" style="font-size:.92rem"><strong>¿Qué es el PIAR?</strong> Es el Plan Individual de Ajustes Razonables: el plan que el colegio debe hacer para cada estudiante con discapacidad (Decreto 1421 de 2017). Los "ajustes razonables" son cambios en el aula (lugar, tiempo, materiales, forma de evaluar) para que pueda aprender. Este documento es el aporte de la familia para construirlo.</div><p class="muted">Seleccione las sugerencias que quiere compartir. El colegio recibe solo este documento en PDF; no tiene acceso a la aplicación ni a su información.</p>
   ${bar.length?bar.map(x=>`<h3 style="margin-top:1rem">${D[x].n} <span class="lvl ${nivel(t[x])[1]}">${nivel(t[x])[0]}</span></h3>${GUIA[x].col.map((s,i)=>`<label class="check"><input type="checkbox" data-doc="${x+i}" ${k.docSel[x+i]!==false?"checked":""}><span>${esc(s)}</span></label>`).join("")}`).join(""):`<p>La evaluación no muestra áreas con dificultad significativa.</p>`}
   <label class="check" style="margin-top:.6rem"><input type="checkbox" id="docMed" ${k.docMeds?"checked":""} data-docmeds><span>Incluir medicamentos actuales (solo si usted considera que el colegio debe saberlo)</span></label>`:
   `<p class="muted">El documento se arma solo con lo que usted ya registró: ${dest==="cuidadores"?"plan de crisis, rutina, medicamentos y contactos":dest==="familia"?"evaluación, rutina, lo que lo calma y los logros":"evaluación, progreso, estadísticas, medicamentos y estudios"}.</p>`}
   <label class="f" for="docN" style="margin-top:1rem">Mensaje de la familia (aparece en todos los documentos)</label><textarea id="docN" data-docnota placeholder="Ej. Le encantan los dinosaurios; usarlos como ejemplo le ayuda a concentrarse.">${esc(k.docNota)}</textarea>
   <div class="acciones"><button class="btn" id="pdfDest">Descargar PDF: ${DEST[dest].n}</button><button class="btn sec" id="pdfMed">Resumen para la cita médica</button><button class="btn sec" id="pdfInforme">Informe mensual</button></div></div>
   ${panelDocente()}<div class="panel c1"><h2><span class="ic">🩺</span>Informes para salud y trámites</h2><p class="muted">Con gráficas, para el neuropediatra, la EPS o el Certificado Único.</p>
   <div class="acciones"><button class="btn sec" id="pdfEvo3">Informe de evolución: 3 meses</button><button class="btn sec" id="pdfEvo6">Informe de evolución: 6 meses</button><button class="btn sec" id="pdfExp">Expediente para trámites</button></div></div>
   <div class="panel"><h2><span class="ic">🗂️</span>Documentos generados</h2>${(k.envios||[]).length?`<div class="tablewrap"><table><tr><th>Fecha</th><th>Documento</th><th>Quién</th></tr>${k.envios.slice().reverse().slice(0,30).map(x=>`<tr><td>${fmtL(x.fecha)} ${esc(x.hora||"")}</td><td>${esc(x.doc)}</td><td>${esc(x.quien||"")}</td></tr>`).join("")}</table></div>`:`<p class="muted">Aquí queda el registro de cada documento que genere o comparta.</p>`}</div>
   <div class="panel"><h2><span class="ic">👀</span>Vista previa</h2><div class="doc">${docHTML(k,dest)}</div></div>`;
}
function selDest(dest,ok){return `<div class="chips" style="margin-bottom:1rem">${Object.entries(DEST).map(([id,d])=>`<button class="btn ${dest===id?"":"sec"}" data-dest="${id}">${d.ico} ${d.n}${id!=="colegio"&&!ok?" 🔒":""}</button>`).join("")}</div>`;}
function docHTML(k,dest){
  dest=dest||"colegio";
  return `<div class="cab-doc"><h2>${DEST[dest].ico} ${DEST[dest].t}</h2><div style="margin-top:.3rem">${esc(k.nombre)} · ${esc(k.edad||"")} años · ${esc(k.nivel)} ${esc(k.grado||"")} · ${fmtL(hoy())}</div></div>
  ${docSecciones(k,dest).map(([ic,ti,arr],i)=>`<div class="sec-doc ${i%2?"azul":""}"><h3>${ic} ${esc(ti)}</h3>${arr.length===1&&!/^\d\./.test(arr[0])?`<p style="margin:0">${esc(arr[0]).replace(/\n/g,"<br>")}</p>`:`<ul style="margin:.2rem 0 0;padding-left:1.2rem">${arr.map(a=>`<li>${esc(a)}</li>`).join("")}</ul>`}</div>`).join("")}
  <p style="font-size:.82rem;color:#5D6B78;margin-top:1rem">${dest==="colegio"?"Documento orientador elaborado por la familia con NeuroGuIA como aporte para el PIAR (Decreto 1421 de 2017). ":"Documento orientador elaborado por la familia con NeuroGuIA. "}No constituye un diagnóstico clínico. NeuroGuIA es una app de SkyNet Genesis · soporte@skynetgenesis.com · WhatsApp 304 437 5758.</p>`;
}
function pdfDest(){
  const k=kid(),dest=S.docDest||"colegio";
  const B=[{p:`${k.nombre} · ${k.edad||""} años · ${k.nivel} ${k.grado||""}${k.colegio?" · "+k.colegio:""} · ${fmtL(hoy())}`}];
  docSecciones(k,dest).forEach(([ic,ti,arr])=>B.push(arr.length===1?{h:ti,p:arr[0]}:{h:ti,ul:arr}));
  if(dest==="colegio")B.push({p:"\n\n______________________________\nFirma del acudiente"});
  B.push({small:dest==="colegio"?"Documento orientador elaborado por la familia con NeuroGuIA, como aporte para la construcción del PIAR (Decreto 1421 de 2017). No constituye un diagnóstico clínico.":"Documento orientador elaborado por la familia con NeuroGuIA. No constituye un diagnóstico clínico."});
  const ab=buildPDF(DEST[dest].t,B);if(!ab){toast("No se pudo generar el PDF. Revise su conexión.",1);return;}
  save_(`${DEST[dest].n.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-")}-${k.nombre.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-")}.pdf`,ab);
}
/* ================= PDF ================= */
function buildPDF(title,blocks){
  const J=window.jspdf?.jsPDF;if(!J)return null;
  const doc=new J({unit:"pt",format:"letter"}),W=doc.internal.pageSize.getWidth(),H=doc.internal.pageSize.getHeight(),M=56;let y=M;
  const need=h=>{if(y+h>H-56){doc.addPage();y=M;}};
  const text=(s0,size,bold,indent=0,color=[30,30,30])=>{const s=String(s0??"").replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE0F}\u{200D}]/gu,"").replace(/[→]/g,"->").replace(/[“”]/g,'"').replace(/[‘’]/g,"'").replace(/[^\u0000-\u00FF€•–—…]/g,"");doc.setFont("helvetica",bold?"bold":"normal");doc.setFontSize(size);doc.setTextColor(...color);
    doc.splitTextToSize(s,W-2*M-indent).forEach(l=>{need(size*1.4);doc.text(l,M+indent,y);y+=size*1.4;});};
  doc.setFillColor(11,79,138);doc.rect(0,0,W,10,"F");doc.setFillColor(24,102,176);doc.rect(0,10,W,3,"F");
  text("NeuroGuIA",10,true,0,[11,79,138]);y+=4;text(title,18,true);y+=6;
  blocks.forEach(b=>{
    if(b.h){y+=10;need(30);doc.setFillColor(232,241,250);doc.roundedRect(M-6,y-14,W-2*M+12,20,4,4,"F");doc.setFillColor(24,102,176);doc.rect(M-6,y-14,4,20,"F");text(b.h,12.5,true,0,[11,79,138]);y+=4;}
    if(b.chart&&b.chart.items&&b.chart.items.length){const it=b.chart.items,hC=130,max=Math.max(1,...it.map(x=>x.n)),bw=Math.min(60,(W-2*M)/it.length);need(hC+30);const y0=y+hC;doc.setDrawColor(220,229,238);doc.line(M,y0,W-M,y0);
      it.forEach((x,i)=>{const bh=(x.n/max)*(hC-24),bx=M+i*bw+bw*0.15;doc.setFillColor(24,102,176);doc.roundedRect(bx,y0-bh,bw*0.7,Math.max(bh,0.5),2,2,"F");doc.setFont("helvetica","bold");doc.setFontSize(8.5);doc.setTextColor(30,30,30);doc.text(String(x.n),bx+bw*0.35,y0-bh-4,{align:"center"});doc.setFont("helvetica","normal");doc.setTextColor(110,110,110);doc.text(String(x.label).slice(0,9),bx+bw*0.35,y0+11,{align:"center"});});y=y0+24;}
    if(b.p)text(b.p,11,false);
    if(b.ul)b.ul.forEach(li=>{need(16);doc.setFont("helvetica","normal");doc.setFontSize(11);doc.text("•",M+4,y);text(li,11,false,16);y+=2;});
    if(b.small){y+=10;text(b.small,9,false,0,[110,110,110]);}
  });
  if(blocks.sign){}
  const np=doc.getNumberOfPages();for(let i=1;i<=np;i++){doc.setPage(i);doc.setDrawColor(220,229,238);doc.line(M,H-40,W-M,H-40);doc.setFont("helvetica","normal");doc.setFontSize(8);doc.setTextColor(110,110,110);
    doc.text("NeuroGuIA, una app de SkyNet Genesis · soporte@skynetgenesis.com · WhatsApp 304 437 5758",M,H-28);doc.text(`Página ${i} de ${np}`,W-M,H-28,{align:"right"});}
  return doc.output("arraybuffer");
}
async function save_(name,data){
  if(/\.pdf$/.test(name))registrarEnvio(name.replace(/-/g," ").replace(/\.pdf$/,""));
  if(SRV&&/\.pdf$/.test(name)){try{const file=new File([data instanceof Blob?data:new Blob([data])],name,{type:"application/pdf"});if(navigator.canShare&&navigator.canShare({files:[file]})){await navigator.share({files:[file],title:name.replace(/\.pdf$/,"")});toast("Listo: elija WhatsApp, correo o guardar");return;}}catch(e){if(e&&e.name==="AbortError")return;}}
  if(SRV){try{const blob=data instanceof Blob?data:new Blob([data],{type:/\.pdf$/.test(name)?"application/pdf":/\.ics$/.test(name)?"text/calendar":/\.csv$/.test(name)?"text/csv":"application/octet-stream"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},2000);toast(/\.ics$/.test(name)?"Archivo de alarma descargado":/\.pdf$/.test(name)?"PDF descargado: ábralo y compártalo por WhatsApp o correo":"Archivo descargado");}catch(e){toast("No se pudo descargar",1);}return;}
  try{const dl=window.claude?.use?await window.claude.use("downloads"):null;
    if(!dl){toast("La descarga no está disponible en esta vista.");return;}
    await dl.save({filename:name,data});toast(/\.ics$/.test(name)?"Archivo de alarma descargado":"PDF descargado: ábralo y compártalo por WhatsApp o correo");
  }catch(e){if(e?.code!=="declined")toast("No se pudo descargar el documento.");}
}
function pdfColegio(){
  const k=kid(),{t,D,bar,sug,ayuda}=docData(k);
  const B=[{p:`Estudiante: ${k.nombre}    Edad: ${k.edad||""}    Grado: ${k.nivel} ${k.grado||""}\nColegio: ${k.colegio||""}    Fecha: ${fmt(hoy())}`},
   {h:"Fortalezas e intereses",p:k.eval.fort.length?k.eval.fort.join(", ")+".":"No registradas."},
   {h:"Áreas en las que necesita apoyo (observación en casa)",ul:bar.length?bar.map(x=>`${D[x].n}: ${nivel(t[x])[0].toLowerCase()}`):["Sin áreas con dificultad significativa."]},
   {h:"Sugerencias de ajustes en el aula",ul:sug.length?sug.map(s=>s.s):["Sin sugerencias seleccionadas."]}];
  if(ayuda.length)B.push({h:"Lo que le ayuda a calmarse en casa",ul:ayuda});
  if(k.docMeds&&k.meds.some(m=>m.activo))B.push({h:"Medicamentos actuales",ul:k.meds.filter(m=>m.activo).map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")})`)});
  if(k.docNota)B.push({h:"Mensaje de la familia",p:k.docNota});
  B.push({p:"\n\n______________________________\nFirma del acudiente"});
  B.push({small:"Documento orientador elaborado por la familia con NeuroGuIA, diseñada con inteligencia artificial, como aporte para la construcción del PIAR (Decreto 1421 de 2017). No constituye un diagnóstico clínico."});
  const ab=buildPDF("Orientaciones de la familia para el colegio",B);
  if(!ab){toast("No se pudo generar el PDF. Revise su conexión.");return;}
  save_(`Orientaciones-colegio-${slugN(k.nombre)}.pdf`,ab);
}
function pdfMedico(){
  const k=kid(),L=k.diario.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)).slice(0,30),t=totals(k),D=doms(k);
  const B=[{p:`Paciente: ${k.nombre}    Edad: ${k.edad||""}    Fecha: ${fmt(hoy())}`},
   {h:"Evaluación de los padres",ul:k.eval?Object.keys(DOM).map(x=>`${D[x].n}: ${t[x]}/15 (${nivel(t[x])[0].toLowerCase()})`):["No realizada."]},
   {h:"Progreso de las evaluaciones (puntaje total 0-120)",ul:k.evals.length?k.evals.map(e=>`${mesTxt(e.fecha)}: ${sumT(totOf(e))}`):["Sin evaluaciones."]},
   {h:"Estudios y resultados",ul:k.resultados.length?k.resultados.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(r=>`${fmt(r.fecha)} - ${r.tipo}: ${r.nombre}. ${r.resultado||""} ${r.conclusion||""}`):["Sin resultados registrados."]},
   {h:"Medicamentos",ul:k.meds.length?k.meds.map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")})${m.activo?"":" - suspendido"}`):["Ninguno registrado."]},
   {h:"Efectos observados",ul:(k.efectos||[]).length?k.efectos.map(e=>`${fmt(e.fecha)}: ${e.t}`):["Sin notas."]},
   {h:`Diario (últimos ${L.length} registros)`,ul:L.length?L.map(d=>`${fmt(d.fecha)}: ${d.animo}, sueño ${d.sueno||"-"} h${d.crisis?`, crisis. Antes: ${d.a||"-"}. Ayudó: ${d.c||"-"}`:""}`):["Sin registros."]},
   {h:"Preguntas de la familia",p:k.preguntas||"Sin preguntas registradas."},
   {small:"Resumen generado por la familia con NeuroGuIA para apoyar la consulta."}];
  const ab=buildPDF("Resumen para la consulta",B);
  if(!ab){toast("No se pudo generar el PDF. Revise su conexión.");return;}
  save_(`Resumen-consulta-${slugN(k.nombre)}.pdf`,ab);
}
function vRes(){
  const k=kid(),F=S.resFiltro,L=k.resultados.filter(r=>F==="Todos"||r.tipo===F).slice().sort((a,b)=>b.fecha.localeCompare(a.fecha));
  return `<div class="panel"><h2>Agregar resultado</h2><form id="fRes">
   <div class="row"><div><label class="f" for="xT">Tipo</label><select id="xT">${TIPOS_RES.map(t=>`<option>${t}</option>`).join("")}</select></div>
   <div><label class="f" for="xF">Fecha</label><input type="date" id="xF" value="${hoy()}"></div></div>
   <div class="row" style="margin-top:.6rem"><div><label class="f" for="xN">Nombre del estudio o consulta</label><input type="text" id="xN" placeholder="Ej. Hemograma, cariotipo, resonancia cerebral, valoración por neuropediatría" required></div>
   <div><label class="f" for="xL">Institución o profesional</label><input type="text" id="xL"></div></div>
   <label class="f" for="xR" style="margin-top:.6rem">Resultado o hallazgos</label><textarea id="xR" placeholder="Copie los valores o lo que dice el informe"></textarea>
   <label class="f" for="xC" style="margin-top:.6rem">Conclusión o indicaciones del médico</label><textarea id="xC"></textarea>
   <button class="btn" style="margin-top:.8rem">Guardar resultado</button>
   <p class="muted" style="font-size:.88rem;margin-top:.6rem">Copie aquí los valores y conclusiones importantes. Conserve los documentos originales en su teléfono o en su correo.</p></form></div>
  <div class="panel"><h2>Historial de estudios y resultados</h2>
   <div class="chips" style="margin-bottom:.8rem">${["Todos",...TIPOS_RES].map(t=>`<button class="btn ${F===t?"":"sec"} small" data-resf="${t}">${t}</button>`).join("")}</div>
   ${L.length?L.map(r=>`<div class="adj"><div style="display:flex;justify-content:space-between;gap:.6rem;flex-wrap:wrap"><strong>${esc(r.nombre)}</strong><span class="muted">${fmt(r.fecha)} · ${esc(r.tipo)}</span></div>
    ${r.lugar?`<div class="muted" style="font-size:.9rem">${esc(r.lugar)}</div>`:""}${r.resultado?`<p style="margin:.4rem 0 0">${esc(r.resultado)}</p>`:""}${r.conclusion?`<p style="margin:.3rem 0 0"><em>${esc(r.conclusion)}</em></p>`:""}
    <button class="btn sec small" style="margin-top:.5rem" data-resdel="${r.id}">Eliminar</button></div>`).join(""):`<p class="empty">Aún no hay resultados registrados${F!=="Todos"?" de este tipo":""}.</p>`}</div>`;
}
function evolHTML(lista,kidId,nom){
  if(!lista.length)return `<p class="empty">Todavía no hay notas de seguimiento.</p>`;
  return lista.slice().sort((a,b)=>b.fecha.localeCompare(a.fecha)).map(e=>`<div class="adj"><div style="display:flex;justify-content:space-between;gap:.6rem;flex-wrap:wrap"><strong>${esc(e.especialidad)} · ${esc(e.tipo)}</strong><span class="muted">${fmt(e.fecha)}</span></div>
   <div class="muted" style="font-size:.9rem">${esc(e.profesional)}</div>
   ${[["Motivo",e.motivo],["Evolución y hallazgos",e.hallazgos],["Análisis",e.analisis],["Plan",e.plan],["Recomendaciones para la familia",e.recomendaciones]].filter(x=>x[1]).map(x=>`<p style="margin:.4rem 0 0"><strong>${x[0]}:</strong> ${esc(x[1])}</p>`).join("")}
   ${e.proximo?`<p style="margin:.4rem 0 0"><strong>Próximo control:</strong> ${fmt(e.proximo)}</p>`:""}
   ${e.metas?`<p style="margin:.4rem 0 0"><strong>Metas propuestas:</strong></p><ul style="margin:.2rem 0">${String(e.metas).split("\n").map(x=>x.trim()).filter(Boolean).map(t=>`<li>${esc(t)} ${!S.panelPac&&isTit()?`<button class="btn sec small" data-addmeta="${esc(t)}" data-kid="${esc(kidId||"")}">Agregar a mis metas</button>`:""}</li>`).join("")}</ul>`:""}
   <div class="acciones" style="margin-top:.5rem"><button class="btn sec small" data-evolpdf="${esc(kidId||"")}|${esc(e.id)}|${esc(nom||"")}">📄 Informe de atención (PDF)</button></div></div>`).join("");
}
function pdfCrisis(){
  const k=kid(),c=k.crisisPlan,meds=k.meds.filter(m=>m.activo);
  const B=[{p:`${k.nombre} · ${k.edad||""} años`},...[["Señales de que se acerca una crisis",c.senales],["Qué lo calma",c.calma],["Qué evitar",c.evitar],["Qué hacer, paso a paso",c.pasos],["Información médica importante",c.medico]].map(([h,p])=>({h,p:p||"Sin completar."}))];
  if(meds.length)B.push({h:"Medicamentos actuales",ul:meds.map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")})`)});
  B.push({h:"A quién llamar",ul:[...c.contactos.filter(x=>x.n||x.t).map(x=>`${x.n}: ${x.t}`),"Clínica Reina Elizabeth IPS (citas y orientación, WhatsApp): 312 888 6611","Línea de emergencias: 123"]});
  const ab=buildPDF("Plan de crisis",B);if(!ab){toast("No se pudo generar el PDF.");return;}
  save_(`Plan-de-crisis-${slugN(k.nombre)}.pdf`,ab);
}
function pdfInforme(){
  const k=kid(),s=statsOf(k,30),p=statsOf(k,30,30),ev=S.evol[k.id]||[],u=ev[ev.length-1];
  const B=[{p:`${k.nombre} · ${k.edad||""} años · Periodo: ${fmt(s.desde)} a ${fmt(s.hasta)}`},
   {h:"Resumen",ul:[`Días con registro: ${s.dias}`,`Crisis: ${s.crisis} (periodo anterior: ${p.crisis})`,`Dosis administradas: ${s.adh===null?"sin medicamentos activos":s.adh+"%"}`,`Sueño promedio: ${s.sueNo??"-"} h sin crisis, ${s.sueCr??"-"} h con crisis`,`Logros registrados: ${s.logros.length}`]},
   {h:"Crisis por semana",chart:{items:s.semanas}},
   {h:"Qué desencadenó las crisis",ul:s.trig.length?s.trig.map(([x,n])=>`${x} (${n})`):["Sin datos suficientes."]},
   {h:"Qué le ayudó a calmarse",ul:s.ayuda.length?s.ayuda.map(([x,n])=>`${x} (${n})`):["Sin datos suficientes."]},
   {h:"Logros",ul:s.logros.length?s.logros.map(l=>`${fmt(l.fecha)}: ${l.t}`):["Sin logros registrados."]},
   {h:"Evaluación mensual (puntaje total 0-120; menor es mejor)",ul:k.evals.length?k.evals.slice(-6).map(e=>`${mesTxt(e.fecha)}: ${sumT(totOf(e))}`):["Sin evaluaciones."]}];
  if(u)B.push({h:"Última recomendación de la IPS",p:`${fmt(u.fecha)}, ${u.especialidad}: ${u.recomendaciones||u.plan||""}`});
  B.push({small:"Informe generado por la familia con NeuroGuIA. No constituye un diagnóstico clínico."});
  const ab=buildPDF("Informe mensual",B);if(!ab){toast("No se pudo generar el PDF.");return;}
  save_(`Informe-mensual-${slugN(k.nombre)}.pdf`,ab);
}
function vIps(){
  const k=kid();
  if(S.mode!=="nube")return `<div class="panel"><h2>Clínica Reina Elizabeth IPS</h2><p>La conexión con la IPS funciona solo en la versión en línea de NeuroGuIA.</p></div>`;
  const pl=S.cuenta?.plan,sol=S.misSol.slice().reverse(),ult=S.ultimaSol&&S.misSol.find(s=>s.id===S.ultimaSol);
  return `<img class="foto-banda" src="https://images.unsplash.com/photo-1758691463331-2ac00e6f676f?w=1000&h=420&q=70&auto=format&fit=crop" alt="Médico atiende a un niño acompañado por su mamá" data-quitar-si-falla>${ult?`<div class="alert" style="border-color:var(--ok)"><strong>Solicitud recibida.</strong> Quedó registrada el ${fmt(ult.fecha)} a las ${new Date(ult.momento).toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"})} en el Panel IPS de Clínica Reina Elizabeth. El estado cambiará aquí cuando la IPS la confirme.</div>`:""}
  ${panelCitasLibres()}<div class="panel"><h2>Clínica Reina Elizabeth IPS</h2>
   <p>Solicite valoración o seguimiento con medicina, psicología, neuropsicología y terapias, por telemedicina o presencial en Santa Marta.</p>
   ${pl==="Premium Plus"?`<p><span class="lvl b">Premium Plus</span> Tiene atención prioritaria y precio preferencial en consultas presenciales con especialista en Santa Marta.</p>`:pl==="Premium"?`<p><span class="lvl b">Premium</span> Tiene atención prioritaria y descuento en consultas particulares.</p>`:`<p class="muted">Las consultas se pagan aparte. Los planes Premium y Premium Plus tienen atención prioritaria y precio preferencial.</p>`}
   <button class="btn" id="openIps">Solicitar atención</button></div>
  <div class="panel"><h2>Preparar mi próxima consulta</h2><p class="muted">Anote aquí sus dudas a medida que surjan. La IPS las ve si la historia está compartida, y salen en el resumen PDF para la cita.</p>
   <textarea id="pregT" data-preg placeholder="Ej. ¿Es normal que no quiera comer frutas? ¿Cuándo repetimos la ferritina?">${esc(k.preguntas)}</textarea>
   <div class="row" style="margin-top:.6rem"><div ><a class="btn wa" href="https://wa.me/${WA}?text=${encodeURIComponent("Hola, soy "+(S.cuenta?.acudiente||"")+", acudiente de "+k.nombre+". Necesito orientación.")}" target="_blank" rel="noopener" style="text-decoration:none">Escribir a la IPS por WhatsApp</a></div></div></div>
  <div class="panel"><h2>Historia compartida con la IPS</h2>
   <label style="display:flex;gap:.6rem;align-items:flex-start"><input type="checkbox" id="shareKid" ${k.compartir?"checked":""} style="margin-top:.35rem">
   <span>Compartir la historia de ${esc(k.nombre)} (evaluaciones, estudios y resultados, medicamentos y diario) con los profesionales de Clínica Reina Elizabeth IPS, para que puedan revisarla y escribir su evolución.</span></label>
   <p class="muted" style="font-size:.9rem;margin-top:.5rem">${k.compartir?"La IPS ve la versión más reciente cada vez que usted registra algo.":"Mientras esté desactivado, la IPS no ve la historia."} Puede desactivarlo cuando quiera.</p>${SRV&&!S.demo&&isTit()?`<div id="lectBox" style="margin-top:.6rem"><button class="btn sec small" id="verLect">Ver quién ha consultado la historia</button></div>`:""}</div>
  <div class="panel"><h2>Notas de seguimiento de la IPS</h2>${evolHTML(S.evol[k.id]||[],k.id,k.nombre)}</div>
  <div class="panel"><h2>Mis solicitudes</h2>${sol.length?`<div class="tablewrap"><table><tr><th>Fecha</th><th>Hijo</th><th>Servicio</th><th>Estado</th></tr>${sol.map(x=>{const st=S.estados[x.id];return `<tr><td>${fmt(x.fecha)}</td><td>${esc(x.hijo)}</td><td>${esc(x.esp)}<br><span class="muted">${esc(x.mod)} · ${x.incluida?"Incluida en Premium":"Particular"}</span></td><td><strong>${esc(st?.estado||"Recibida, por confirmar")}</strong>${st?.nota?`<br><span class="muted">${esc(st.nota)}</span>`:""}</td></tr>`}).join("")}</table></div>`:`<p class="empty">Aún no ha solicitado atención.</p>`}
   <p class="muted" style="font-size:.88rem;margin-top:.6rem">Las solicitudes llegan al Panel IPS dentro de NeuroGuIA. En esta versión de prueba no se envía correo ni WhatsApp; eso se activará en la versión publicada.</p></div>`;
}

/* ================= Ciclo completo: primeros pasos, metas, asistencia, informes, archivo y 18 años ================= */
function pasosDe(k){return [["Datos del niño completos (documento, fecha de nacimiento, EPS)",!!(k.documento&&k.fechaNac&&k.eps),"Mi cuenta"],["Plan de crisis",!!(k.crisisPlan?.calma||k.crisisPlan?.pasos),"Plan de crisis"],["Medicamentos (o anotar que no toma)",!!(k.meds.length||k.sinMeds),"Medicamentos"],...((OCULTO[S.cuenta?.plan]||[]).includes("Evaluación")?[]:[["Primera evaluación",!!k.eval,"Evaluación"]]),["Primera meta",!!(k.metas||[]).length,"Metas"],["Invitar a un cuidador o al otro padre",!!((S.cuidSrv||[]).length||(S.cuenta?.cuidadores||[]).length),"Mi cuenta"]];}
function bloqueInicioExtra(k){
  let out="";const e=edadDe(k.fechaNac);
  if(e!==null&&e>=18)out+=`<div class="alert"><strong>${esc(k.nombre)} ya cumplió 18 años.</strong> Desde ahora la ley lo reconoce como dueño de sus propios datos. Lo correcto es entregarle su historia y, si él o ella lo decide, archivarla o eliminarla. <div class="acciones"><button class="btn" id="pdfExp">Descargar su historia completa (PDF)</button><button class="btn sec" data-arch="${k.id}">Archivar</button></div></div>`;
  else if(k.fechaNac){const c=new Date(k.fechaNac+"T12:00");c.setFullYear(c.getFullYear()+18);const dias=Math.round((c-new Date(hoy()+"T12:00"))/864e5);if(dias>=0&&dias<=60)out+=`<div class="adj" style="background:#E8F1FA">📅 ${esc(k.nombre)} cumple 18 años el ${fmtL(dstr(c))}. Ese día pasará a ser el dueño de sus datos: conviene hablar con él o ella sobre qué hacer con su historia.</div>`;}
  const A=alertas(snapshotKid(k)).filter(a=>!/Sin registros/.test(a));
  if(A.length&&k.eval)out+=`<div class="panel" style="border-left:6px solid #C0392B"><h2><span class="ic">⚠️</span>Atención</h2><p>${A.map(a=>`<span class="badge">${esc(a)}</span>`).join(" ")}</p><p>Le sugerimos revisar las estadísticas y, si lo considera, pedir orientación a la IPS.</p><div class="acciones"><button class="btn sec" data-view="Estadísticas">Ver estadísticas</button><button class="btn" data-view="Solicite ayuda médica">Pedir orientación</button></div></div>`;
  const P=pasosDe(k),hechos=P.filter(p=>p[1]).length;
  if(hechos<P.length&&!k.pasosOculto)out+=`<div class="panel c1"><h2><span class="ic">🚀</span>Primeros pasos (${hechos} de ${P.length})</h2>${P.map(p=>`<div class="check ${p[1]?"done":""}" style="align-items:center"><span style="font-size:1.2rem">${p[1]?"✅":"⬜"}</span><span style="flex:1">${p[0]}</span>${p[1]?"":`<button class="btn sec small" data-view="${p[2]}">Hacer</button>`}</div>`).join("")}<div class="acciones"><button class="btn sec small" id="ocultarPasos">Ocultar esta lista</button></div></div>`;
  return out;
}
const EST_META=["En proceso","Avanzando","Logrado"];
function vMetas(){
  const k=kid(),M=k.metas||[];
  return `<div class="panel c2"><h2><span class="ic">🏁</span>Metas de ${esc(k.nombre.split(" ")[0])}</h2><p class="muted">Pocas metas, concretas y medibles. Por ejemplo: "Pedir ayuda con palabras en 4 de 5 ocasiones". La IPS también puede proponerlas en sus notas.</p>
   ${M.length?M.map(m=>`<div class="adj"><div style="display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap"><strong>${esc(m.texto)}</strong><span class="muted" style="font-size:.85rem">${esc(m.origen||"Familia")} · desde ${fmtL(m.fecha)}</span></div>
    <div class="chips" style="margin-top:.5rem">${EST_META.map(s=>`<button class="btn ${m.estado===s?"":"sec"} small" data-meta="${m.id}" data-est="${s}">${s==="Logrado"?"🏆 ":""}${s}</button>`).join("")}<button class="btn peligro small" data-metadel="${m.id}">Quitar</button></div>${m.logrado?`<p class="muted" style="font-size:.85rem;margin:.4rem 0 0">Logrado el ${fmtL(m.logrado)} 🎉</p>`:""}</div>`).join(""):`<p class="empty">Aún no hay metas.</p>`}
   ${(()=>{if(!isTit())return "";const ya=new Set(M.map(m=>m.texto));const P=[...new Set((S.evol?.[k.id]||[]).flatMap(e=>String(e.metas||"").split("\n").map(x=>x.trim()).filter(Boolean)))].filter(t=>!ya.has(t));return P.length?`<div class="adj" style="background:#E8F1FA;border-color:#0B508B"><strong>🩺 Metas propuestas por la IPS</strong><ul style="margin:.4rem 0 0">${P.map(t=>`<li style="margin:.3rem 0">${esc(t)} <button class="btn sec small" data-addmeta="${esc(t)}" data-kid="${esc(k.id)}">Agregar a mis metas</button></li>`).join("")}</ul></div>`:"";})()}
   ${isTit()?`<form id="fMeta" class="row" style="align-items:end;margin-top:.8rem"><div><label class="f" for="mtT">Nueva meta</label><input type="text" id="mtT" required placeholder="Ej. Dormir antes de las 9 p. m. 5 noches por semana"></div><div><button class="btn">Agregar meta</button></div></form>`:""}</div>`;
}
function asistenciaDe(k,dias){let a=0,f=0;const [d0]=rango(dias);(k.recs||[]).filter(r=>/Terapia|Cita/.test(r.tipo)).forEach(r=>{a+=(r.hechos||[]).filter(x=>x>=d0).length;f+=(r.faltas||[]).filter(x=>x>=d0).length;});return {a,f,pct:a+f?Math.round(a/(a+f)*100):null};}
function registrarEnvio(nombre){const k=kid();if(!k)return;k.envios=k.envios||[];k.envios.push({fecha:hoy(),hora:new Date().toTimeString().slice(0,5),doc:nombre,quien:perfilNombre()});if(k.envios.length>200)k.envios.splice(0,k.envios.length-200);save();}
function encabezado(k){return `${k.nombre}${k.documento?` · ${k.tipoDoc||"Doc."} ${k.documento}`:""} · ${k.edad||""} años${k.fechaNac?` (nació el ${fmtL(k.fechaNac)})`:""}${k.eps?` · EPS ${k.eps}`:""}`;}
function datosMedicos(k){return [k.diagnostico&&`Diagnóstico conocido: ${k.diagnostico}`,k.alergias&&`Alergias: ${k.alergias}`,k.medico&&`Médico tratante: ${k.medico}`,k.terapias&&`Terapias: ${k.terapias}`].filter(Boolean);}
function mesesAtras(n){const out=[];const d=new Date(hoy()+"T12:00");for(let i=n-1;i>=0;i--){const x=new Date(d.getFullYear(),d.getMonth()-i,1,12);out.push(dstr(x).slice(0,7));}return out;}
function pdfEvolucion(meses){
  const k=kid(),ms=mesesAtras(meses),cr=ms.map(m=>({label:new Date(m+"-15T12:00").toLocaleDateString("es-CO",{month:"short"}),n:k.diario.filter(d=>d.crisis&&d.fecha.slice(0,7)===m).length}));
  const ev=k.evals.filter(e=>e.fecha.slice(0,7)>=ms[0]),s=statsOf(k,meses*30),as=asistenciaDe(k,meses*30),evo=(S.evol[k.id]||[]).filter(e=>e.fecha.slice(0,7)>=ms[0]);
  const B=[{p:encabezado(k)},{p:`Periodo: ${fmtL(ms[0]+"-01")} a ${fmtL(hoy())}. En NeuroGuIA desde el ${fmtL(k.inicio)}.`}];
  const dm=datosMedicos(k);if(dm.length)B.push({h:"Datos de salud registrados por la familia",ul:dm});
  B.push({h:"Crisis por mes",chart:{items:cr}});
  B.push({h:"Evaluación de los padres (puntaje total 0-120; menos es mejor)",chart:ev.length?{items:ev.map(e=>({label:new Date(e.fecha+"T12:00").toLocaleDateString("es-CO",{month:"short"}),n:sumT(totOf(e))}))}:null,ul:ev.length?null:["Sin evaluaciones en el periodo."]});
  B.push({h:"Resumen del periodo",ul:[`Crisis registradas: ${s.crisis}`,`Desencadenante más frecuente: ${s.trig[0]?.[0]||"sin datos"}`,`Lo que más ayuda: ${s.ayuda[0]?.[0]||"sin datos"}`,`Sueño promedio: ${s.sueNo??"-"} h sin crisis y ${s.sueCr??"-"} h con crisis`,`Dosis administradas: ${s.adh===null?"sin medicamentos activos":s.adh+"%"}`,`Asistencia a terapias y citas: ${as.pct===null?"sin registros":as.pct+"% ("+as.a+" asistidas, "+as.f+" faltas)"}`,`Logros registrados: ${s.logros.length}`]});
  const M=k.metas||[];B.push({h:"Metas",ul:M.length?M.map(m=>`${m.texto}: ${m.estado||"En proceso"}${m.logrado?" ("+fmtL(m.logrado)+")":""}`):["Sin metas registradas."]});
  B.push({h:"Medicamentos actuales",ul:k.meds.filter(m=>m.activo).map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")||"si lo necesita"})`).concat(k.meds.some(m=>m.activo)?[]:["Ninguno."])});
  if(evo.length)B.push({h:"Atención en Clínica Reina Elizabeth IPS",ul:evo.map(e=>`${fmtL(e.fecha)} - ${e.especialidad} (${e.profesional}): ${e.plan||e.recomendaciones||""}`)});
  B.push({small:"Informe elaborado por la familia con NeuroGuIA a partir de sus registros. No constituye un diagnóstico clínico."});
  const ab=buildPDF(`Informe de evolución (${meses} meses)`,B);if(ab)save_(`Informe-evolucion-${meses}-meses-${slugN(k.nombre)}.pdf`,ab);
}
function pdfExpediente(){
  const k=kid(),evo=(S.evol[k.id]||[]).slice().sort((a,b)=>a.fecha.localeCompare(b.fecha));
  const B=[{p:encabezado(k)},{p:`Expediente preparado el ${fmtL(hoy())} para trámites (Certificado Único, EPS, colegio o tutela).`}];
  const dm=datosMedicos(k);B.push({h:"1. Datos de salud",ul:dm.length?dm:["Sin datos registrados."]});
  B.push({h:"2. Estudios y resultados (en orden de fecha)",ul:k.resultados.length?k.resultados.slice().sort((a,b)=>a.fecha.localeCompare(b.fecha)).map(r=>`${fmtL(r.fecha)} - ${r.tipo}: ${r.nombre}${r.lugar?" ("+r.lugar+")":""}. ${r.resultado||""} ${r.conclusion||""}`):["Sin estudios registrados."]});
  B.push({h:"3. Atención y evoluciones de la IPS",ul:evo.length?evo.map(e=>`${fmtL(e.fecha)} - ${e.especialidad}, ${e.profesional}${e.registro?" (registro "+e.registro+")":""}. ${e.analisis?"Análisis: "+e.analisis+". ":""}${e.plan?"Plan: "+e.plan:""}`):["Sin atenciones registradas."]});
  B.push({h:"4. Medicamentos",ul:k.meds.length?k.meds.map(m=>`${m.nombre} ${m.dosis} (${m.horas.join(", ")||"si lo necesita"})${m.activo?"":" - suspendido"}${m.medico?" - formuló "+m.medico:""}`):["Ninguno registrado."]});
  B.push({h:"5. Evolución de la evaluación de los padres (0-120)",ul:k.evals.length?k.evals.map(e=>`${fmtL(e.fecha)}: ${sumT(totOf(e))}`):["Sin evaluaciones."]});
  B.push({h:"6. Documentos generados",ul:(k.envios||[]).length?k.envios.slice(-25).map(x=>`${fmtL(x.fecha)} ${x.hora||""} - ${x.doc}`):["Sin registros."]});
  B.push({small:"Expediente organizado por la familia con NeuroGuIA. Los diagnósticos y conceptos válidos para trámites son los de los profesionales que los emitieron; anexe los originales."});
  const ab=buildPDF("Expediente para trámites",B);if(ab)save_(`Expediente-${slugN(k.nombre)}.pdf`,ab);
}
function pdfEvol(kidNombre,e){
  const B=[{p:`Paciente: ${kidNombre} · Fecha de atención: ${fmtL(e.fecha)}`},{p:`Profesional: ${e.profesional}${e.registro?" · Registro profesional "+e.registro:""} · ${e.especialidad} · ${e.tipo}`}];
  [["Motivo de consulta",e.motivo],["Evolución y hallazgos",e.hallazgos],["Análisis e impresión diagnóstica",e.analisis],["Plan",e.plan],["Recomendaciones para la familia",e.recomendaciones]].forEach(([t,v])=>v&&B.push({h:t,p:v}));
  if(e.metas)B.push({h:"Metas propuestas",ul:String(e.metas).split("\n").map(x=>x.trim()).filter(Boolean)});
  if(e.proximo)B.push({h:"Próximo control",p:fmtL(e.proximo)});
  B.push({p:"\n\n______________________________\n"+e.profesional+(e.registro?"\nRegistro profesional "+e.registro:"")});
  B.push({small:"Informe de atención de Clínica Reina Elizabeth IPS entregado por NeuroGuIA. La atención consta también en la historia clínica de la IPS."});
  const ab=buildPDF("Informe de atención",B);if(ab)save_(`Informe-atencion-${e.fecha}-${slugN(kidNombre)}.pdf`,ab);
}
const horaCO=t=>{try{return new Date(t).toLocaleString("sv-SE",{timeZone:"America/Bogota"}).slice(0,16);}catch(e){return String(t||"").slice(0,16).replace("T"," ");}};
const slugN=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-");
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const k=kid();
  if(b.id==="ocultarPasos"){k.pasosOculto=true;save();render();return;}
  if(b.dataset.falta){const r=k.recs.find(x=>x.id===b.dataset.falta);r.faltas=[...new Set([...(r.faltas||[]),hoy()])];save();render();toast("Anotado: no asistió. Cuenta en el informe de asistencia.");return;}
  if(b.dataset.meta){const m=k.metas.find(x=>x.id===b.dataset.meta);m.estado=b.dataset.est;m.logrado=b.dataset.est==="Logrado"?hoy():"";if(m.logrado)k.estrellas=(k.estrellas||0)+1;save();render();toast(m.logrado?"¡Meta lograda! 🎉":"Meta actualizada");return;}
  if(b.dataset.metadel){k.metas=k.metas.filter(x=>x.id!==b.dataset.metadel);save();render();return;}
  if(b.dataset.addmeta){const [kidId,txt]=[b.dataset.kid,b.dataset.addmeta];const kk=S.kids.find(x=>x.id===kidId)||k;kk.metas=kk.metas||[];if(kk.metas.some(m=>m.texto===txt)){toast("Esa meta ya está en la lista");return;}kk.metas.push({id:"mt"+Date.now(),texto:txt,origen:"Propuesta por la IPS",estado:"En proceso",fecha:hoy()});save();render();toast("Meta agregada");return;}
  if(b.dataset.arch){const kk=S.kids.find(x=>x.id===b.dataset.arch);const m=prompt("Motivo para archivar (por ejemplo: alta, cambio de ciudad, cumplió 18 años):");if(!m)return;kk.archivado={fecha:hoy(),motivo:m};S.cur=b.dataset.arch;dirty.add(kk.id);soon();S.cur=activos()[0]?.id||null;saveUI();render();toast("Archivado: su historia se conserva y puede reactivarlo en Mi cuenta");return;}
  if(b.dataset.desarch){const kk=S.kids.find(x=>x.id===b.dataset.desarch);delete kk.archivado;S.cur=kk.id;save();render();toast(kk.nombre+" está activo de nuevo");return;}
  if(b.id==="pdfEvo3"){pdfEvolucion(3);return;} if(b.id==="pdfEvo6"){pdfEvolucion(6);return;}
  if(b.id==="pdfExp"){pdfExpediente();return;}
  if(b.dataset.evolpdf){const [kidId,eid,nom]=b.dataset.evolpdf.split("|");const lista=S.panelPac?(S.evolAdmin||[]):(S.evol[kidId]||[]);const ev=lista.find(x=>x.id===eid);if(ev)pdfEvol(nom,ev);return;}
  if(b.id==="sinMeds"){k.sinMeds=true;save();render();toast("Anotado: no toma medicamentos");return;}
});
document.addEventListener("submit",e=>{if(e.target.id!=="fCotit")return;e.preventDefault();if(!document.getElementById("ctOk").checked){toast("Confirme que es padre, madre o representante legal",1);return;}
  api("POST","/api/cotitular",{nombre:vv("ctN"),correo:vv("ctC").toLowerCase(),parentesco:vv("ctP"),declaro:true}).then(()=>{toast("Invitación enviada: le llega un correo para crear su contraseña");cargarCuidadores();}).catch(er=>toast(er.message,1));});
document.addEventListener("submit",e=>{if(e.target.id!=="fMeta")return;e.preventDefault();const k=kid();k.metas=k.metas||[];k.metas.push({id:"mt"+Date.now(),texto:vv("mtT"),origen:"Familia",estado:"En proceso",fecha:hoy()});save();render();toast("Meta agregada. Actualice su estado cuando avance.");});
/* ================= Sugerencias de la revisión (nov 2026) ================= */
/* ---- Tablero de negocio (Superadministrador) ---- */
function vNegocio(d){
  const F=d.familias.filter(f=>!f.interna),h=hoy(),mes=h.slice(0,7);
  const prueba=F.filter(f=>f.estado.t==="prueba").length,activas=F.filter(f=>f.estado.t==="activa").length,pend=F.filter(f=>f.estado.t==="pendiente").length,cerr=F.filter(f=>f.estado.t==="cerrada").length;
  const pagos=d.pagos.filter(p=>p.estado==="aplicado"&&p.familia_id!=="plataforma");
  const pagaron=new Set(pagos.map(p=>p.familia_id));
  const vencidas=F.filter(f=>f.pruebaHasta&&f.pruebaHasta<h);const conv=vencidas.length?Math.round(vencidas.filter(f=>pagaron.has(f.id)).length/vencidas.length*100):null;
  const cancel=F.filter(f=>f.estado.t==="cerrada"&&pagaron.has(f.id)).length;
  const ing=m=>pagos.filter(p=>(p.creado||"").slice(0,7)===m).reduce((a,p)=>a+(+p.valor||0),0);
  const meses=mesesAtras(6),barras=meses.map(m=>({m,v:ing(m)})),mx=Math.max(1,...barras.map(b=>b.v));
  const porPlan={};F.filter(f=>["activa","pendiente"].includes(f.estado.t)).forEach(f=>porPlan[f.plan]=(porPlan[f.plan]||0)+1);
  const mrr=Object.entries(porPlan).reduce((a,[p,n])=>a+n*((PLANES.find(x=>x.n===p)||{v:0}).v),0);
  return `<div class="panel c1"><h2><span class="ic">📈</span>Negocio de NeuroGuIA</h2>
   <div class="stat"><div><strong>${F.length}</strong>familias registradas</div><div><strong>${prueba}</strong>en prueba gratis</div><div><strong>${activas}</strong>pagando al día</div><div><strong>${pend}</strong>con pago pendiente</div><div><strong>${cerr}</strong>cerradas</div></div>
   <div class="stat" style="margin-top:.6rem"><div><strong>${conv===null?"—":conv+"%"}</strong>de las pruebas terminadas pasaron a pagar</div><div><strong>${cancel}</strong>cancelaciones (pagaron y dejaron de pagar)</div><div><strong>${money(ing(mes))}</strong>ingresos de este mes</div><div><strong>${money(mrr)}</strong>ingreso mensual esperado (familias activas)</div></div>
   <h3 style="margin-top:1rem">Ingresos de los últimos 6 meses</h3>
   <div style="display:flex;gap:.5rem;align-items:flex-end;height:150px;border-bottom:1px solid #DCE5EE;padding-top:1rem">${barras.map(b=>`<div style="flex:1;text-align:center"><div style="font-size:.75rem;font-weight:700">${b.v?money(b.v):""}</div><div style="background:#1866B0;border-radius:6px 6px 0 0;height:${Math.round(b.v/mx*110)}px"></div><div class="muted" style="font-size:.75rem">${new Date(b.m+"-15T12:00").toLocaleDateString("es-CO",{month:"short"})}</div></div>`).join("")}</div>
   <h3 style="margin-top:1rem">Familias activas por plan</h3><p>${Object.entries(porPlan).map(([p,n])=>`<span class="badge" style="background:#E8F1FA;color:#0B508B">${esc(p)}: ${n}</span>`).join(" ")||"Aún no hay familias pagando."}</p>
   <p class="muted" style="font-size:.85rem">No incluye cuentas internas ni el pago de prueba de $1.000. La conversión mide las familias cuya prueba ya terminó.</p></div>`;
}
/* ---- Derechos y trámites ---- */
const DERECHOS=[
 ["🪪","Certificado de discapacidad",["Sirve para acceder a beneficios, ajustes razonables y programas para personas con discapacidad, y para quedar en el Registro de Localización y Caracterización de Personas con Discapacidad (RLCPD).","Se solicita en la Secretaría de Salud del municipio o del departamento; la valoración la hace un equipo multidisciplinario autorizado y no tiene costo para la familia (Resolución 1239 de 2022 del Ministerio de Salud).","Lleve el documento del niño, la historia clínica con el diagnóstico y los informes de terapias. El «Expediente para trámites» de NeuroGuIA le ayuda a reunir todo."]],
 ["🏫","PIAR en el colegio",["Todo colegio, público o privado, debe hacer el Plan Individual de Ajustes Razonables (PIAR) del estudiante con discapacidad, con participación de la familia (Decreto 1421 de 2017).","Pídalo por escrito al rector o coordinador. Puede usar el modelo de carta de aquí abajo y entregar el documento «Para el colegio» de NeuroGuIA como aporte de la familia.","El PIAR se revisa cada año y hace parte de la historia escolar."]],
 ["🩺","Terapias y servicios de la EPS",["La salud es un derecho fundamental (Ley 1751 de 2015). Las terapias que el médico ordena deben ser autorizadas y prestadas de forma oportuna y continua.","Pida siempre la orden médica escrita. Si la EPS demora o niega, presente un derecho de petición (modelo abajo): debe responder en máximo 15 días hábiles.","Si no responde o niega, puede quejarse ante la Superintendencia Nacional de Salud y presentar una acción de tutela."]],
 ["⚖️","Acción de tutela",["Protege derechos fundamentales como la salud y la educación (artículo 86 de la Constitución). No necesita abogado y el juez debe decidir en 10 días.","Adjunte la orden médica, la respuesta (o falta de respuesta) de la EPS y el expediente del niño.","La Defensoría del Pueblo y los consultorios jurídicos de las universidades ayudan gratis a redactarla."]],
 ["🤝","Otros derechos",["La Ley Estatutaria 1618 de 2013 garantiza los derechos de las personas con discapacidad: inclusión educativa, salud, accesibilidad y apoyo a las familias.","Pregunte en su municipio por programas para cuidadores y por los beneficios que se activan con el certificado de discapacidad."]]];
function vDerechos(){
  const k=kid();
  return `<div class="panel c3"><h2><span class="ic">⚖️</span>Derechos y trámites</h2><p>Guía práctica para los trámites que más preocupan a las familias en Colombia. Es una orientación general: no reemplaza la asesoría de un abogado.</p></div>
  ${DERECHOS.map(([ic,t,ps])=>`<div class="panel"><h2><span class="ic">${ic}</span>${t}</h2><ul>${ps.map(p=>`<li style="margin:.35rem 0">${esc(p)}</li>`).join("")}</ul></div>`).join("")}
  <div class="panel c1"><h2><span class="ic">📝</span>Modelos listos con los datos de ${esc(k?.nombre?.split(" ")[0]||"su hijo")}</h2><p class="muted">Se llenan con lo que registró en NeuroGuIA. Revíselos, complete lo que falte, fírmelos y entréguelos.</p>
   <div class="acciones"><button class="btn sec" id="pdfPeticion">Derecho de petición a la EPS</button><button class="btn sec" id="pdfCartaPiar">Carta al colegio pidiendo el PIAR</button><button class="btn sec" id="pdfExp">Expediente para trámites</button></div></div>`;
}
function firmaAcudiente(){return `\n\nAtentamente,\n\n\n______________________________\n${S.cuenta?.acudiente||"Nombre del acudiente"}\nC.C. __________________\nTeléfono: ${S.cuenta?.telefono||"__________"}\nCorreo: ${SES?.usuario?.correo||"__________"}`;}
function pdfPeticion(){const k=kid();const B=[{p:`Santa Marta, ${fmtL(hoy())}`},{p:`Señores\n${k.eps?"EPS "+k.eps:"EPS ____________________"}\nE. S. D.`},{p:"Referencia: Derecho de petición (artículo 23 de la Constitución y Ley 1755 de 2015)"},
  {p:`Yo, ${S.cuenta?.acudiente||"____________________"}, en calidad de representante legal de ${k.nombre}${k.documento?`, identificado(a) con ${k.tipoDoc||"documento"} No. ${k.documento}`:""}, afiliado(a) a esa EPS${k.diagnostico?`, con diagnóstico de ${k.diagnostico}`:""}, respetuosamente solicito:`},
  {ul:["Autorizar y programar de manera oportuna y continua los servicios ordenados por el médico tratante: ________________________________ (indicar terapias, consultas o medicamentos y su frecuencia).","Informar por escrito la IPS y las fechas en que se prestarán los servicios.","En caso de negación, indicar por escrito los motivos y la norma en que se fundamenta."]},
  {p:"Fundamento: la salud es un derecho fundamental (Ley Estatutaria 1751 de 2015) y los niños, niñas y adolescentes tienen protección reforzada (artículo 44 de la Constitución). Solicito respuesta dentro de los 15 días hábiles que establece la ley."},
  {p:"Anexos: orden médica, copia del documento del paciente y del acudiente, historia clínica o informes."+firmaAcudiente()},
  {small:"Modelo orientativo elaborado con NeuroGuIA. No constituye asesoría jurídica."}];
  const ab=buildPDF("Derecho de petición",B);if(ab)save_(`Derecho-de-peticion-EPS-${slugN(k.nombre)}.pdf`,ab);}
function pdfCartaPiar(){const k=kid();const B=[{p:`Santa Marta, ${fmtL(hoy())}`},{p:`Señor(a) Rector(a)\n${k.colegio||"Colegio ____________________"}\nCiudad`},{p:"Asunto: Solicitud de elaboración del PIAR"},
  {p:`Como padre, madre o representante legal de ${k.nombre}${k.documento?` (${k.tipoDoc||"documento"} No. ${k.documento})`:""}, estudiante de ${k.grado||"____"} grado, solicito respetuosamente que se elabore su Plan Individual de Ajustes Razonables (PIAR), de acuerdo con el Decreto 1421 de 2017, con la participación de la familia.`},
  {p:"Adjunto el documento de orientaciones elaborado por la familia, con las estrategias que mejor le funcionan, lo que debe evitarse y el plan ante una crisis. Quedo atento(a) a la citación para construir el PIAR y a los ajustes que se acuerden."+firmaAcudiente()},
  {small:"Modelo orientativo elaborado con NeuroGuIA. No constituye asesoría jurídica."}];
  const ab=buildPDF("Solicitud de PIAR",B);if(ab)save_(`Carta-PIAR-${slugN(k.nombre)}.pdf`,ab);}
/* ---- Ruta de 12 semanas ---- */
const RUTA=[["Entender el diagnóstico","Un diagnóstico no cambia a su hijo: le da un mapa para entenderlo. Anote tres cosas que lo hacen único y tres que hoy le cuestan.","Complete los datos de su hijo y escriba en el diario sus fortalezas."],
 ["Observar antes de actuar","La conducta comunica algo. Registrar qué pasó antes y después de una crisis revela patrones que no se ven a simple vista.","Registre en el diario cada crisis de esta semana con el antes y el después."],
 ["Un plan para las crisis","Decidir con calma qué hacer en una crisis evita improvisar en el peor momento.","Llene el plan de crisis y compártalo en PDF con quienes lo cuidan."],
 ["Rutinas que dan seguridad","Saber qué viene después baja la ansiedad. Las rutinas con dibujos funcionan mejor que las palabras.","Ajuste la rutina visual y úsela todos los días."],
 ["Comunicación","Si las palabras cuestan, se puede comunicar con imágenes, gestos o tableros. Comunicar reduce las crisis.","Practique cinco minutos al día con el comunicador o con tarjetas."],
 ["Sueño y alimentación","Dormir mal empeora todo lo demás. Pequeños cambios de horario y ambiente ayudan mucho.","Registre el sueño 7 noches y compare con las crisis en Estadísticas."],
 ["Sensibilidades sensoriales","Ruidos, texturas o luces pueden ser muy molestos para él. Identificarlos permite anticiparse.","Anote en el plan de crisis lo que lo calma y lo que debe evitarse."],
 ["El colegio","El colegio debe hacer ajustes razonables (PIAR). La familia aporta lo que conoce de su hijo.","Genere el documento para el colegio y pida el PIAR."],
 ["Metas pequeñas","Las metas concretas y medibles motivan a todos y muestran el avance.","Escriba dos metas en la sección Metas."],
 ["Toda la familia","Hermanos, abuelos y cuidadores necesitan la misma información para actuar igual.","Invite a un cuidador o al otro padre y comparta el documento para la familia."],
 ["Cuidar al cuidador","Usted también necesita descanso y apoyo. Pedir ayuda es parte del tratamiento.","Responda «Mi bienestar» y separe un rato para usted esta semana."],
 ["Mirar el camino recorrido","Comparar cómo empezó con cómo va le da perspectiva y ánimo.","Haga la evaluación mensual y descargue el informe de evolución."]];
function vRuta(){
  const k=kid(),c=S.cuenta||{},hechas=c.ruta||{};const ini=c.rutaInicio||k?.inicio||hoy();const sem=Math.min(12,Math.floor((new Date(hoy()+"T12:00")-new Date(ini+"T12:00"))/(7*864e5))+1);
  const n=Object.keys(hechas).length;
  return `<div class="panel c1"><h2><span class="ic">🧭</span>Ruta de 12 semanas</h2><p>Un paso por semana para las familias que empiezan. Cada semana trae una idea corta y una tarea práctica. Va en la semana <strong>${sem}</strong> y ha completado <strong>${n} de 12</strong>.</p><div style="background:#E8F1FA;border-radius:999px;height:12px;overflow:hidden"><div style="background:#1866B0;height:100%;width:${Math.round(n/12*100)}%"></div></div></div>
  ${RUTA.map(([t,l,ta],i)=>{const s=i+1,abierta=s<=sem,ok=!!hechas[s];return `<div class="panel" style="${abierta?"":"opacity:.55"}"><h2 style="font-size:1.1rem"><span class="ic">${ok?"✅":abierta?"📍":"🔒"}</span>Semana ${s}: ${t}</h2>${abierta?`<p>${esc(l)}</p><p><strong>Tarea:</strong> ${esc(ta)}</p>${isTit()?`<div class="acciones"><button class="btn ${ok?"sec":""} small" data-ruta="${s}">${ok?"Marcar como pendiente":"¡Hecho!"}</button></div>`:""}`:`<p class="muted">Se abre en la semana ${s}.</p>`}</div>`;}).join("")}`;
}
/* ---- Enlace para el docente ---- */
function panelDocente(){
  const k=kid();if(!k)return "";
  if(!SRV||S.demo)return `<div class="panel"><h2><span class="ic">🍎</span>Observaciones del colegio</h2><p class="muted">En la versión publicada, usted genera un enlace para el docente: él escribe sus observaciones cada semana sin crear cuenta y usted las ve aquí.</p></div>`;
  if(S.obsKid!==k.id){S.obsKid=k.id;S.obs=null;cargarObs(k.id);}
  const L=(S.enlacesDoc||[]).filter(e=>e.kid_id===k.id&&e.activo),O=S.obs;
  return `<div class="panel"><h2><span class="ic">🍎</span>Observaciones del colegio</h2>
   <p>Cree un enlace para el docente de ${esc(k.nombre.split(" ")[0])}. Él escribe sus observaciones cada semana sin crear cuenta; solo ve el primer nombre del niño.</p>
   ${L.map(e=>`<div class="adj" style="font-size:.9rem"><strong>${esc(e.docente)}</strong> · desde ${fmtL(e.creado.slice(0,10))}<div class="acciones"><button class="btn sec small" data-copdoc="${esc(e.url||"")}">Copiar enlace</button><a class="btn wa small" style="text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent("Buenos días. Le comparto el enlace para registrar sus observaciones semanales de "+k.nombre.split(" ")[0]+" en NeuroGuIA: "+(e.url||""))}">Enviar por WhatsApp</a><button class="btn peligro small" data-revdoc="${e.id}">Desactivar</button></div></div>`).join("")}
   <form id="fDoc" class="row" style="align-items:end"><div><label class="f" for="dcN">Nombre del docente</label><input type="text" id="dcN" required></div><div><button class="btn">Crear enlace</button></div></form>
   <h3 style="margin-top:1rem">Lo que ha escrito el colegio</h3>
   ${O===null?`<p class="muted">Cargando…</p>`:(O||[]).length?(O||[]).slice().reverse().slice(0,12).map(o=>`<div class="adj"><strong>Semana del ${fmtL(o.semana||o.fecha)}</strong> · ${esc(o.docente||"")}<br><span class="muted">Participación ${o.participacion}/3 · Regulación ${o.regulacion}/3 · Comunicación ${o.comunicacion}/3 · Con compañeros ${o.pares}/3</span>${o.logros?`<br>✨ ${esc(o.logros)}`:""}${o.dificultades?`<br>⚠️ ${esc(o.dificultades)}`:""}${o.comentario?`<br>💬 ${esc(o.comentario)}`:""}</div>`).join(""):`<p class="muted">Aún no hay observaciones.</p>`}</div>`;
}
async function cargarObs(kidId){try{const d=await DB.doc(`${BASE}/obs_${kidId}`).get();S.obs=d.exists?(d.data().entries||[]):[];}catch(e){S.obs=[];}try{S.enlacesDoc=await api("GET","/api/docente/enlaces");}catch(e){S.enlacesDoc=[];}if(S.view==="Documentos")renderSuave();}
async function cargarDocentePublico(){try{S.docInfo=await api("GET","/api/docente/info/"+encodeURIComponent(S.docenteTok));}catch(e){S.docInfo={error:e.message};}render();}
function vDocentePublico(){
  const I=S.docInfo;const cab=`<div class="entrada" style="max-width:620px"><h1>🧩 Neuro<span style="color:#1866B0">GuIA</span></h1><p class="lema">Observaciones del colegio</p>`;
  if(!I)return cab+`<p class="muted">Cargando…</p></div>`;
  if(I.error)return cab+`<div class="alert">${esc(I.error)}</div></div>`;
  if(S.docEnviado)return cab+`<h2>¡Gracias, ${esc(I.docente)}!</h2><p>Su observación llegó a la familia de ${esc(I.nino)}. Puede usar el mismo enlace la próxima semana.</p></div>`;
  const esc3=(id,t)=>`<label class="f">${t}</label><div class="chips">${[["0","Muy difícil"],["1","Con dificultad"],["2","Bien"],["3","Muy bien"]].map(([v,l])=>`<label class="check" style="margin:.2rem"><input type="radio" name="${id}" value="${v}" ${v==="2"?"checked":""}><span>${l}</span></label>`).join("")}</div>`;
  return cab+`<p>Docente: <strong>${esc(I.docente)}</strong> · Estudiante: <strong>${esc(I.nino)}</strong></p><form id="fObsPub">
   <label class="f" for="obS">Semana del</label><input type="date" id="obS" value="${hoy()}" max="${hoy()}">
   ${esc3("op","Participación en clase")}${esc3("or","Manejo de emociones y conducta")}${esc3("oc","Comunicación")}${esc3("opa","Relación con compañeros")}
   <label class="f" for="obL" style="margin-top:.6rem">Logros de la semana</label><textarea id="obL"></textarea>
   <label class="f" for="obD" style="margin-top:.6rem">Dificultades o situaciones a revisar</label><textarea id="obD"></textarea>
   <label class="f" for="obC" style="margin-top:.6rem">Comentario para la familia</label><textarea id="obC"></textarea>
   <div class="acciones"><button class="btn">Enviar a la familia</button></div></form>
   <p class="muted" style="font-size:.8rem">Información reservada sobre un menor de edad: úsela solo para su acompañamiento escolar.</p></div>`;
}
/* ---- Agenda de la IPS ---- */
function vAgendaIPS(){
  if(!SRV||S.demo)return `<div class="panel"><h2>Agenda</h2><p class="muted">En la versión publicada, aquí la IPS publica los horarios disponibles y las familias escogen uno al pedir la cita.</p></div>`;
  if(!S.agendaIPS){S.agendaIPS={slots:[]};DB.doc("agenda/cupos").get().then(d=>{S.agendaIPS=d.exists?d.data():{slots:[]};render();}).catch(()=>{});}
  const L=(S.agendaIPS.slots||[]).filter(s=>s.fecha>=hoy()).sort((a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora));
  return `<div class="panel"><h2>Horarios disponibles para las familias</h2>
   <form id="fSlot" class="row" style="align-items:end"><div><label class="f" for="slF">Fecha</label><input type="date" id="slF" min="${hoy()}" required></div><div><label class="f" for="slH">Hora</label><input type="time" id="slH" required></div>
   <div><label class="f" for="slS">Servicio</label><select id="slS">${["Programa de neurodivergencia (especialista en neurodivergencia)","Medicina / neuropediatría","Psicología","Neuropsicología","Terapia ocupacional","Fonoaudiología","Orientación familiar"].map(x=>`<option>${x}</option>`).join("")}</select></div>
   <div><label class="f" for="slM">Modalidad</label><select id="slM"><option>Telemedicina</option><option>Presencial en Santa Marta</option></select></div><div><label class="f" for="slP">Profesional</label><input type="text" id="slP"></div><div><button class="btn">Publicar horario</button></div></form>
   <div class="tablewrap" style="margin-top:.8rem"><table><tr><th>Fecha</th><th>Hora</th><th>Servicio</th><th>Profesional</th><th>Estado</th><th></th></tr>${L.map(s=>`<tr><td>${fmtL(s.fecha)}</td><td>${esc(s.hora)}</td><td>${esc(s.servicio)} · ${esc(s.modalidad)}</td><td>${esc(s.profesional||"")}</td><td>${s.reservado?`<span class="lvl m">Reservado: ${esc(s.reservado.nombre||"")}</span>`:`<span class="lvl b">Libre</span>`}</td><td>${s.reservado?"":`<button class="btn peligro small" data-slotdel="${s.id}">Quitar</button>`}</td></tr>`).join("")||`<tr><td colspan="6" class="muted">No hay horarios publicados.</td></tr>`}</table></div></div>`;
}
async function guardarAgenda(){try{await DB.doc("agenda/cupos").set(S.agendaIPS);render();}catch(e){toast("No se pudo guardar la agenda",1);}}
async function cargarCitasLibres(){if(!SRV||S.demo||!SES?.familia)return;try{S.citasLibres=await api("GET","/api/agenda/libres");}catch(e){S.citasLibres=[];}if(S.view==="Solicite ayuda médica")renderSuave();}
function panelCitasLibres(){
  if(!SRV||S.demo)return "";if(!S.citasLibres){S.citasLibres=[];cargarCitasLibres();}
  const L=S.citasLibres.slice(0,8);if(!L.length)return "";
  return `<div class="panel c1"><h2><span class="ic">📅</span>Citas disponibles en la IPS</h2><p class="muted">Escoja un horario y envíe la solicitud: queda reservado para usted.</p>${L.map(s=>`<div class="adj" style="display:flex;justify-content:space-between;gap:.5rem;flex-wrap:wrap;align-items:center"><span><strong>${fmtL(s.fecha)} · ${esc(s.hora)}</strong><br><span class="muted">${esc(s.servicio)} · ${esc(s.modalidad)}${s.profesional?" · "+esc(s.profesional):""}</span></span><button class="btn small" id="openIps" data-slot="${s.id}">Escoger</button></div>`).join("")}</div>`;
}
/* ---- Accesibilidad y avisos en el celular ---- */
function panelAccesibilidad(){const c=S.cuenta||{};
  return `<div class="panel c3"><h2><span class="ic">👓</span>Lectura y avisos</h2>
   <label class="check"><input type="checkbox" id="acLetra" ${c.letraGrande?"checked":""}><span>Letra más grande en toda la app</span></label>
   <label class="check"><input type="checkbox" id="acVoz" ${c.lectura?"checked":""}><span>Mostrar el botón 🔊 <strong>Leer</strong> arriba, para escuchar la pantalla en voz alta</span></label>
   ${SRV&&!S.demo?`<div class="acciones"><button class="btn sec" id="acPush">🔔 Activar avisos en este celular</button></div><p class="muted" style="font-size:.85rem">Le avisa la hora de cada medicamento y las novedades de la IPS aunque la app esté cerrada. En iPhone primero instale la app en la pantalla de inicio.</p>`:""}</div>`;}
const b64aU8=s=>{const p="=".repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,"+").replace(/_/g,"/"));return Uint8Array.from([...b].map(c=>c.charCodeAt(0)));};
async function activarPush(){
  try{if(!("serviceWorker" in navigator)||!("PushManager" in window)){toast("Este navegador no permite avisos. En iPhone, primero instale la app en la pantalla de inicio.",1);return;}
    const per=await Notification.requestPermission();if(per!=="granted"){toast("Sin permiso no se pueden enviar avisos",1);return;}
    const reg=await navigator.serviceWorker.ready,{clave}=await api("GET","/api/push/clave");
    const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64aU8(clave)});
    await api("POST","/api/push/suscribir",{sub:sub.toJSON()});toast("¡Listo! Este celular recibirá los avisos");}catch(e){toast("No se pudieron activar los avisos: "+(e.message||""),1);}}
let hablando=false;
document.addEventListener("click",e=>{const b=e.target.closest("button,[data-copdoc]");if(!b)return;
  if(b.id==="btnVoz"){if(hablando){speechSynthesis.cancel();hablando=false;b.textContent="🔊 Leer";return;}const u=new SpeechSynthesisUtterance((document.getElementById("main").innerText||"").slice(0,4000));u.lang="es-CO";u.rate=0.95;u.onend=()=>{hablando=false;b.textContent="🔊 Leer";};speechSynthesis.speak(u);hablando=true;b.textContent="⏹ Detener";return;}
  if(b.id==="acPush"){activarPush();return;}
  if(b.id==="pdfPeticion"){pdfPeticion();return;} if(b.id==="pdfCartaPiar"){pdfCartaPiar();return;}
  if(b.dataset.ruta){const c=S.cuenta;c.ruta=c.ruta||{};if(c.ruta[b.dataset.ruta])delete c.ruta[b.dataset.ruta];else{c.ruta[b.dataset.ruta]=hoy();}if(!c.rutaInicio)c.rutaInicio=kid()?.inicio||hoy();saveCuenta();render();if(c.ruta[b.dataset.ruta])toast("¡Semana completada! 🎉");return;}
  if(b.dataset.copdoc!==undefined){navigator.clipboard?.writeText(b.dataset.copdoc).then(()=>toast("Enlace copiado")).catch(()=>prompt("Copie el enlace:",b.dataset.copdoc));return;}
  if(b.dataset.revdoc){api("DELETE","/api/docente/enlace/"+b.dataset.revdoc).then(()=>{toast("Enlace desactivado: el docente ya no puede escribir");cargarObs(kid().id);}).catch(er=>toast(er.message,1));return;}
  if(b.dataset.slotdel){S.agendaIPS.slots=S.agendaIPS.slots.filter(s=>s.id!==b.dataset.slotdel);guardarAgenda();return;}
});
document.addEventListener("change",e=>{if(e.target.id==="acLetra"||e.target.id==="acVoz"){S.cuenta[e.target.id==="acLetra"?"letraGrande":"lectura"]=e.target.checked;saveCuenta();render();}});
document.addEventListener("submit",async e=>{const f=e.target;
  if(f.id==="fDoc"){e.preventDefault();try{await api("POST","/api/docente/enlace",{kidId:kid().id,nombre:kid().nombre,docente:vv("dcN")});toast("Enlace creado: cópielo o envíelo por WhatsApp al docente");cargarObs(kid().id);}catch(er){toast(er.message,1);}return;}
  if(f.id==="fObsPub"){e.preventDefault();const g=n=>f.querySelector(`input[name="${n}"]:checked`)?.value||"2";try{await api("POST","/api/docente/obs/"+encodeURIComponent(S.docenteTok),{semana:vv("obS")||hoy(),participacion:g("op"),regulacion:g("or"),comunicacion:g("oc"),pares:g("opa"),logros:vv("obL"),dificultades:vv("obD"),comentario:vv("obC")});S.docEnviado=true;render();}catch(er){toast(er.message,1);}return;}
  if(f.id==="fSlot"){e.preventDefault();S.agendaIPS.slots=S.agendaIPS.slots||[];S.agendaIPS.slots.push({id:"sl"+Date.now(),fecha:vv("slF"),hora:vv("slH"),servicio:vv("slS"),modalidad:vv("slM"),profesional:vv("slP"),reservado:null});guardarAgenda();toast("Horario publicado: las familias ya pueden escogerlo");return;}
});
/* ================= Planes y módulos (Market) ================= */
function vMarket(){
  const c=S.cuenta||{},pl=c.plan||"Básico",ped=(S.pedido||[]).filter(id=>MODS.find(m=>m.id===id)&&!tieneMod(id)),tot=ped.reduce((a,id)=>a+MODS.find(m=>m.id===id).v,0);
  S.pedido=ped;
  return textoPlay()+`<div class="panel c1"><h2><span class="ic">📆</span>1. Plan de la familia</h2><p>Por familia, con hijos ilimitados. Elija pagar <strong>cada mes</strong> o <strong>una sola vez al año</strong> (mucho más barato). El pago anual cubre 12 meses y, si no se renueva, la cuenta se cierra el mismo día en que vence. Puede pasar a un plan superior cuando quiera${!S.demo&&estadoCuenta().t==="prueba"?"; durante la prueba gratis el cambio no cuesta nada":""}.</p>
   <div class="planes">${PLANES.map(p=>`<div class="plan ${p.n===pl?"actual":""}"><h3 style="margin:0">${p.n}</h3><div class="precio">${p.precio}<span class="muted" style="font-size:.95rem"> al mes</span></div><p style="margin:.2rem 0 .5rem"><strong>o ${money(p.a)} al año</strong> <span class="muted" style="font-size:.85rem">(un solo pago; ahorra ${money(p.v*12-p.a)})</span></p><p style="font-size:.92rem">${p.d}</p>
    <div class="acciones">${p.n===pl?`<span class="lvl b">Su plan actual${S.cuenta?.ciclo==="anual"?" · anual":""}</span>`:RANGO[p.n]>RANGO[pl]?`<button class="btn small" data-subir="${p.n}">Pasar a ${p.n}</button>`:`<span class="muted" style="font-size:.85rem">Plan inferior</span>`}${S.demo||RANGO[p.n]<RANGO[pl]||(p.n!==pl&&S.cuenta?.ciclo==="anual"&&estadoCuenta().t==="activa")?"":`<button class="btn sec small" data-anual="${p.n}">Pagar 1 año: ${money(p.a)}</button>`}</div></div>`).join("")}</div></div>
  <div class="row" style="align-items:flex-start"><div style="flex:2 1 420px"><div class="panel"><h2><span class="ic">🧺</span>2. Módulos adicionales</h2><p>Se pagan <strong>una sola vez</strong> y quedan activos en su cuenta. Agréguelos al pedido y pague todo junto.</p>
   <div class="mods">${MODS.map(m=>{const act=tieneMod(m.id),inc=m.incl.includes(pl),en=ped.includes(m.id),bloq=m.req&&RANGO[pl]<RANGO[m.req];
     return `<div class="mod-card ${act?"activo":""}"><span class="ico">${m.ico}</span><strong>${m.n}</strong><span style="font-size:.9rem">${m.d}</span><span class="precio" style="font-size:1.3rem">${money(m.v)} <span class="muted" style="font-size:.85rem">pago único</span></span>
     <span class="muted" style="font-size:.82rem">Incluido en: ${m.incl.join(" y ")}</span>
     ${act?`<span class="lvl b">${inc?"Incluido en su plan":"Activo en su cuenta"}</span>${m.vista&&menu().includes(m.vista)?`<button class="btn sec small" data-view="${m.vista}">Abrir</button>`:""}`:bloq?`<span class="muted" style="font-size:.85rem">Requiere el plan ${m.req} o superior</span>`:en?`<button class="btn sec small" data-quitmod="${m.id}">Quitar del pedido</button>`:`<button class="btn small" data-addmod="${m.id}">Agregar al pedido</button>`}</div>`}).join("")}</div></div></div>
   <div style="flex:1 1 260px"><div class="pedido"><h3 style="margin-top:0">🧾 Su pedido</h3>${ped.length?`<table>${ped.map(id=>{const m=MODS.find(x=>x.id===id);return `<tr><td>${m.ico} ${m.n}</td><td style="text-align:right">${money(m.v)}</td><td><button class="btn peligro small" data-quitmod="${id}" aria-label="Quitar">✕</button></td></tr>`}).join("")}<tr><td><strong>Total, pago único</strong></td><td style="text-align:right"><strong>${money(tot)}</strong></td><td></td></tr></table>
    <p class="muted" style="font-size:.85rem">Este valor se paga una sola vez. Lo único que se paga aparte es su plan (${(PLANES.find(p=>p.n===pl)||PLANES[0]).precio} al mes o ${money((PLANES.find(p=>p.n===pl)||PLANES[0]).a)} al año).</p>
    <div class="acciones"><button class="btn" id="pagarPedido">Pagar ${money(tot)}</button></div>`:`<p class="muted">Aún no ha agregado módulos.</p>`}</div></div></div>`;
}
function bloqueado(id){const m=MODS.find(x=>x.id===id),en=(S.pedido||[]).includes(id);
  return `<div class="panel c2" style="max-width:720px"><h2><span class="ic">🔒</span>${m.n}</h2><p>${m.d}</p><p class="precio">${money(m.v)} <span class="muted" style="font-size:1rem">pago único</span></p><p class="muted">Incluido en ${m.incl.join(" y ")}.</p>
   <div class="acciones">${en?`<button class="btn" data-view="Planes y módulos">Ver mi pedido</button>`:`<button class="btn" data-addmod="${id}">Agregar al pedido</button>`}<button class="btn sec" data-view="Planes y módulos">Ver planes y módulos</button></div></div>`;}
/* ================= Simulador de situaciones ================= */
const CASOS=[{"id":"c1","ico":"🛒","t":"Crisis en el supermercado","s":"En la fila de la caja hay música alta y mucha gente. Su hijo empieza a gritar, se tapa los oídos y se tira al piso.","o":[["Me agacho a su lado, hablo poco y lo llevo a un lugar más tranquilo.",3,"Es la mejor respuesta: reduce el ruido y la gente, y le da seguridad sin exigirle nada en plena crisis."],["Le explico con calma que debe portarse bien porque la gente lo está mirando.",1,"En plena crisis no puede procesar explicaciones; la sobrecarga sensorial no se resuelve con razones."],["Le digo que si no se levanta ya, no habrá televisión en toda la semana.",0,"Las amenazas aumentan la angustia: una crisis sensorial no es un berrinche ni se controla a voluntad."],["Le ofrezco sus audífonos o su objeto favorito y espero a su lado sin presionarlo.",2,"Buena opción: bajar el estímulo y acompañar ayuda. Si no basta, salir a un lugar tranquilo es el siguiente paso."]],"r":"Una crisis por sobrecarga sensorial no es mala conducta. Durante la crisis: seguridad, pocas palabras y menos estímulos. Después: anticipe las salidas, vaya en horas de menos gente y lleve protectores auditivos."},{"id":"c2","ico":"🌧️","t":"Se cancelaron los planes","s":"Iban al parque, pero empezó a llover. Su hijo llora y repite \"parque, parque\".","o":[["Lo distraigo rápido con otra cosa para que olvide el parque y no hablamos más del tema.",1,"Distraer puede calmar un momento, pero no le ayuda a entender el cambio y la angustia vuelve."],["Valido lo que siente (\"querías ir al parque\") y le doy dos opciones de juego en casa.",2,"Muy buena respuesta: nombrar la emoción y ofrecer opciones le devuelve algo de control."],["Le muestro en la agenda visual el cambio y cuándo iremos al parque.",3,"Es la mejor: ver el cambio y la nueva fecha le da previsibilidad, que es lo que más calma la angustia."],["Le digo que deje de llorar porque no es para tanto y que así es la vida.",0,"Minimizar lo que siente lo hace sentir incomprendido y suele prolongar el llanto."]],"r":"Los cambios inesperados angustian mucho a los niños con autismo. Use la agenda visual para mostrar el cambio, valide la emoción y ofrezca opciones concretas."}];
function vSim(){
  if(!tieneMod("sim"))return bloqueado("sim");
  const res=S.cuenta.sim||{},hechos=CASOS.filter(c=>res[c.id]).length,pts=CASOS.reduce((a,c)=>a+(res[c.id]?.p||0),0);
  if(S.casoAct){const c=CASOS.find(x=>x.id===S.casoAct),r=S.casoResp;
    return `<button class="volver" id="casoVolver">← Volver a las situaciones</button><div class="panel c1"><h2><span class="ic">${c.ico}</span>${c.t}</h2><p style="font-size:1.1rem">${esc(c.s)}</p><h3>¿Qué haría usted?</h3>
     ${c.o.map((o,i)=>{const cls=r===undefined?"":o[1]===3?"ok":i===r?(o[1]===2?"med":"mal"):"";return `<button class="opcion ${cls}" data-resp="${i}" ${r!==undefined?"disabled":""}>${esc(o[0])}${r!==undefined&&(i===r||o[1]===3)?`<br><span style="font-size:.92rem">${o[1]===3?"✅ ":i===r&&o[1]===2?"👍 ":"⚠️ "}${esc(o[2])}</span>`:""}</button>`}).join("")}
     ${r!==undefined?`<div class="panel c2" style="margin-top:1rem"><h3>💡 Lo que recomiendan los especialistas</h3><p>${esc(c.r)}</p></div>
     <div class="acciones">${CASOS.findIndex(x=>x.id===c.id)<CASOS.length-1?`<button class="btn" data-caso="${CASOS[CASOS.findIndex(x=>x.id===c.id)+1].id}">Siguiente situación →</button>`:""}<button class="btn sec" id="casoVolver2">← Volver a las situaciones</button></div>`:""}</div>`;}
  const muestra=SRV&&(S.demo||!S.cont_sim);
  return `${muestra?`<div class="adj" style="background:#E8F1FA">${S.demo?"Demostración: aquí ve 2 de las 8 situaciones del módulo completo.":"Cargando todas las situaciones…"}</div>`:""}<div class="panel c2"><h2><span class="ic">🎯</span>Practique cómo responder</h2><p>Lea cada situación y escoja lo que haría. Verá qué tan acertada fue su respuesta y lo que recomiendan los especialistas. Puede repetirlas cuando quiera.</p>
   <div class="stat"><div><strong>${hechos} de ${CASOS.length}</strong>situaciones resueltas</div><div><strong>${hechos?Math.round(pts/(hechos*3)*100):0}%</strong>de acierto</div></div></div>
   <div style="display:grid;gap:.7rem">${CASOS.map(c=>`<button class="caso ${res[c.id]?"hecho":""}" data-caso="${c.id}"><span class="ico">${c.ico}</span><span><strong>${c.t}</strong><br><span class="muted" style="font-size:.9rem">${res[c.id]?(res[c.id].p===3?"✅ Respuesta ideal":"Resuelta · puede intentarlo de nuevo"):"Sin resolver"}</span></span></button>`).join("")}</div>
   <p class="muted" style="font-size:.85rem;margin-top:1rem">Situaciones de orientación general para familias; no reemplazan la valoración de un profesional.</p>`;
}
/* ================= Historias sociales ================= */
const HIST=[{"id":"h1","ico":"🏥","t":"Voy al médico","p":[["🏥","Hoy {n} va al médico."],["🪑","Primero espero en la sala. Puedo llevar mi juguete favorito."],["👩‍⚕️","El médico me saluda y me pregunta cómo estoy."],["🩺","El médico escucha mi corazón con un aparato frío. No duele."],["👄","A veces me mira la boca y los oídos. Me quedo quieto un momento."],["⭐","Cuando termina, vuelvo a casa. ¡Lo hice muy bien!"]]},{"id":"h2","ico":"🦷","t":"Voy al odontólogo","p":[["🦷","Hoy {n} va al odontólogo, que cuida los dientes."],["💺","Me siento en una silla que sube y baja."],["💡","Hay una luz brillante. Puedo cerrar los ojos o usar gafas."],["🪥","El odontólogo cuenta y limpia mis dientes. Hace un ruido suave."],["✋","Si necesito una pausa, levanto la mano."],["⭐","Al terminar, mis dientes quedan limpios. ¡Muy bien!"]]}];
function vHist(){
  if(!tieneMod("hist"))return bloqueado("hist");
  const k=kid(),n=esc(k.nombre.split(" ")[0]);
  if(S.histAct){const H=HIST.find(x=>x.id===S.histAct);
    return `<button class="volver" id="histVolver">← Volver a las historias</button><div class="panel c1"><h2><span class="ic">${H.ico}</span>${H.t}</h2>
     ${H.p.map(([e,t],i)=>`<div class="hist-pag"><span class="em">${e}</span><p>${esc(t).replace("{n}",n)}</p><span class="muted" style="font-size:.8rem">${i+1} de ${H.p.length}</span></div>`).join("")}
     <div class="acciones"><button class="btn" data-leerhist="${H.id}">🔊 Leer en voz alta</button><button class="btn sec" data-pdfhist="${H.id}">Descargar PDF</button></div></div>`;}
  return `<div class="panel c2"><h2><span class="ic">📖</span>Historias para anticipar</h2><p><strong>¿Qué es una historia social?</strong> Un cuento corto con dibujos que le explica al niño, paso a paso, qué va a pasar en una situación nueva. Saber qué esperar le quita miedo.</p><p>Léalas con ${n} unos días antes de la situación, con calma y varias veces. Cada historia lleva su nombre.</p>${SRV&&(S.demo||!S.cont_hist)?`<p class="muted">${S.demo?"Demostración: aquí ve 2 de las 6 historias del módulo completo.":"Cargando todas las historias…"}</p>`:""}</div>
   <div style="display:grid;gap:.7rem">${HIST.map(H=>`<button class="caso" data-hist="${H.id}"><span class="ico">${H.ico}</span><span><strong>${H.t}</strong><br><span class="muted" style="font-size:.9rem">${H.p.length} páginas</span></span></button>`).join("")}</div>`;
}
function hablar(t){try{const u=new SpeechSynthesisUtterance(t);u.lang="es-CO";u.rate=.9;speechSynthesis.cancel();speechSynthesis.speak(u);}catch(e){toast("Este dispositivo no permite leer en voz alta.",1);}}
/* ================= Comunicador ================= */
const COM=[["Necesito",[["🚽","Quiero ir al baño"],["💧","Tengo sed"],["🍽️","Tengo hambre"],["😴","Estoy cansado"],["🤕","Me duele"],["🆘","Necesito ayuda"],["🛑","Para, por favor"],["🔇","Hay mucho ruido"]]],
 ["Me siento",[["😀","Estoy feliz"],["😢","Estoy triste"],["😠","Estoy enojado"],["😨","Tengo miedo"],["😐","Estoy bien"],["🤗","Quiero un abrazo"]]],
 ["Quiero comer",[["🍎","Manzana"],["🍌","Banano"],["🍞","Pan"],["🍚","Arroz"],["🍗","Pollo"],["🥛","Leche"],["🧃","Jugo"],["🍪","Galleta"]]],
 ["Quiero jugar",[["⚽","Pelota"],["🧸","Juguete"],["🎮","Videojuego"],["🎨","Pintar"],["🎵","Música"],["🛝","Parque"],["📺","Televisión"],["🧩","Rompecabezas"]]],
 ["Personas",[["👩","Mamá"],["👨","Papá"],["👵","Abuela"],["👴","Abuelo"],["👧","Hermana"],["👦","Hermano"],["👩‍🏫","Profesora"],["🧑‍⚕️","Doctor"]]],
 ["Palabras",[["✅","Sí"],["❌","No"],["➕","Más"],["🔚","Terminé"],["👋","Hola"],["🙏","Gracias"]]]];
function vCom(){
  if(!tieneMod("com"))return isTit()?bloqueado("com"):`<div class="panel empty">Este módulo no está activo.</div>`;
  const F=S.frase||[];
  return `${isTit()?`<div class="adj" style="font-size:.92rem"><strong>¿Cómo se usa?</strong> Los pictogramas son dibujos que representan palabras. El niño toca uno o varios y la app los dice en voz alta. Úselo con él muchas veces al día, en situaciones reales (antes de comer, al jugar), y celebre cada vez que lo use.</div>`:""}<div class="panel c2"><h2><span class="ic">🗣️</span>Toca los dibujos para hablar</h2><div class="frase" aria-live="polite">${F.length?F.map(x=>`<span title="${esc(x[1])}">${x[0]}</span>`).join(""):`<span class="muted" style="font-size:1rem">Aquí aparece lo que quiere decir</span>`}</div>
   <div class="acciones"><button class="btn" id="comHablar" ${F.length?"":"disabled"}>🔊 Decir</button><button class="btn sec" id="comBorrar" ${F.length?"":"disabled"}>Borrar</button></div></div>
   ${COM.map(([g,arr])=>`<h3>${g}</h3><div class="pictos">${arr.map(([e,t])=>`<button class="picto" data-com="${e}|${t}"><span>${e}</span>${t}</button>`).join("")}</div>`).join("")}`;
}
/* ================= Eventos ================= */
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const k=kid();
  if(b.dataset.view){document.body.classList.remove("menu-abierto");if(!S.demo&&(OCULTO[S.cuenta?.plan]||[]).includes(b.dataset.view)){S.view="Planes y módulos";saveUI();render();window.scrollTo(0,0);toast(b.dataset.view+" está incluida desde el plan Esencial. Puede cambiar de plan aquí.");return;}S.view=b.dataset.view;saveUI();render();window.scrollTo(0,0);return;}
  if(b.id==="demo"){cargarEjemplo();return;}
  if(b.id==="btnCompartir"){document.getElementById("dlgComp").showModal();return;}
  if(b.id==="verLect"){verLecturas();return;}   if(b.id==="compNativo"||b.id==="compNativo2"){compartirApp("nativo");return;}   if(b.dataset.comp){compartirApp(b.dataset.comp);return;}   if(b.id==="btnUrg"||b.dataset.urg){document.getElementById("dlgUrg").showModal();return;}
  if(b.id==="btnCrisis"){S.view="Plan de crisis";saveUI();render();window.scrollTo(0,0);return;}
  if(b.id==="pdfCrisis"){pdfCrisis();return;}
  if(b.id==="diaMas"){S.diaMas=true;render();return;}
  if(b.id==="pdfInforme"){pdfInforme();return;}
  if(b.dataset.sdias){S.statDias=+b.dataset.sdias;render();return;}
  if(b.dataset.quick){abrirQuick(b.dataset.quick);return;}
  if(b.dataset.step!==undefined){const i=+b.dataset.step;if(k.rutinaHoy.fecha!==hoy())k.rutinaHoy={fecha:hoy(),done:[]};const dn=k.rutinaHoy.done;
    if(dn.includes(i))k.rutinaHoy.done=dn.filter(x=>x!==i);else{dn.push(i);if(dn.length===k.rutina.length&&!k.rutinaHoy.estrella){k.rutinaHoy.estrella=true;k.estrellas=(k.estrellas||0)+1;toast("¡Terminaste tu rutina! Ganaste una estrella ⭐");}}
    save();render();return;}
  if(b.dataset.feel){const f=b.dataset.feel;k.diario.push({fecha:hoy(),animo:f,crisis:false,a:"",b:"",c:"",logro:"",quien:k.nombre});saveDia(k,hoy());
    document.getElementById("calm").innerHTML=["Preocupado","Enojado","Triste"].includes(f)?`<p><strong>Vamos a calmarnos:</strong> respira lento contando hasta 4, busca tu lugar tranquilo y pide ayuda a un adulto.</p>`:`<p>¡Gracias por contarnos!</p>`;toast("Guardado");return;}
  if(b.dataset.rutdel!==undefined){k.rutina.splice(+b.dataset.rutdel,1);k.rutinaHoy.done=[];save();render();return;}
  if(b.id==="ruAdd"){const t=document.getElementById("ruT").value.trim();if(!t){toast("Escriba el nombre del paso",1);return;}k.rutina.push({icon:S.ruSel||"⏰",txt:t});S.ruNom="";save();render();toast("Paso agregado a la rutina");return;}
  if(b.dataset.cuidel&&SRV){api("DELETE","/api/cuidadores/"+b.dataset.cuidel).then(()=>{toast("Cuidador quitado: ya no puede entrar");cargarCuidadores();}).catch(e=>toast(e.message,1));return;}
  if(b.dataset.cuidel){S.cuenta.cuidadores=S.cuenta.cuidadores.filter(c=>c.id!==b.dataset.cuidel);saveCuenta();render();toast("Cuidador quitado");return;}
  if(b.dataset.resf){S.resFiltro=b.dataset.resf;render();return;}
  if(b.dataset.resdel){k.resultados=k.resultados.filter(r=>r.id!==b.dataset.resdel);save();render();return;}
  if(b.dataset.ptab){S.panelTab=b.dataset.ptab;render();return;}
  if(b.dataset.pac){const [fid,kidId]=b.dataset.pac.split("|");abrirPaciente(fid,kidId);return;}
  if(b.id==="backPanel"){S.panelPac=null;render();return;}
  if(b.id==="addKid2"){document.getElementById("formKid").reset();document.getElementById("dlgKid").showModal();return;}

  if(b.id==="addKid"){document.getElementById("formKid").reset();document.getElementById("dlgKid").showModal();return;}
  if(b.id==="openIps"){document.getElementById("formIps").reset();
    document.getElementById("iTipo").innerHTML=(seguimientoDisponible()?`<option value="incluida">Consulta presencial incluida en Premium Plus (Santa Marta)</option>`:"")+`<option value="particular">Consulta particular (se paga aparte)</option>`;
    document.getElementById("iHijo").textContent=kid()?.nombre||"";
    if(b.dataset.psico){document.getElementById("iEsp").value="Psicología";document.getElementById("iMot").value="Apoyo psicológico para mí como cuidador(a). Me siento con carga alta.";document.getElementById("iHijo").textContent="mí (cuidador) · familia de "+(kid()?.nombre||"");}
    if(b.dataset.slot){const sl=(S.citasLibres||[]).find(x=>x.id===b.dataset.slot);if(sl){S.slotElegido=sl;document.getElementById("iEsp").value=sl.servicio;document.getElementById("iMod").value=sl.modalidad;document.getElementById("iMot").value="Cita elegida: "+fmtL(sl.fecha)+" a las "+sl.hora+(sl.profesional?" con "+sl.profesional:"")+". Motivo: ";}}else S.slotElegido=null;
    document.getElementById("dlgIps").showModal();return;}
  if(b.id==="pdfCol"||b.id==="pdfDest"){pdfDest();return;}
  if(b.id==="pdfMed"){pdfMedico();return;}
  if(b.dataset.medtog){const m=k.meds.find(x=>x.id===b.dataset.medtog);m.activo=!m.activo;save();render();return;}
  if(b.dataset.recdel){k.recs=k.recs.filter(x=>x.id!==b.dataset.recdel);save();render();return;}
  if(b.dataset.leida!==undefined){const i=+b.dataset.leida;k.leidas=k.leidas.includes(i)?k.leidas.filter(x=>x!==i):[...k.leidas,i];save();render();return;}
});
document.addEventListener("change",e=>{
  const el=e.target,k=kid();
  if(el.id==="kidSel"){S.cur=el.value;saveUI();render();return;}
  if(el.id==="perfilSel"){const val=el.value;
    if(SRV&&!S.demo&&val!=="nino"&&S.perfil?.tipo==="nino"&&S.cuenta.pin){S.volverA=val;document.getElementById("pinIn").value="";document.getElementById("dlgPin").showModal();el.value="nino";return;}
    if(SRV&&!S.demo&&val!=="nino"){S.perfil=val==="titular"?{tipo:"titular"}:val==="ips"?{tipo:"ips"}:{tipo:"cuidador",id:val.slice(2)};S.view=menu()[0];saveUI();render();return;}
    if(val==="titular"){if(!isTit()&&!esIps()&&S.cuenta.pin&&!S.demo){document.getElementById("pinIn").value="";document.getElementById("dlgPin").showModal();el.value=S.perfil.tipo==="nino"?"nino":"c:"+S.perfil.id;return;}S.perfil={tipo:"titular"};}
    else if(val==="nino"){S.perfil={tipo:"nino"};}else if(val==="ips"){S.perfil={tipo:"ips"};S.panelPac=null;}else S.perfil={tipo:"cuidador",id:val.slice(2)};
    S.view=menu()[0];saveUI();render();window.scrollTo(0,0);if(!isTit()&&!esIps()&&!S.cuenta.pin&&!S.demo)toast("Consejo: ponga una clave al titular en Mi cuenta");else toast("Ahora usa la app como "+perfilNombre());return;}
  if(el.dataset.preg!==undefined){k.preguntas=el.value;save();return;}
  if(el.dataset.estado){const [fid,sid]=el.dataset.estado.split("|");cambiarEstado(fid,sid,"estado",el.value);return;}
  if(el.dataset.nota){const [fid,sid]=el.dataset.nota.split("|");cambiarEstado(fid,sid,"nota",el.value);return;}
  if(el.id==="shareKid"){const on=el.checked;k.compartir=on;save();render();syncIps().then(ok=>{if(ok)toast(on?"Historia compartida con la IPS":"Listo: la IPS ya no ve esta historia");else{S.needSync=true;toast("No se pudo aplicar el cambio ahora. Se reintentará solo; revise su conexión.",1);}});return;}
  if(el.dataset.toma){if(el.checked)k.tomas[el.dataset.toma]=true;else delete k.tomas[el.dataset.toma];save();render();return;}
  if(el.dataset.rec){const r=k.recs.find(x=>x.id===el.dataset.rec);r.hechos=r.hechos||[];r.hechos=el.checked?[...r.hechos,hoy()]:r.hechos.filter(x=>x!==hoy());save();render();return;}
  if(el.dataset.doc){k.docSel[el.dataset.doc]=el.checked;save();render();return;}
  if(el.dataset.docnota!==undefined){k.docNota=el.value;save();render();return;}
  if(el.dataset.docmeds!==undefined){k.docMeds=el.checked;save();render();return;}
});
document.addEventListener("submit",e=>{
  const f=e.target,k=kid();if(["formKid","formIps","formQuick","formPin"].includes(f.id)||f.method==="dialog")return;e.preventDefault();
  const v=id=>document.getElementById(id)?.value?.trim()||"";
  if(f.id==="fBien"){S.cuenta={acudiente:v("bA"),telefono:v("bT"),plan:"Esencial",consent:{version:"1.0",fecha:hoy(),momento:new Date().toISOString()},creada:hoy()};saveCuenta();S.view="Inicio";render();toast("Bienvenido");return;}
  if(f.id==="fRes"){k.resultados.push({id:"x"+Date.now(),fecha:v("xF")||hoy(),tipo:v("xT"),nombre:v("xN"),lugar:v("xL"),resultado:v("xR"),conclusion:v("xC")});save();render();toast("Resultado guardado en el historial. Saldrá en el resumen para la cita médica");return;}
  if(f.id==="fEvo"){guardarEvol({id:"e"+Date.now(),fecha:v("eF")||hoy(),especialidad:v("eE"),tipo:v("eTi"),profesional:v("eP"),registro:v("eRg"),metas:v("eMt"),motivo:v("eM"),hallazgos:v("eH"),analisis:v("eA"),plan:v("ePl"),recomendaciones:v("eR"),proximo:v("eX")});return;}
  if(f.id==="fCrisis"){const c=k.crisisPlan;c.senales=v("cpS");c.calma=v("cpC");c.evitar=v("cpE");c.pasos=v("cpP");c.medico=v("cpM");c.contactos=c.contactos.map((x,i)=>({n:v("cpN"+i),t:v("cpT"+i)}));save();render();toast("Plan de crisis guardado. Siguiente paso: descargue la tarjeta en PDF y compártala con abuelos y cuidadores");return;}
  if(f.id==="fBienestar"){const sc=BIEN_ITEMS.map((q,i)=>+(f.querySelector(`input[name="bi${i}"]:checked`)?.value||0));S.cuenta.bienestar2=(S.cuenta.bienestar2||[]).filter(b=>b.fecha.slice(0,7)!==hoy().slice(0,7));S.cuenta.bienestar2.push({fecha:hoy(),sc});saveCuenta();render();window.scrollTo({top:0,behavior:"smooth"});toast("Resultado listo: véalo arriba");return;}
  if(f.id==="fCuid"&&SRV){api("POST","/api/cuidadores",{nombre:v("cuN"),parentesco:v("cuP"),correo:v("cuC").toLowerCase()}).then(()=>{toast("Invitación enviada: el cuidador recibe un correo para crear su contraseña");cargarCuidadores();}).catch(e=>toast(e.message,1));return;}
  if(f.id==="fCuid"){if((S.cuenta.cuidadores||[]).length>=(tieneMod("cuid")?8:3)){toast("Llegó al límite de cuidadores de su plan",1);return;}S.cuenta.cuidadores=[...(S.cuenta.cuidadores||[]),{id:"c"+Date.now(),nombre:v("cuN"),parentesco:v("cuP")}];saveCuenta();render();toast("Cuidador agregado");return;}
  if(f.id==="fPin"){const pn=v("pinN");if(!/^\d{4}$/.test(pn)){toast("La clave debe tener 4 números");return;}S.cuenta.pin=pn;saveCuenta();render();toast("Clave guardada");return;}
  if(f.id==="fCta"){S.cuenta.acudiente=v("cA");S.cuenta.telefono=v("cT");saveCuenta();render();toast("Datos guardados");return;}
  if(f.id==="fDia"){const id="d"+Date.now();k.diario.push({id,fecha:v("dF")||hoy(),animo:v("dA"),sueno:v("dS"),comida:v("dC"),logro:v("dL"),crisis:document.getElementById("dX").checked,a:v("d1"),b:v("d2"),c:v("d3"),quien:perfilNombre()});if(v("dL"))k.estrellas=(k.estrellas||0)+1;save();saveDia(k,v("dF")||hoy());S.ultimoReg=id;render();toast("Registro guardado: quedó resaltado en el historial");setTimeout(()=>document.getElementById("regNuevo")?.scrollIntoView({behavior:"smooth",block:"center"}),80);return;}
  if(f.id==="fMed"){const cant=parseFloat(String(v("mC")).replace(",","."));if(!(cant>0)){toast("Escriba la cantidad de cada toma",1);return;}
    const fr=v("mF"),horas=fr==="0"?[]:[...document.querySelectorAll(".mHora")].map(x=>x.value).filter(Boolean);
    if(fr!=="0"&&(horas.length!==+fr||new Set(horas).size!==horas.length)){toast("Revise las horas: deben ser "+fr+" horas distintas",1);return;}
    const u=v("mU"),cs=String(cant).replace(".",",");
    k.meds.push({id:"m"+Date.now(),nombre:v("mN"),cant,unidad:u,dosis:`${cs} ${u}`,horas:horas.sort(),veces:+fr,medico:v("mM"),ind:v("mI"),activo:true,inicio:v("mDesde")||hoy()});save();render();toast("Medicamento guardado. Agréguelo a la alarma del celular para que suene aunque la app esté cerrada.");return;}
  if(f.id==="fEfe"){if(!v("eT")){toast("Escriba la nota",1);return;}k.efectos=k.efectos||[];k.efectos.push({fecha:hoy(),t:v("eT")});save();render();toast("Nota guardada");}
  if(f.id==="fRec"){k.recs.push({id:"r"+Date.now(),titulo:v("rT"),tipo:v("rTi"),fecha:v("rF")||hoy(),hora:v("rH")||"08:00",rep:v("rR"),hechos:[]});save();render();toast("Recordatorio guardado: está en la lista de abajo");}
  if(f.id==="fEval"){const sc={};for(const d in DOM)sc[d]=[0,1,2,3,4].map(i=>+(f.querySelector(`input[name="${d}${i}"]:checked`)?.value||0));
    const ev={sc,fort:[...f.querySelectorAll('input[name="fort"]:checked')].map(x=>x.value),fecha:hoy()};
    k.evals=k.evals.filter(x=>x.fecha.slice(0,7)!==hoy().slice(0,7));k.evals.push(ev);k.eval=ev;save();render();window.scrollTo({top:0,behavior:"smooth"});toast("Evaluación del "+fmtL(hoy())+" guardada: vea el resultado");}
});
document.getElementById("dlgKid").addEventListener("close",e=>{if(e.target.returnValue!=="ok")return;const n=document.getElementById("kNom").value.trim();if(!n)return;
  const k=newKid(n,document.getElementById("kEdad").value,document.getElementById("kNivel").value,document.getElementById("kGrado").value,document.getElementById("kCol").value);
  const gv=id=>document.getElementById(id).value.trim();Object.assign(k,{tipoDoc:gv("kTD"),documento:gv("kND"),fechaNac:gv("kFN"),diagnostico:gv("kDx"),eps:gv("kEPS"),alergias:gv("kAl"),medico:gv("kMT"),terapias:gv("kTer")});
  k.inicio=hoy();migrate(k);S.kids.push(k);S.cur=k.id;S.view="Inicio";save();render();window.scrollTo(0,0);toast(k.nombre+" quedó registrado. Su seguimiento empieza hoy.");});
document.getElementById("dlgIps").addEventListener("close",e=>{if(e.target.returnValue!=="ok")return;enviarSolicitud();});
let QT=null;
function abrirQuick(t){
  const k=kid(),now={bien:"Muy bien",regular:"Regular",dificil:"Difícil"};
  if(now[t]){k.diario.push({fecha:hoy(),animo:now[t],crisis:false,a:"",b:"",c:"",logro:"",quien:perfilNombre(),rapido:true,id:"d"+Date.now()});saveDia(k,hoy());render();toast("Registrado en el diario de hoy");return;}
  QT=t;const B=document.getElementById("qBody");
  document.getElementById("qTitle").textContent={crisis:"Registrar una crisis",sueno:"Durmió mal",logro:"Registrar un logro"}[t];
  B.innerHTML=t==="crisis"?`<label class="f" for="q1">¿Qué pasó antes? (opcional)</label><input type="text" id="q1" placeholder="Ej. cambio de planes"><label class="f" for="q2" style="margin-top:.6rem">¿Qué hizo?</label><input type="text" id="q2"><label class="f" for="q3" style="margin-top:.6rem">¿Qué le ayudó a calmarse?</label><input type="text" id="q3">`
   :t==="sueno"?`<label class="f" for="q1">¿Cuántas horas durmió?</label><input type="number" id="q1" min="0" max="16" step=".5" value="6">`
   :`<label class="f" for="q1">¿Qué logró?</label><input type="text" id="q1" placeholder="Ej. pidió ayuda con palabras">`;
  document.getElementById("dlgQuick").showModal();
}
document.getElementById("dlgQuick").addEventListener("close",e=>{if(e.target.returnValue!=="ok"||!QT)return;const k=kid(),g=id=>document.getElementById(id)?.value?.trim()||"";
  if(QT==="crisis")k.diario.push({fecha:hoy(),animo:"Irritable",crisis:true,a:g("q1"),b:g("q2"),c:g("q3"),logro:"",quien:perfilNombre(),rapido:true,id:"d"+Date.now()});
  if(QT==="sueno")k.diario.push({fecha:hoy(),animo:"Cansado",sueno:g("q1"),crisis:false,a:"",b:"",c:"",logro:"",quien:perfilNombre(),rapido:true,id:"d"+Date.now()});
  if(QT==="logro"){if(!g("q1"))return;k.diario.push({fecha:hoy(),animo:"Muy bien",crisis:false,a:"",b:"",c:"",logro:g("q1"),quien:perfilNombre(),rapido:true,id:"d"+Date.now()});k.estrellas=(k.estrellas||0)+1;save();}
  saveDia(k,hoy());QT=null;render();toast("Registrado en el diario de hoy");});
document.getElementById("dlgPin").addEventListener("close",e=>{if(e.target.returnValue!=="ok")return;
  if(document.getElementById("pinIn").value===S.cuenta.pin){const va=S.volverA;S.volverA=null;S.perfil=SRV&&va?(va==="titular"?{tipo:"titular"}:{tipo:"cuidador",id:va.slice(2)}):{tipo:"titular"};S.view="Inicio";saveUI();render();toast("Bienvenido, "+(S.cuenta.acudiente||""));}else toast("Clave incorrecta");});
document.getElementById("dlgUrg").addEventListener("close",e=>{if(e.target.returnValue==="crisis"&&kid()&&S.perfil?.tipo!=="nino"){S.view="Plan de crisis";saveUI();render();}});

/* ================= Eventos v7 ================= */
/* el botón ☰ Menú solo aparece cuando hay secciones que mostrar (no en la pantalla de entrada) */
(()=>{const m=document.getElementById("menu"),b=document.getElementById("btnMenu");const ver=()=>{const hay=!!m.querySelector("button[data-view]");b.style.display=hay?"":"none";if(!hay)document.body.classList.remove("menu-abierto");};new MutationObserver(ver).observe(m,{childList:true});ver();})();
document.addEventListener("click",e=>{
  if(e.target.closest("#btnMenu")){document.body.classList.toggle("menu-abierto");return;}
  if(e.target.id==="velo"||e.target.closest("#menu button")){document.body.classList.remove("menu-abierto");}
  const ir=e.target.closest("[data-ir]");if(ir){S.view=(!S.demo&&(OCULTO[S.cuenta?.plan]||[]).includes(ir.dataset.ir))?"Diario":ir.dataset.ir;saveUI();render();window.scrollTo(0,0);}
});
const vv=id=>document.getElementById(id)?.value?.trim()||"";
document.addEventListener("click",e=>{
  const b=e.target.closest("button");if(!b)return;const k=kid();
  if(b.dataset.ojo){const i=document.getElementById(b.dataset.ojo);if(i){i.type=i.type==="password"?"text":"password";b.textContent=i.type==="password"?"Mostrar":"Ocultar";}return;}
  if(b.dataset.ent){S.ent=b.dataset.ent;render();window.scrollTo(0,0);return;}
  if(b.id==="entDemo"){entrarDemo();return;}
  if(b.id==="entEntrar"){abrirSesion();S.view="Inicio";render();return;}
  if(b.id==="demoSalir"){salirDemo();return;}
  if(b.id==="demoCrear"){salirDemo();S.ent="crear";render();return;}
  if(b.id==="btnSalir"||b.id==="btnSalir2"){cerrarSesion();toast("Sesión cerrada");return;}
  if(b.id==="addKid3"){document.getElementById("formKid").reset();document.getElementById("dlgKid").showModal();return;}
  if(b.dataset.addmod){S.pedido=[...new Set([...(S.pedido||[]),b.dataset.addmod])];saveUI();render();toast("Agregado a su pedido");return;}
  if(b.dataset.quitmod){S.pedido=(S.pedido||[]).filter(x=>x!==b.dataset.quitmod);saveUI();render();toast("Quitado del pedido");return;}
  if(b.dataset.subir&&SRV&&!S.demo&&estadoCuenta().t==="prueba"){pagarSrv({tipo:"plan",plan:b.dataset.subir});return;}
  if(b.dataset.subir&&!S.demo&&estadoCuenta().t==="prueba"){S.cuenta.plan=b.dataset.subir;saveCuenta();render();toast("Ahora tiene el plan "+b.dataset.subir+". Durante la prueba no paga nada; al terminar pagará el nuevo valor.");return;}
  if(b.id==="bnfBtn"){const c=(document.getElementById("bnf1")||{}).value||"";if(!c.trim()){toast("Copie su código de egresado.");return;}b.disabled=true;api("POST","/api/beneficio/canjear",{codigo:c}).then(async r=>{await refrescarSesion();toast(r.ya?"Este código ya estaba activado en su cuenta.":"¡Listo! Tiene el plan "+r.plan+" gratis hasta el "+fmtL(r.pagadoHasta)+".");}).catch(e=>{b.disabled=false;toast(e.message);});return;}
  if(b.dataset.anual){pagarAnual(b.dataset.anual);return;}   if(b.id==="pagarMes"){pagarMensualidad();return;}
  if(b.dataset.subir&&PLAY&&!S.demo){comprarPlay(PLAY_SKU[b.dataset.subir]);return;}
  if(b.dataset.subir){const p=PLANES.find(x=>x.n===b.dataset.subir),act=PLANES.find(x=>x.n===S.cuenta.plan)||PLANES[0];S.pagoPend=null;abrirPago("plan",p.v,`Pasar del plan ${act.n} al plan <strong>${p.n}</strong>. Desde ahora su mensualidad será ${p.precio}. En la versión publicada, este mes solo se cobra la diferencia.`);S.pagoPend={tipo:"plan",plan:p.n,valor:p.v};return;}
  if(b.id==="pagarPedido"&&PLAY&&!S.demo){(async()=>{for(const id of [...(S.pedido||[])]){if(!(await comprarPlay("mod_"+id)))break;S.pedido=(S.pedido||[]).filter(x=>x!==id);saveUI();}render();})();return;}
  if(b.id==="pagarPedido"){const ped=S.pedido||[],tot=ped.reduce((a,id)=>a+MODS.find(m=>m.id===id).v,0);abrirPago("mods",tot,`Módulos: ${ped.map(id=>MODS.find(m=>m.id===id).n).join(", ")}. Pago único.`);return;}
  if(b.dataset.dest){S.docDest=b.dataset.dest;render();return;}
  if(b.dataset.picto){S.ruSel=b.dataset.picto;S.ruNom=vv("ruT")||b.dataset.pn;document.querySelectorAll("#ruPick button").forEach(x=>x.classList.toggle("sel",x===b));document.getElementById("ruVer").textContent=S.ruSel;const t=document.getElementById("ruT");if(t&&!t.value)t.value=b.dataset.pn;return;}
  if(b.dataset.icsmed){const m=k.meds.find(x=>x.id===b.dataset.icsmed);descargarICS(`Medicamento-${m.nombre}`,m.horas.map((hh,i)=>({uid:m.id+"-"+i,titulo:`💊 ${m.nombre}: ${m.dosis} (${k.nombre})`,desc:m.ind||"Según la fórmula médica",fecha:m.inicio>hoy()?m.inicio:hoy(),hora:hh,rrule:"FREQ=DAILY"})));return;}
  if(b.dataset.icsrec){const r=k.recs.find(x=>x.id===b.dataset.icsrec);descargarICS(`Recordatorio-${r.titulo}`,[{uid:r.id,titulo:`⏰ ${r.titulo} (${k.nombre})`,desc:r.tipo,fecha:r.fecha,hora:r.hora,rrule:r.rep==="diario"?"FREQ=DAILY":r.rep==="semanal"?"FREQ=WEEKLY":""}]);return;}
  if(b.dataset.caso){S.casoAct=b.dataset.caso;S.casoResp=undefined;render();window.scrollTo(0,0);return;}
  if(b.id==="casoVolver"||b.id==="casoVolver2"){S.casoAct=null;render();window.scrollTo(0,0);return;}
  if(b.dataset.resp!==undefined&&S.casoAct){const c=CASOS.find(x=>x.id===S.casoAct),i=+b.dataset.resp;S.casoResp=i;S.cuenta.sim=S.cuenta.sim||{};const prev=S.cuenta.sim[c.id];S.cuenta.sim[c.id]={p:Math.max(prev?.p||0,c.o[i][1]),fecha:hoy()};saveCuenta();render();toast(c.o[i][1]===3?"¡Respuesta ideal!":"Vea la explicación y la respuesta recomendada");return;}
  if(b.dataset.hist){S.histAct=b.dataset.hist;render();window.scrollTo(0,0);return;}
  if(b.id==="histVolver"){S.histAct=null;speechSynthesis?.cancel?.();render();return;}
  if(b.dataset.leerhist){const H=HIST.find(x=>x.id===b.dataset.leerhist),n=k.nombre.split(" ")[0];hablar(H.t+". "+H.p.map(x=>x[1].replace("{n}",n)).join(" "));return;}
  if(b.dataset.pdfhist){const H=HIST.find(x=>x.id===b.dataset.pdfhist),n=k.nombre.split(" ")[0];const ab=buildPDF(H.t,H.p.map((x,i)=>({h:"Página "+(i+1),p:x[1].replace("{n}",n)})));if(ab)save_(`Historia-${H.t.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-")}.pdf`,ab);return;}
  if(b.dataset.com){const [e1,t]=b.dataset.com.split("|");S.frase=[...(S.frase||[]),[e1,t]];hablar(t);render();return;}
  if(b.id==="comHablar"){hablar((S.frase||[]).map(x=>x[1]).join(", "));return;}
  if(b.id==="comBorrar"){S.frase=[];render();return;}
});
document.addEventListener("change",e=>{
  const el=e.target;
  if(el.id==="mF"){const c=document.getElementById("mHoras");if(c)c.innerHTML=horasHTML(el.value);return;}
});
document.addEventListener("submit",async e=>{
  const f=e.target;
  if(f.dataset.kidedit){e.preventDefault();const k=S.kids.find(x=>x.id===f.dataset.kidedit);const g=n=>f.elements[n].value.trim();
    if(!g("nombre")){toast("Escriba el nombre",1);return;}k.nombre=g("nombre");k.edad=g("edad");["tipoDoc","documento","fechaNac","diagnostico","eps","alergias","medico","terapias"].forEach(c=>k[c]=g(c));k.nivel=g("nivel");k.grado=g("grado");k.colegio=g("colegio");if(g("inicio")&&g("inicio")<=hoy())k.inicio=g("inicio");
    S.cur=k.id;save();render();toast("Datos de "+k.nombre+" guardados");return;}
  if(!["fLogin","fCrear","fOlvido","fNuevaClave","fCrearClave","fClave","fNueva2"].includes(f.id))return;
  e.preventDefault();
  if(SRV){try{
    if(f.id==="fCrear"){const p1=vv("crP"),p2=vv("crP2");if(p1.length<10){toast("La contraseña debe tener al menos 10 caracteres",1);return;}if(p1!==p2){toast("Las dos contraseñas no coinciden",1);return;}if(!document.getElementById("crOk").checked||!document.getElementById("crRep").checked||!document.getElementById("crTer").checked){toast("Debe marcar las tres casillas: representante legal, autorización de datos y términos",1);return;}
      const correo=vv("crC").toLowerCase();await api("POST","/api/registro",{acudiente:vv("crA"),telefono:vv("crT"),correo,clave:p1,plan:f.querySelector('input[name="crPlan"]:checked')?.value||"Esencial",acepto:true,representante:true,terminos:true});
      const j=await api("POST","/api/entrar",{correo,clave:p1});TOK=j.token;localStorage.setItem("ng:tok",TOK);toast("¡Cuenta creada! Su prueba gratis de 15 días empezó hoy.");setTimeout(()=>location.replace(location.pathname),900);return;}
    if(f.id==="fLogin"){const j=await api("POST","/api/entrar",{correo:vv("lgC").toLowerCase(),clave:vv("lgP")});TOK=j.token;localStorage.setItem("ng:tok",TOK);location.replace(location.pathname);return;}
    if(f.id==="fOlvido"){await api("POST","/api/olvido",{correo:vv("olC").toLowerCase()});S.ent="olvidoOk";render();return;}
    if(f.id==="fNueva2"){const p1=vv("n2P"),p2=vv("n2P2");if(p1.length<10||p1!==p2){toast("Revise: mínimo 10 caracteres y las dos iguales",1);return;}const j=await api("POST","/api/clave",{token:S.claveTok,clave:p1});S.lgC=j.correo;S.ent="login";render();toast("Contraseña guardada. Ya puede ingresar.");return;}
    if(f.id==="fClave"){const p1=vv("caN"),p2=vv("caN2");if(p1.length<10||p1!==p2){toast("Revise: mínimo 10 caracteres y las dos iguales",1);return;}await api("POST","/api/cambiar-clave",{actual:vv("caA"),nueva:p1});render();toast("Contraseña cambiada");return;}
  }catch(err){toast(err.message,1);}return;}
  if(f.id==="fCrear"){const p1=vv("crP"),p2=vv("crP2");if(p1.length<10){toast("La contraseña debe tener al menos 10 caracteres",1);return;}if(p1!==p2){toast("Las dos contraseñas no coinciden",1);return;}
    if(!document.getElementById("crOk").checked){toast("Debe aceptar la autorización de datos",1);return;}
    if(S.cuenta?.pass){toast("En la versión de prueba ya hay una cuenta en este usuario. Ingrese con ella.",1);S.ent="login";render();return;}
    const salt=crypto.getRandomValues(new Uint32Array(2)).join("-"),plan=f.querySelector('input[name="crPlan"]:checked')?.value||"Esencial";
    S.cuenta={...(S.cuenta||{}),pruebaHasta:addDias(hoy(),14),pagadoHasta:"",acudiente:vv("crA"),telefono:vv("crT"),correo:vv("crC").toLowerCase(),pass:{salt,hash:await hashPw(p1,salt)},plan,modulos:{},cuidadores:S.cuenta?.cuidadores||[],consent:{version:"1.0",fecha:hoy(),momento:new Date().toISOString()},creada:hoy()};
    saveCuenta();S.ent="creada";render();window.scrollTo(0,0);return;}
  if(f.id==="fLogin"){const c=S.cuenta;S.lgC=vv("lgC");
    if(!c?.pass){toast("No hay ninguna cuenta creada en este usuario. Cree su cuenta.",1);return;}
    if(c.bloqueo&&c.bloqueo>Date.now()){toast("Ingreso bloqueado temporalmente por seguridad",1);return;}
    const ok=vv("lgC").toLowerCase()===c.correo&&await hashPw(vv("lgP"),c.pass.salt)===c.pass.hash;
    if(!ok){c.fallos=(c.fallos||0)+1;if(c.fallos>=5){c.bloqueo=Date.now()+15*60e3;c.fallos=0;}saveCuenta();render();toast(c.bloqueo>Date.now()?"Demasiados intentos: espere 15 minutos":"Correo o contraseña incorrectos",1);return;}
    c.fallos=0;c.bloqueo=0;saveCuenta();abrirSesion();S.view="Inicio";S.perfil={tipo:"titular"};saveUI();render();window.scrollTo(0,0);toast("Bienvenido, "+(c.acudiente||""));return;}
  if(f.id==="fOlvido"){S.olvMask=ocultarCorreo(vv("olC"));S.olvOk=S.cuenta?.correo===vv("olC").toLowerCase();S.ent="olvidoOk";render();return;}
  if(f.id==="fNuevaClave"){const p1=vv("ncP"),p2=vv("ncP2");if(!S.olvOk){toast("Ese correo no corresponde a la cuenta de este usuario",1);return;}if(p1.length<10||p1!==p2){toast("Revise: mínimo 10 caracteres y las dos iguales",1);return;}
    const salt=crypto.getRandomValues(new Uint32Array(2)).join("-");S.cuenta.pass={salt,hash:await hashPw(p1,salt)};S.cuenta.fallos=0;S.cuenta.bloqueo=0;saveCuenta();S.ent="login";render();toast("Contraseña nueva guardada. Ya puede ingresar.");return;}
  if(f.id==="fCrearClave"){const p1=vv("ccP"),p2=vv("ccP2");if(p1.length<10||p1!==p2){toast("Revise: mínimo 10 caracteres y las dos iguales",1);return;}
    const salt=crypto.getRandomValues(new Uint32Array(2)).join("-");S.cuenta.correo=vv("ccC").toLowerCase();S.cuenta.pass={salt,hash:await hashPw(p1,salt)};S.cuenta.plan=S.cuenta.plan||"Esencial";saveCuenta();abrirSesion();render();toast("Contraseña creada");return;}
  if(f.id==="fClave"){const c=S.cuenta;if(await hashPw(vv("caA"),c.pass.salt)!==c.pass.hash){toast("La contraseña actual no es correcta",1);return;}const p1=vv("caN"),p2=vv("caN2");if(p1.length<10||p1!==p2){toast("Revise: mínimo 10 caracteres y las dos iguales",1);return;}
    const salt=crypto.getRandomValues(new Uint32Array(2)).join("-");c.pass={salt,hash:await hashPw(p1,salt)};saveCuenta();render();toast("Contraseña cambiada");return;}
});
document.getElementById("dlgPago").addEventListener("close",e=>{const r=e.target.returnValue;if(r==="ok")aplicarPago();else if(r==="crear"){salirDemo();S.ent="crear";render();}});
/* ================= Superadministrador (solo en el servidor) ================= */
async function cargarSuper(){try{S.sup=await api("GET","/api/super/resumen");}catch(e){toast(e.message,1);}render();}
function vSuper(){
  const d=S.sup;if(!d)return `<div class="empty">Cargando…</div>`;
  const tab=S.supTab||"Negocio",T=["Negocio","Familias","Cuentas y accesos","Pagos","Profesionales IPS","Respaldo","Bitácora"];
  const tabs=`<div class="chips" style="margin-bottom:1rem">${T.map(t=>`<button class="btn ${tab===t?"":"sec"} small" data-stab="${t}">${t}</button>`).join("")}</div>`;
  const est=e=>e.t==="interna"?"Interna":e.t==="activa"?"Activa":e.t==="prueba"?`En prueba: ${e.dias} días`:e.t==="pendiente"?`Pendiente (cierra ${e.cierra})`:"Cerrada por pago";
  const titular=fid=>[...d.usuarios].reverse().find(u=>u.familia_id===fid&&u.rol==="titular");
  if(tab==="Familias")return tabs+`<div class="panel"><h2>Familias (${d.familias.length})</h2><div class="tablewrap"><table><tr><th>Familia</th><th>Plan</th><th>Estado</th><th>Pagado hasta</th><th>Módulos</th><th></th></tr>
   ${d.familias.map(f=>`<tr><td>${esc(f.nombre)}<br><span class="muted" style="font-size:.85rem">${esc(titular(f.id)?.correo||"")}</span></td><td>${esc(f.plan)}${f.ciclo==="anual"?`<br><span class="muted" style="font-size:.85rem">anual</span>`:""}</td><td><span class="lvl ${f.estado.t==="cerrada"?"a":f.estado.t==="prueba"||f.estado.t==="pendiente"?"m":"b"}">${est(f.estado)}</span></td><td>${esc(f.pagadoHasta||"—")}</td><td>${Object.keys(f.modulos||{}).join(", ")||"—"}</td>
   <td><button class="btn sec small" data-spag="${f.id}">Pagado hasta</button> <button class="btn sec small" data-sint="${f.id}" data-v="${f.interna?0:1}">${f.interna?"Quitar interna":"Hacer interna"}</button></td></tr>`).join("")}</table></div>
   <p class="muted" style="font-size:.88rem">"Hacer interna" deja activa sin prueba ni cobros una empresa propia (Clínica Reina Elizabeth, POLIANDES, Colegio Anglocolombiano, SkyNet Genesis). Las familias clientes siempre pagan.</p></div>`;
  if(tab==="Cuentas y accesos"){const qx=(S.supQ||"").toLowerCase(),L=d.usuarios.filter(u=>!qx||(u.correo+u.nombre+u.rol).toLowerCase().includes(qx));
   return tabs+`<div class="panel"><h2>🔐 Cuentas y accesos</h2><p class="muted">Las contraseñas se guardan cifradas y nadie puede verlas (Ley 1581 de 2012). Desde aquí puede enviar un enlace para crearla o cambiarla, o bloquear una cuenta.</p>
   <div class="row" style="align-items:end"><div><label class="f" for="supQ">Buscar</label><input type="text" id="supQ" value="${esc(S.supQ||"")}" placeholder="Correo, nombre o perfil"></div><div><button class="btn sec" id="supCsv">Descargar CSV</button></div></div>
   <div class="tablewrap" style="margin-top:.8rem"><table><tr><th>Correo</th><th>Perfil</th><th>Familia</th><th>Contraseña</th><th>Último ingreso</th><th></th></tr>${L.map(u=>`<tr><td>${esc(u.correo)}<br><span class="muted" style="font-size:.85rem">${esc(u.nombre||"")}</span></td><td>${esc({titular:"Titular",cuidador:"Cuidador",ips:"Profesional IPS",super:"Superadministrador"}[u.rol]||u.rol)}</td><td>${esc(d.familias.find(f=>f.id===u.familia_id)?.nombre||"—")}</td><td>${u.con_clave?"Creada":"Pendiente"}</td><td>${u.ultimo_ingreso?esc(horaCO(u.ultimo_ingreso)):"—"}</td>
   <td><button class="btn sec small" data-senl="${u.id}">Enviar enlace</button> ${u.rol!=="super"?`<button class="btn peligro small" data-sblq="${u.id}" data-v="${u.bloqueado?0:1}">${u.bloqueado?"Desbloquear":"Bloquear"}</button>`:""}${u.bloqueado?`<br><span class="badge">Bloqueada: ${esc(u.motivo_bloqueo||"")}</span>`:""}</td></tr>`).join("")}</table></div></div>`;}
  if(tab==="Pagos")return tabs+`<div class="panel"><h2>Pagos con Bold</h2><div class="acciones"><button class="btn" id="supPrueba">Pago de prueba de $1.000</button></div>
   <div class="tablewrap" style="margin-top:.8rem"><table><tr><th>Fecha</th><th>Familia</th><th>Concepto</th><th>Valor</th><th>Estado</th></tr>${d.pagos.map(p=>`<tr><td>${esc(horaCO(p.creado))}</td><td>${esc(d.familias.find(f=>f.id===p.familia_id)?.nombre||p.familia_id)}</td><td>${esc(p.detalle||p.plan)}</td><td>${money(p.valor)}</td><td>${p.estado==="revisar"?`<span class="badge">Para revisar</span> <button class="btn sec small" data-srev="${p.pago_id}">Revisar y aplicar</button>`:"Aplicado"}</td></tr>`).join("")||`<tr><td colspan="5" class="muted">Aún no hay pagos.</td></tr>`}</table></div>
   <p class="muted" style="font-size:.88rem">"Para revisar" significa que Bold cobró, pero el valor o el pedido no cuadran. Solo se aplica lo que Bold confirma; el Superadministrador no regala meses ni módulos.</p></div>`;
  if(tab==="Profesionales IPS")return tabs+`<div class="panel"><h2>Profesionales de Clínica Reina Elizabeth</h2><p class="muted">Ven el Panel IPS: solicitudes de las familias, historias que las familias deciden compartir y evoluciones.</p>
   <table>${d.usuarios.filter(u=>u.rol==="ips").map(u=>`<tr><td>${esc(u.nombre||"")}</td><td>${esc(u.correo)}</td><td>${u.con_clave?"Activo":"Invitación enviada"}</td></tr>`).join("")||`<tr><td class="muted">Aún no hay profesionales.</td></tr>`}</table>
   <form id="fSupIps" class="row" style="align-items:end;margin-top:.8rem"><div><label class="f" for="siN">Nombre y especialidad</label><input type="text" id="siN" required></div><div><label class="f" for="siC">Correo</label><input type="email" id="siC" required></div><div><button class="btn">Invitar profesional</button></div></form></div>`;
  if(tab==="Negocio")return tabs+vNegocio(d);
  if(tab==="Respaldo")return tabs+panelManuales()+`<div class="panel"><h2>Respaldo completo</h2><p>Descarga un archivo con todas las familias, sus datos (descifrados), usuarios, pedidos y pagos, para recuperar información si una familia la pierde. Las contraseñas van cifradas: nadie puede leerlas.</p><p class="muted">Guárdelo en un lugar seguro: contiene datos de salud de menores.</p><div class="acciones"><button class="btn" id="supResp">Descargar respaldo</button></div></div>`;
  return tabs+`<div class="panel"><h2>Bitácora</h2><div class="tablewrap"><table>${d.bitacora.map(b=>`<tr><td>${esc(horaCO(b.fecha))}</td><td>${esc(b.quien||"")}</td><td>${esc(b.accion||"")}</td><td>${esc(b.detalle||"")}</td></tr>`).join("")}</table></div></div>`;
}
async function supAccion(p,body,msg){try{await api("POST",p,body);toast(msg);await cargarSuper();}catch(e){toast(e.message,1);}}
document.addEventListener("click",async e=>{const b=e.target.closest("button");if(!b)return;
  if(b.id==="accesoSG"){if(S.sesion&&!S.superMode){toast("Para entrar como Superadministrador primero cierre la sesión actual",1);return;}S.ent="login";S.lgC="";render();window.scrollTo(0,0);return;}
  if(!S.superMode)return;
  if(b.dataset.stab){S.supTab=b.dataset.stab;render();return;}
  if(b.dataset.spag){const f=prompt("Nuevo \"Pagado hasta\" (AAAA-MM-DD):");if(!f)return;const m=prompt("Motivo (obligatorio):");if(!m)return;supAccion("/api/super/pagado-hasta",{familia:b.dataset.spag,fecha:f,motivo:m},"Pagado hasta actualizado");return;}
  if(b.dataset.sint){const m=prompt("Motivo (obligatorio):");if(!m)return;supAccion("/api/super/interna",{familia:b.dataset.sint,interna:b.dataset.v==="1",motivo:m},"Actualizado");return;}
  if(b.dataset.senl){try{const j=await api("POST","/api/super/enlace",{usuario:b.dataset.senl});toast("Enlace enviado a "+j.destino);}catch(er){toast(er.message,1);}return;}
  if(b.dataset.sblq){const blq=b.dataset.v==="1";const m=blq?prompt("Motivo del bloqueo (obligatorio):"):"";if(blq&&!m)return;supAccion("/api/super/bloquear",{usuario:b.dataset.sblq,bloquear:blq,motivo:m},blq?"Cuenta bloqueada":"Cuenta desbloqueada");return;}
  if(b.dataset.srev){const m=prompt("Motivo (obligatorio):");if(!m)return;supAccion("/api/super/revisar",{pago_id:b.dataset.srev,motivo:m},"Pago revisado");return;}
  if(b.id==="supPrueba"){try{const j=await api("POST","/api/bold/firma",{tipo:"prueba"});abrirBold(j);}catch(er){toast(er.message,1);}return;}
  if(b.id==="supResp"){try{const r=await fetch(API+"/api/super/respaldo",{headers:{authorization:"Bearer "+TOK}});if(!r.ok)throw new Error("respaldo "+r.status);const t=await r.text();await save_(`NeuroGuIA-respaldo-${hoy()}.json`,t);}catch(er){toast("No se pudo descargar el respaldo",1);}return;}
  if(b.id==="supCsv"){const d=S.sup,fil=[["correo","nombre","perfil","familia","contrasena","ultimo_ingreso","bloqueada"],...d.usuarios.map(u=>[u.correo,u.nombre||"",u.rol,d.familias.find(f=>f.id===u.familia_id)?.nombre||"",u.con_clave?"si":"no",u.ultimo_ingreso||"",u.bloqueado?"si":"no"])];
    await save_(`NeuroGuIA-cuentas-${hoy()}.csv`,"\ufeff"+fil.map(r=>r.map(x=>`"${String(x).replace(/"/g,'""')}"`).join(";")).join("\r\n"));return;}
});
document.addEventListener("input",e=>{if(e.target.id==="supQ"){S.supQ=e.target.value;clearTimeout(S._qt);S._qt=setTimeout(()=>{render();const i=document.getElementById("supQ");if(i){i.focus();i.setSelectionRange(i.value.length,i.value.length);}},350);}});
document.addEventListener("submit",e=>{if(e.target.id==="fSupIps"){e.preventDefault();supAccion("/api/super/ips",{nombre:vv("siN"),correo:vv("siC").toLowerCase()},"Invitación enviada al profesional");}});
/* ================= Alarmas e ICS ================= */
function sonar(){try{const A=new (window.AudioContext||window.webkitAudioContext)();[0,.35,.7].forEach(t=>{const o=A.createOscillator(),g=A.createGain();o.frequency.value=880;o.connect(g);g.connect(A.destination);g.gain.setValueAtTime(.25,A.currentTime+t);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+t+.3);o.start(A.currentTime+t);o.stop(A.currentTime+t+.3);});}catch(e){}}
const ALERT=new Set();let ALACT=null;
function revisarAlarmas(){
  if(S.demo||!S.sesion||document.getElementById("dlgAlarma").open)return;const now=new Date(),hm=now.toTimeString().slice(0,5),h0=hoy();
  for(const k of S.kids){for(const x of dosisHoy(k)){const key=x.key+"|"+h0;if(!k.tomas[x.key]&&x.h<=hm&&x.h>=new Date(now-20*60e3).toTimeString().slice(0,5)&&!ALERT.has(key)){ALERT.add(key);ALACT={k:k.id,toma:x.key};mostrarAlarma("Hora del medicamento",`${k.nombre}: ${x.m.nombre}, ${x.m.dosis} (${x.h}).`);return;}}
    for(const r of recsHoy(k)){const key="r"+r.id+"|"+h0;if(!(r.hechos||[]).includes(h0)&&r.hora<=hm&&r.hora>=new Date(now-20*60e3).toTimeString().slice(0,5)&&!ALERT.has(key)){ALERT.add(key);ALACT={k:k.id,rec:r.id};mostrarAlarma("Recordatorio",`${k.nombre}: ${r.titulo} (${r.hora}).`);return;}}}
}
function mostrarAlarma(t,x){document.getElementById("alTit").textContent=t;document.getElementById("alTxt").textContent=x;document.getElementById("dlgAlarma").showModal();sonar();}
document.getElementById("dlgAlarma").addEventListener("close",e=>{const r=e.target.returnValue,a=ALACT;ALACT=null;if(!a)return;const k=S.kids.find(x=>x.id===a.k);if(!k)return;
  if(r==="hecho"){if(a.toma)k.tomas[a.toma]=true;if(a.rec){const rr=k.recs.find(x=>x.id===a.rec);rr.hechos=[...(rr.hechos||[]),hoy()];}dirty.add(k.id);soon();render();toast("Marcado como hecho");}
  else{const key=(a.toma?a.toma:"r"+a.rec)+"|"+hoy();setTimeout(()=>{ALERT.delete(key);ALACT=a;mostrarAlarma("Recordatorio pospuesto",document.getElementById("alTxt").textContent);},10*60e3);toast("Le recordaremos en 10 minutos");}});
setInterval(revisarAlarmas,30e3);
function descargarICS(nombre,evs){
  const esc2=s=>String(s||"").replace(/[\\;,]/g,m=>"\\"+m).replace(/\n/g,"\\n"),st=new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z";
  const L=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//SkyNet Genesis//NeuroGuIA//ES","CALSCALE:GREGORIAN","BEGIN:VTIMEZONE","TZID:America/Bogota","BEGIN:STANDARD","DTSTART:19700101T000000","TZOFFSETFROM:-0500","TZOFFSETTO:-0500","TZNAME:COT","END:STANDARD","END:VTIMEZONE"];
  evs.forEach(x=>{L.push("BEGIN:VEVENT",`UID:${x.uid}@neuroguia.skynetgenesis.com`,`DTSTAMP:${st}`,`DTSTART;TZID=America/Bogota:${x.fecha.replace(/-/g,"")}T${x.hora.replace(":","")}00`,"DURATION:PT10M",`SUMMARY:${esc2(x.titulo)}`,`DESCRIPTION:${esc2(x.desc+" · NeuroGuIA")}`);if(x.rrule)L.push("RRULE:"+x.rrule);L.push("BEGIN:VALARM","ACTION:DISPLAY",`DESCRIPTION:${esc2(x.titulo)}`,"TRIGGER:PT0M","END:VALARM","END:VEVENT");});
  L.push("END:VCALENDAR");
  save_(nombre.normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^\w]+/g,"-")+".ics",L.join("\r\n")).then(()=>toast("Abra el archivo descargado en su celular y toque \"Agregar\": quedará en su calendario con alarma."));
}
init();
