// js/data.js

export const APP_DATA = {
    // 1. Cartas (la primera con isFeatured: true es la que se abre automáticamente al entrar)
    letters: [
        {
            id: "navidad-2026",
            isFeatured: true,
            seasonBadge: "La primera navidad que vivo contigo",
            title: "Para ti, en esta Navidad",
            date: "24 de diciembre de 2026",
            body: `Angel Lavid:

Holaaa mi amooor, nuestro pequeño lugar en donde podamos de una manera guardar nuestros recuerdos.

Quise hacer este pequeño espacio en internet solo para ti, inspirado en los colores que te gustan, en esa forma tan tuya de ver la vida como si cada detalle biológo fuera un pequeño milagro.

Gracias por compartir tu tiempo conmigo. Este lugar irá creciendo poco a poco, igual que nosotros.

Con todo mi cariño,
Angel.`
        },
        {
            id: "navidad-2026",
            isFeatured: false,
            seasonBadge: "La navidad de un enamorado",
            title: "María Casares a Albert Camus",
            date: "24 de diciembre de 1948",
            body: `Te has ido, amor mio, dejándome
             totalmente llena, totalmente cubierta
              totalmente enroscadaen torno a ti. 
              ¡Con lo asustada que me tenía este encuentro
               navideño!
               
               Y ahora, mañana te marcharás lejos, lejos
               y yo te estaré notando aún tibio a mi
               lado, donde quiera que vaya.
               
               No te quiero <<universalmente>>, pero no
               entiendo esta felicidad que tu
               constante presencia dentro de mí me
               despiertaen el corazón no basta para
               hacerme feliz y hay ratos en que me
               echo en cara el querer aún más.
               
               Pero ¡qué le voy hacer! Cuando estoy
               en casa, al lado de la chimenea, como lo
               estoy haciendo ahora mismo, ¿cómo no voy a 
               notar la exigencia de que estés conmigo
               para imrar el fuego juntos? Cuando estoy
               leyendo a Tolstói y descubro en cada
               página todo un mundo de embeleso,
               ¿cómo voy a prescindir de ti en carne y
               hueso para compartirlos contigo?
               Cuando salgo y en la calle u otro lugar
               algo me llama atención, me entristece
               o me hace gracia, ¿cómo no buscar
               tu mirada? Cuando me meto en la cama,
               ¿cómo no notar que no estás aquí?
               Cuando me hablan, ¿cómo no pensar en
               tus labios? Cuando me miran, en tus
               ojos. ¿Y en tu nariz, tus manos, tu frente,
               tus brazos, tus piernas, tu silueta, tus tics,
               tu sonrisa?
               
               ¡Ay, que me sulfuro! Pero no es para
               menos. ¡He encontrado el Embeleso y
               solo me lo conceden pidiendo permiso y
               con hora fija! ¡Cómo no voy a rebelarme!
               
               Quiero que estés en todas partes, en
               todo y por entero, y siempre lo querré. Sim
               siempre, y que no me venga nadie con
               eso de <<si..>> o de <<quizás...>> o de <<con tal
               de que...>> Quiero tenerte, lo sé, es una
               necesidad y dedicaré todo mi corazón,
               toda mi crueldad, si hiciera falta, a
               tenerte.
               
               Si no estás de acuerdo, si quieres que te
               deje en paz, si tienes miedo, dímelo
               cuando vuelvas y échate a un lado.
               
               Si no, llegaré hasta el final. Puede que
               pierda el amor en el intento. ¡Puedes qué
               se le va a hacer! Correré el riesgo. Puede
               que la vida que me estoy prepárando
               este hecha solo de angustias y penas.
               ¡Qué se le va a hacer!
               
               Tu elige ahora. Aún estás a tiempo y
               dime lo que hayas elegído. No te pido
               más. Lo demás es cosa mía.
               
               No queda muy claro, ¿verdad?... Pero
               siento que hay en esto algo auténtico.
               Hata ahora no he hecho nada para
               cambiar nuestra vida, ni se me había 
               ocurrido. El mero hecho de tomar ciertas
               decisiones que solo me incumben a mí
               puede modificar, créeme, muchas cosas.
               
               ¿Y bien?
               
               Me siento fuerte gracias al amor que te
               tengo y capaz de vencer cualquier
               obstáculo. Ha llegado el momento de
               esocger entre esto y todo esos buenos
               sentimientos de compasión y de 
               generosidad a los que he sucumbido
               siempre. La debilidad tiene una fuerza
               tremenda y no sé por qué iba a 
               considerarme digna del derecho a medir
               con ella la fuerza de mi amor que es
               quizá más vedado. Alguien tiene que salir
               perdiendo y en ese caso sé que se elige
               al que también le hace perder a uno. Es
               una forma de sentirse menos culpable.
               Por eso nunca voy a pedirte nada.
               
               Yo, personalmente, no puedo vivir una
               vida de sacrificio; es un honor, una dicha,
               una luz que no me han sido concedidas
               (el hada no estaba invitada). Es algo que
               me reseca y me mata. Tengo que actuar
               para vencer o perder.`
        }
        
        // En el futuro, para agregar otra carta al buzón, solo copia un bloque {...} aquí arriba.
    ],

    // 2. Mensaje del día (por ahora lo cambias manualmente aquí; más adelante se puede automatizar)
    dailyMessage: {
        date: "Hoy — 24 de diciembre",
        text: "Te beso, amor mío, con todas mis fuerzas."
    },

    // 3. Galería de fotos y videos (coloca tus archivos en la carpeta /assets)
    gallery: [
        // Ejemplo de cómo agregar una foto (descomenta cuando tengas el archivo):
        
        {
            type: "image", // o "video"
            src: "assets/foto (1).jpg",
            caption: "" //Que lindos rulos que flotaron por las costas de Portugal.
        },
        {
            type: "video", // o "video"
            src: "assets/foto (1).mp4",
            caption: "" // Tu linda carita en mi galería.
        },{
            type: "image", // o "video"
            src: "assets/foto (2).jpg",
            caption: "" // ¿Cómo le haces para salir tan bien en cada foto?
        },
        {
            type: "video", // o "video"
            src: "assets/foto (2).mp4",
            caption: "" // Desmañanada JAJA
        },
        {
            type: "image", // o "video"
            src: "assets/foto (3).jpg",
            caption: ""
        },
        {
            type: "video", // o "video"
            src: "assets/foto (3).mp4",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (4).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (5).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (6).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (7).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (8).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (9).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (10).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (11).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (12).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (13).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (14).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (15).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (16).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (17).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (18).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (19).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (20).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (21).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (22).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (23).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (24).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (25).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (26).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (27).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (28).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (29).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (30).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (31).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (32).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (33).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (34).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (35).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (36).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (37).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (37).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (39).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (40).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (41).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (42).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (43).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (44).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (45).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (46).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (47).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (48).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (49).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (50).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (51).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (52).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (53).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (54).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (55).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (56).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (57).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (58).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (59).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (60).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (61).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (62).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (63).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (64).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (65).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (66).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (67).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (68).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (69).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (70).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (71).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (72).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (73).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (74).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (75).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (76).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (77).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (78).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (79).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (80).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (81).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (82).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (83).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (84).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (85).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (86).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (87).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (88).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (89).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (90).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (91).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (92).jpg",
            caption: ""
        },
        {
            type: "foto", // o "video"
            src: "assets/foto (93).jpg",
            caption: ""
        },
        {
            type: "image", // o "video"
            src: "assets/foto (94).jpg",
            caption: ""
        },
        {
            type: "image",
            src: "",
            caption: "Nuestro próximo recuerdo..."
        }

        
    ]
};