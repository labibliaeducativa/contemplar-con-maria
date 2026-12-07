"use strict";

const CALENDARIO_LITURGICO_VE = (function () {
  const DIAS_SEMANA = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

  const FIJOS_VE = {
    "01-01": { grado: "Solemnidad", color: "blanco", nombre: "Santa María, Madre de Dios" },
    "01-02": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santos Basilio Magno y Gregorio Nacianceno" },
    "01-03": { grado: "Memoria libre", color: "blanco", nombre: "El Santísimo Nombre de Jesús" },
    "01-06": { grado: "Solemnidad", color: "blanco", nombre: "La Epifanía del Señor" },
    "01-07": { grado: "Memoria libre", color: "blanco", nombre: "San Raimundo de Peñafort, presbítero" },
    "01-13": { grado: "Memoria libre", color: "blanco", nombre: "San Hilario, obispo y doctor" },
    "01-17": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Antonio, abad" },
    "01-20": { grado: "Memoria libre", color: "rojo", nombre: "San Fabián · San Sebastián, mártires" },
    "01-21": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santa Inés, virgen y mártir" },
    "01-22": { grado: "Memoria libre", color: "rojo", nombre: "San Vicente, diácono y mártir" },
    "01-24": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Francisco de Sales, obispo y doctor" },
    "01-25": { grado: "Fiesta", color: "blanco", nombre: "La Conversión de San Pablo, apóstol" },
    "01-26": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santos Timoteo y Tito, obispos" },
    "01-27": { grado: "Memoria libre", color: "blanco", nombre: "Santa Ángela de Merici, virgen" },
    "01-28": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santo Tomás de Aquino, presbítero y doctor" },
    "01-31": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Juan Bosco, presbítero" },
    "02-01": { grado: "Memoria libre", color: "blanco", nombre: "Beata Candelaria de San José, virgen (Venezuela)" },
    "02-02": { grado: "Fiesta", color: "blanco", nombre: "La Presentación del Señor · Ntra. Sra. de la Candelaria" },
    "02-03": { grado: "Memoria libre", color: "rojo", nombre: "San Blas · San Óscar" },
    "02-05": { grado: "Memoria libre", color: "rojo", nombre: "Santa Águeda · San Felipe de Jesús, mártires" },
    "02-06": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santos Pablo Miki y compañeros, mártires" },
    "02-08": { grado: "Memoria libre", color: "blanco", nombre: "San Jerónimo Emiliani · Santa Josefina Bakhita" },
    "02-09": { grado: "Memoria libre", color: "blanco", nombre: "San Miguel Febres-Cordero" },
    "02-10": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Escolástica, virgen" },
    "02-11": { grado: "Fiesta", color: "blanco", nombre: "B.V.M. Nuestra Señora de Lourdes" },
    "02-14": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santos Cirilo y Metodio" },
    "02-17": { grado: "Memoria libre", color: "blanco", nombre: "Los Siete Santos Fundadores de los Servitas" },
    "02-21": { grado: "Memoria libre", color: "blanco", nombre: "San Pedro Damián, obispo y doctor" },
    "02-22": { grado: "Fiesta", color: "blanco", nombre: "La Cátedra de San Pedro, apóstol" },
    "02-23": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Policarpo, obispo y mártir" },
    "03-04": { grado: "Memoria libre", color: "blanco", nombre: "San Casimiro" },
    "03-07": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santas Perpetua y Felícitas, mártires" },
    "03-08": { grado: "Memoria libre", color: "blanco", nombre: "San Juan de Dios, religioso" },
    "03-09": { grado: "Memoria libre", color: "blanco", nombre: "Santa Francisca Romana, religiosa" },
    "03-17": { grado: "Memoria libre", color: "blanco", nombre: "San Patricio, obispo" },
    "03-18": { grado: "Memoria libre", color: "blanco", nombre: "San Cirilo de Jerusalén, obispo y doctor" },
    "03-19": { grado: "Solemnidad", color: "blanco", nombre: "San José, esposo de la Santísima Virgen María" },
    "03-25": { grado: "Solemnidad", color: "blanco", nombre: "La Anunciación del Señor" },
    "04-02": { grado: "Memoria libre", color: "blanco", nombre: "San Francisco de Paula, ermitaño" },
    "04-04": { grado: "Memoria libre", color: "blanco", nombre: "San Isidoro, obispo y doctor" },
    "04-05": { grado: "Memoria libre", color: "blanco", nombre: "San Vicente Ferrer, presbítero" },
    "04-07": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Juan Bautista de la Salle, presbítero" },
    "04-11": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Estanislao, obispo y mártir" },
    "04-13": { grado: "Memoria libre", color: "rojo", nombre: "San Martín I, Papa y mártir" },
    "04-21": { grado: "Memoria libre", color: "blanco", nombre: "San Anselmo, obispo y doctor" },
    "04-23": { grado: "Memoria libre", color: "rojo", nombre: "San Jorge · San Adalberto, mártires" },
    "04-24": { grado: "Memoria libre", color: "rojo", nombre: "San Fidel de Sigmaringa, mártir" },
    "04-25": { grado: "Fiesta", color: "rojo", nombre: "San Marcos, evangelista" },
    "04-27": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santo Toribio de Mogrovejo, obispo" },
    "04-28": { grado: "Memoria libre", color: "blanco", nombre: "San Luis María Grignion de Montfort · San Pedro Chanel" },
    "04-29": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Catalina de Siena, virgen y doctora" },
    "04-30": { grado: "Memoria libre", color: "blanco", nombre: "San Pío V, Papa" },
    "05-01": { grado: "Memoria libre", color: "blanco", nombre: "San José Obrero" },
    "05-02": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Atanasio, obispo y doctor" },
    "05-03": { grado: "Fiesta", color: "rojo", nombre: "La Exaltación de la Santa Cruz (Venezuela)" },
    "05-04": { grado: "Fiesta", color: "rojo", nombre: "Santos Felipe y Santiago, apóstoles" },
    "05-07": { grado: "Memoria libre", color: "blanco", nombre: "Beata María de San José, virgen (Venezuela)" },
    "05-09": { grado: "Memoria libre", color: "blanco", nombre: "Beata Carmen Rendiles, virgen (Venezuela)" },
    "05-10": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Juan de Ávila, presbítero y doctor" },
    "05-12": { grado: "Memoria libre", color: "rojo", nombre: "Santos Nereo y Aquileo · San Pancracio, mártires" },
    "05-13": { grado: "Memoria obligatoria", color: "blanco", nombre: "B.V.M. Nuestra Señora de Fátima" },
    "05-14": { grado: "Fiesta", color: "rojo", nombre: "San Matías, apóstol" },
    "05-15": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Isidro, labrador" },
    "05-18": { grado: "Memoria libre", color: "rojo", nombre: "San Juan I, Papa y mártir" },
    "05-20": { grado: "Memoria libre", color: "blanco", nombre: "San Bernardino de Siena" },
    "05-21": { grado: "Memoria libre", color: "rojo", nombre: "Santos Cristóbal Magallanes y compañeros" },
    "05-22": { grado: "Memoria libre", color: "blanco", nombre: "Santa Rita de Casia, religiosa" },
    "05-24": { grado: "Memoria obligatoria", color: "blanco", nombre: "B.V. María Auxiliadora" },
    "05-25": { grado: "Memoria libre", color: "blanco", nombre: "San Beda · San Gregorio VII · Sta. María Magdalena de Pazzi" },
    "05-26": { grado: "Memoria libre", color: "blanco", nombre: "Santa Mariana de Jesús Paredes · San Felipe Neri" },
    "05-27": { grado: "Memoria libre", color: "blanco", nombre: "San Agustín de Canterbury, obispo" },
    "05-29": { grado: "Memoria libre", color: "blanco", nombre: "San Pablo VI, Papa" },
    "05-31": { grado: "Fiesta", color: "blanco", nombre: "La Visitación de la Santísima Virgen María" },
    "06-01": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Justino, mártir" },
    "06-02": { grado: "Memoria libre", color: "rojo", nombre: "Santos Marcelino y Pedro, mártires" },
    "06-03": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santos Carlos Lwanga y compañeros, mártires" },
    "06-05": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Bonifacio, obispo y mártir" },
    "06-06": { grado: "Memoria libre", color: "blanco", nombre: "San Norberto, obispo" },
    "06-09": { grado: "Memoria libre", color: "blanco", nombre: "San Efrén, diácono y doctor" },
    "06-11": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Bernabé, apóstol" },
    "06-13": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Antonio de Padua, presbítero y doctor" },
    "06-19": { grado: "Memoria libre", color: "blanco", nombre: "San Romualdo, abad" },
    "06-21": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Luis Gonzaga, religioso" },
    "06-22": { grado: "Memoria libre", color: "rojo", nombre: "Santos Juan Fisher y Tomás Moro · San Paulino" },
    "06-24": { grado: "Solemnidad", color: "blanco", nombre: "La Natividad de San Juan Bautista" },
    "06-26": { grado: "Memoria libre", color: "blanco", nombre: "San Josemaría Escrivá de Balaguer" },
    "06-27": { grado: "Memoria libre", color: "blanco", nombre: "Ntra. Sra. del Perpetuo Socorro · San Cirilo de Alejandría" },
    "06-28": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Ireneo, obispo y mártir" },
    "06-29": { grado: "Solemnidad", color: "rojo", nombre: "Santos Pedro y Pablo, apóstoles" },
    "06-30": { grado: "Memoria libre", color: "rojo", nombre: "Los primeros santos mártires de la Iglesia Romana" },
          "07-03": { grado: "Fiesta", color: "rojo", nombre: "Santo Tomás, apóstol" },
    "07-04": { grado: "Memoria libre", color: "blanco", nombre: "Santa Isabel de Portugal" },
    "07-05": { grado: "Memoria libre", color: "blanco", nombre: "San Antonio María Zacaría, presbítero" },
    "07-06": { grado: "Memoria libre", color: "rojo", nombre: "Santa María Goretti, virgen y mártir" },
    "07-09": { grado: "Memoria libre", color: "rojo", nombre: "Santos Agustín Zhao Rong y compañeros" },
    "07-11": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Benito, abad" },
    "07-13": { grado: "Memoria libre", color: "blanco", nombre: "Santa Teresa de los Andes · San Enrique" },
    "07-14": { grado: "Memoria libre", color: "blanco", nombre: "San Francisco Solano · San Camilo de Lelis" },
    "07-15": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Buenaventura, obispo y doctor" },
    "07-16": { grado: "Fiesta", color: "blanco", nombre: "B.V. María del Monte Carmelo (Ntra. Sra. del Carmen)" },
    "07-20": { grado: "Memoria libre", color: "rojo", nombre: "San Apolinar, obispo y mártir" },
    "07-21": { grado: "Memoria libre", color: "blanco", nombre: "San Lorenzo de Brindis, presbítero y doctor" },
    "07-22": { grado: "Fiesta", color: "blanco", nombre: "Santa María Magdalena" },
    "07-23": { grado: "Memoria libre", color: "blanco", nombre: "Santa Brígida, religiosa" },
    "07-24": { grado: "Memoria libre", color: "blanco", nombre: "San Chárbel Makhlüf, presbítero" },
    "07-25": { grado: "Fiesta", color: "rojo", nombre: "Santiago, apóstol" },
    "07-26": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santos Joaquín y Ana, padres de la Virgen María" },
    "07-29": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santos Marta, María y Lázaro" },
    "07-30": { grado: "Memoria libre", color: "blanco", nombre: "San Pedro Crisólogo, obispo y doctor" },
    "07-31": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Ignacio de Loyola, presbítero" },
    "08-01": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Alfonso María de Ligorio, obispo y doctor" },
    "08-02": { grado: "Memoria libre", color: "blanco", nombre: "San Eusebio de Vercelli · San Pedro Julián Eymard" },
    "08-04": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Juan María Vianney, presbítero" },
    "08-05": { grado: "Memoria libre", color: "blanco", nombre: "Dedicación de la Basílica de Santa María la Mayor" },
    "08-06": { grado: "Fiesta", color: "blanco", nombre: "La Transfiguración del Señor" },
    "08-07": { grado: "Memoria libre", color: "rojo", nombre: "Santos Sixto II y compañeros · San Cayetano" },
    "08-08": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santo Domingo de Guzmán, presbítero" },
    "08-09": { grado: "Memoria libre", color: "rojo", nombre: "Santa Teresa Benedicta de la Cruz, virgen y mártir" },
    "08-10": { grado: "Fiesta", color: "rojo", nombre: "San Lorenzo, diácono y mártir" },
    "08-11": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Clara, virgen" },
    "08-12": { grado: "Memoria libre", color: "blanco", nombre: "Santa Juana Francisca de Chantal, religiosa" },
    "08-13": { grado: "Memoria libre", color: "rojo", nombre: "Santos Ponciano e Hipólito, mártires" },
    "08-14": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Maximiliano María Kolbe, presbítero y mártir" },
    "08-15": { grado: "Solemnidad", color: "blanco", nombre: "La Asunción de la Santísima Virgen María" },
    "08-16": { grado: "Memoria libre", color: "blanco", nombre: "San Esteban de Hungría" },
    "08-19": { grado: "Memoria libre", color: "blanco", nombre: "San Juan Eudes, presbítero" },
    "08-20": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Bernardo, abad y doctor" },
    "08-21": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Pío X, Papa" },
    "08-22": { grado: "Memoria obligatoria", color: "blanco", nombre: "Nuestra Señora María Reina" },
    "08-24": { grado: "Fiesta", color: "rojo", nombre: "San Bartolomé, apóstol" },
    "08-25": { grado: "Memoria libre", color: "blanco", nombre: "San Luis, rey · San José de Calasanz" },
    "08-26": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Teresa de Jesús Jornet e Ibars" },
    "08-27": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Mónica" },
    "08-28": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Agustín, obispo y doctor" },
    "08-29": { grado: "Memoria obligatoria", color: "rojo", nombre: "El Martirio de San Juan Bautista" },
    "08-30": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Rosa de Lima, virgen" },
    "09-03": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Gregorio Magno, Papa y doctor" },
    "09-05": { grado: "Memoria libre", color: "blanco", nombre: "Santa Teresa de Calcuta, virgen" },
    "09-08": { grado: "Fiesta", color: "blanco", nombre: "La Natividad de la Santísima Virgen María" },
    "09-09": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Pedro Claver, presbítero" },
    "09-11": { grado: "Solemnidad", color: "blanco", nombre: "B.V.M. Nuestra Señora de Coromoto, Patrona de Venezuela" },
    "09-12": { grado: "Memoria libre", color: "blanco", nombre: "El Santísimo Nombre de María" },
    "09-13": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Juan Crisóstomo, obispo y doctor" },
    "09-14": { grado: "Fiesta", color: "rojo", nombre: "La Exaltación de la Santa Cruz" },
    "09-15": { grado: "Memoria obligatoria", color: "blanco", nombre: "Nuestra Señora de los Dolores" },
    "09-16": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santos Cornelio y Cipriano, mártires" },
    "09-17": { grado: "Memoria libre", color: "blanco", nombre: "San Roberto Belarmino, obispo y doctor" },
    "09-19": { grado: "Memoria libre", color: "rojo", nombre: "San Jenaro, obispo y mártir" },
    "09-20": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santos Andrés Kim Taegon y compañeros, mártires" },
    "09-21": { grado: "Fiesta", color: "rojo", nombre: "San Mateo, apóstol y evangelista" },
    "09-23": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Pío de Pietrelcina, presbítero" },
    "09-24": { grado: "Memoria obligatoria", color: "blanco", nombre: "B.V.M. Nuestra Señora de la Merced" },
    "09-26": { grado: "Memoria libre", color: "rojo", nombre: "Santos Cosme y Damián, mártires" },
    "09-27": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Vicente de Paúl, presbítero" },
    "09-28": { grado: "Memoria libre", color: "rojo", nombre: "San Wenceslao · Santos Lorenzo Ruiz y compañeros" },
    "09-29": { grado: "Fiesta", color: "blanco", nombre: "Santos Arcángeles Miguel, Gabriel y Rafael" },
    "09-30": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Jerónimo, presbítero y doctor" },
    "10-01": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Teresa del Niño Jesús, virgen y doctora" },
    "10-02": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santos Ángeles Custodios" },
    "10-04": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Francisco de Asís" },
    "10-05": { grado: "Memoria libre", color: "blanco", nombre: "Santa Faustina Kowalska, virgen" },
    "10-06": { grado: "Memoria libre", color: "blanco", nombre: "San Bruno, presbítero" },
    "10-07": { grado: "Memoria obligatoria", color: "blanco", nombre: "Nuestra Señora del Rosario" },
    "10-09": { grado: "Memoria libre", color: "blanco", nombre: "San Luis Bertrán · San Dionisio · San Juan Leonardi" },
    "10-11": { grado: "Memoria libre", color: "blanco", nombre: "San Juan XXIII, Papa" },
    "10-12": { grado: "Fiesta", color: "blanco", nombre: "Nuestra Señora del Pilar" },
    "10-14": { grado: "Memoria libre", color: "rojo", nombre: "San Calixto I, Papa y mártir" },
    "10-15": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Teresa de Jesús, virgen y doctora" },
    "10-16": { grado: "Memoria libre", color: "blanco", nombre: "Santa Eduviges · Santa Margarita María Alacoque" },
    "10-17": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Ignacio de Antioquía, obispo y mártir" },
    "10-18": { grado: "Fiesta", color: "rojo", nombre: "San Lucas, evangelista" },
    "10-19": { grado: "Memoria libre", color: "rojo", nombre: "Santos Juan de Brébeuf e Isaac Jogues · San Pablo de la Cruz" },
    "10-22": { grado: "Memoria libre", color: "blanco", nombre: "San Juan Pablo II, Papa" },
    "10-23": { grado: "Memoria libre", color: "blanco", nombre: "San Juan de Capistrano, presbítero" },
    "10-24": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Antonio María Claret, obispo" },
    "10-26": { grado: "Memoria libre", color: "blanco", nombre: "San José Gregorio Hernández (Venezuela)" },
    "10-28": { grado: "Fiesta", color: "rojo", nombre: "Santos Simón y Judas, apóstoles" },
    "11-01": { grado: "Solemnidad", color: "blanco", nombre: "Todos los Santos" },
    "11-02": { grado: "Conmemoración", color: "morado", nombre: "Conmemoración de Todos los Fieles Difuntos" },
    "11-03": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Martín de Porres, religioso" },
    "11-04": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Carlos Borromeo, obispo" },
    "11-09": { grado: "Fiesta", color: "blanco", nombre: "La Dedicación de la Basílica de Letrán" },
    "11-10": { grado: "Memoria obligatoria", color: "blanco", nombre: "San León Magno, Papa y doctor" },
    "11-11": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Martín de Tours, obispo" },
    "11-12": { grado: "Memoria obligatoria", color: "rojo", nombre: "San Josafat, obispo y mártir" },
    "11-15": { grado: "Memoria libre", color: "blanco", nombre: "San Alberto Magno, obispo y doctor" },
          "11-16": { grado: "Memoria libre", color: "blanco", nombre: "Santa Margarita de Escocia · Santa Gertrudis" },
    "11-17": { grado: "Memoria obligatoria", color: "blanco", nombre: "Santa Isabel de Hungría, religiosa" },
    "11-18": { grado: "Fiesta", color: "blanco", nombre: "Ntra. Sra. de Chiquinquirá · Basílicas San Pedro y San Pablo" },
    "11-21": { grado: "Memoria obligatoria", color: "blanco", nombre: "La Presentación de la Santísima Virgen María" },
    "11-22": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santa Cecilia, virgen y mártir" },
    "11-23": { grado: "Memoria libre", color: "rojo", nombre: "San Clemente I · San Columbano" },
    "11-24": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santos Andrés Dung-Lac y compañeros, mártires" },
    "11-25": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santa Catalina de Alejandría, virgen y mártir" },
    "11-27": { grado: "Memoria libre", color: "blanco", nombre: "B.V.M. de la Medalla Milagrosa" },
    "11-30": { grado: "Fiesta", color: "rojo", nombre: "San Andrés, apóstol" },
    "12-03": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Francisco Javier, presbítero" },
    "12-04": { grado: "Memoria libre", color: "blanco", nombre: "San Juan Damasceno, presbítero y doctor" },
    "12-06": { grado: "Memoria libre", color: "blanco", nombre: "San Nicolás, obispo" },
    "12-07": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Ambrosio, obispo y doctor de la Iglesia" },
    "12-08": { grado: "Solemnidad", color: "blanco", nombre: "La Inmaculada Concepción de la Santísima Virgen María" },
    "12-09": { grado: "Memoria libre", color: "blanco", nombre: "San Juan Diego Cuauhtlatoatzin" },
    "12-10": { grado: "Fiesta", color: "blanco", nombre: "B.V. María de Loreto" },
    "12-11": { grado: "Memoria libre", color: "blanco", nombre: "San Dámaso I, Papa" },
    "12-12": { grado: "Fiesta", color: "blanco", nombre: "B.V.M. Nuestra Señora de Guadalupe" },
    "12-13": { grado: "Memoria obligatoria", color: "rojo", nombre: "Santa Lucía, virgen y mártir" },
    "12-14": { grado: "Memoria obligatoria", color: "blanco", nombre: "San Juan de la Cruz, presbítero y doctor" },
    "12-21": { grado: "Conmemoración", color: "morado", nombre: "San Pedro Canisio, presbítero y doctor" },
    "12-23": { grado: "Conmemoración", color: "morado", nombre: "San Juan de Kety, presbítero" },
    "12-25": { grado: "Solemnidad", color: "blanco", nombre: "La Natividad del Señor (Navidad)" },
    "12-26": { grado: "Fiesta", color: "rojo", nombre: "San Esteban, protomártir" },
    "12-27": { grado: "Fiesta", color: "blanco", nombre: "San Juan, apóstol y evangelista" },
    "12-28": { grado: "Fiesta", color: "rojo", nombre: "Santos Inocentes, mártires" },
    "12-29": { grado: "Conmemoración", color: "blanco", nombre: "Santo Tomás Becket, obispo y mártir" },
    "12-31": { grado: "Conmemoración", color: "blanco", nombre: "San Silvestre I, Papa" }
  };
      function calcularPascua(anio) {
    const a = anio % 19;
    const b = Math.floor(anio / 100);
    const c = anio % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7;
    const m = Math.floor((a + 11 * h + 22 * l) / 451);
    const mes = Math.floor((h + l - 7 * m + 114) / 31);
    const dia = ((h + l - 7 * m + 114) % 31) + 1;
    return new Date(anio, mes - 1, dia, 12, 0, 0);
  }

  function sumarDias(fecha, dias) {
    const d = new Date(fecha);
    d.setDate(d.getDate() + dias);
    return d;
  }

  function claveFecha(fecha) {
    const y = fecha.getFullYear();
    const m = String(fecha.getMonth() + 1).padStart(2, "0");
    const d = String(fecha.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function obtenerFechaCaracas(fechaBase) {
    const partes = new Intl.DateTimeFormat("en-CA", {
      timeZone: "America/Caracas",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(fechaBase || new Date());
    const y = Number(partes.find(p => p.type === "year").value);
    const m = Number(partes.find(p => p.type === "month").value);
    const d = Number(partes.find(p => p.type === "day").value);
    return new Date(y, m - 1, d, 12, 0, 0);
  }
      function obtenerDiaLiturgicoVE(fechaInput) {
    const hoy = obtenerFechaCaracas(fechaInput);
    const anio = hoy.getFullYear();
    const mes = hoy.getMonth() + 1;
    const dia = hoy.getDate();
    const diaSem = hoy.getDay();
    const mmdd = `${String(mes).padStart(2, "0")}-${String(dia).padStart(2, "0")}`;
    const yyyymmdd = claveFecha(hoy);

    const pascua = calcularPascua(anio);
    const ceniza = sumarDias(pascua, -46);
    const ramos = sumarDias(pascua, -7);
    const juevesSanto = sumarDias(pascua, -3);
    const viernesSanto = sumarDias(pascua, -2);
    const sabadoSanto = sumarDias(pascua, -1);
    const ascension = sumarDias(pascua, 42);
    const pentecostes = sumarDias(pascua, 49);
    const trinidad = sumarDias(pascua, 56);
    const corpus = sumarDias(pascua, 63);
    const sagradoCorazon = sumarDias(pascua, 68);
    const inmaculadoCorazon = sumarDias(pascua, 69);

    const nov30 = new Date(anio, 10, 30, 12, 0, 0);
    const offsetAdv = nov30.getDay() <= 3 ? -nov30.getDay() : 7 - nov30.getDay();
    const adviento1 = sumarDias(nov30, offsetAdv);
    const cristoRey = sumarDias(adviento1, -7);

    const epifania = new Date(anio, 0, 6, 12, 0, 0);
    const bautismo = sumarDias(epifania, 7 - epifania.getDay());

    let tiempo = "Tiempo Ordinario";
    let color = "verde";
    let celebracion = `${DIAS_SEMANA[diaSem]} del Tiempo Ordinario`;
    let grado = diaSem === 0 ? "Domingo" : "Feria";

    if (hoy >= adviento1 && hoy < new Date(anio, 11, 25, 12, 0, 0)) {
      tiempo = "Tiempo de Adviento";
      const semAdv = Math.floor((hoy - adviento1) / (7 * 86400000)) + 1;
      color = (diaSem === 0 && semAdv === 3) ? "rosado" : "morado";
      celebracion = diaSem === 0 ? `${semAdv}º Domingo de Adviento` : `${DIAS_SEMANA[diaSem]} de la ${semAdv}ª semana de Adviento`;
    } else if (hoy >= new Date(anio, 11, 25, 12, 0, 0) || hoy <= bautismo) {
      tiempo = "Tiempo de Navidad";
      color = "blanco";
      celebracion = diaSem === 0 ? "Domingo de Navidad" : `${DIAS_SEMANA[diaSem]} del Tiempo de Navidad`;
    } else if (hoy >= ceniza && hoy < juevesSanto) {
      tiempo = "Tiempo de Cuaresma";
      const semCua = Math.floor((hoy - sumarDias(ceniza, 4)) / (7 * 86400000)) + 1;
      color = (diaSem === 0 && semCua === 4) ? "rosado" : "morado";
      if (yyyymmdd === claveFecha(ceniza)) { celebracion = "Miércoles de Ceniza"; grado = "Feria privilegiada"; }
      else if (yyyymmdd === claveFecha(ramos)) { celebracion = "Domingo de Ramos de la Pasión del Señor"; color = "rojo"; }
      else if (hoy > ramos) { celebracion = `${DIAS_SEMANA[diaSem]} Santo`; }
      else { celebracion = diaSem === 0 ? `${semCua}º Domingo de Cuaresma` : `${DIAS_SEMANA[diaSem]} de la ${semCua}ª semana de Cuaresma`; }
    } else if (hoy >= juevesSanto && hoy <= sabadoSanto) {
      tiempo = "Triduo Pascual";
      if (yyyymmdd === claveFecha(juevesSanto)) { celebracion = "Jueves Santo de la Cena del Señor"; color = "blanco"; }
      if (yyyymmdd === claveFecha(viernesSanto)) { celebracion = "Viernes Santo de la Pasión del Señor"; color = "rojo"; }
      if (yyyymmdd === claveFecha(sabadoSanto)) { celebracion = "Sábado Santo (Vigilia Pascual)"; color = "blanco"; }
    } else if (hoy >= pascua && hoy <= pentecostes) {
      tiempo = "Tiempo de Pascua";
      color = "blanco";
      const semPas = Math.floor((hoy - pascua) / (7 * 86400000)) + 1;
      celebracion = diaSem === 0 ? `${semPas}º Domingo de Pascua` : `${DIAS_SEMANA[diaSem]} de la ${semPas}ª semana de Pascua`;
                                 }
         const movibles = {
      [claveFecha(bautismo)]: { grado: "Fiesta", color: "blanco", nombre: "El Bautismo del Señor" },
      [claveFecha(sumarDias(ramos, -2))]: { grado: "Conmemoración", color: "morado", nombre: "B.V.M. Nuestra Señora de los Dolores" },
      [claveFecha(pascua)]: { grado: "Solemnidad", color: "blanco", nombre: "Domingo de Pascua de la Resurrección del Señor" },
      [claveFecha(ascension)]: { grado: "Solemnidad", color: "blanco", nombre: "La Ascensión del Señor" },
      [claveFecha(pentecostes)]: { grado: "Solemnidad", color: "rojo", nombre: "Domingo de Pentecostés" },
      [claveFecha(sumarDias(pentecostes, 1))]: { grado: "Memoria obligatoria", color: "blanco", nombre: "B.V. María, Madre de la Iglesia" },
      [claveFecha(sumarDias(pentecostes, 4))]: { grado: "Fiesta", color: "blanco", nombre: "Jesucristo, Sumo y Eterno Sacerdote" },
      [claveFecha(trinidad)]: { grado: "Solemnidad", color: "blanco", nombre: "La Santísima Trinidad" },
      [claveFecha(corpus)]: { grado: "Solemnidad", color: "blanco", nombre: "El Cuerpo y la Sangre de Cristo (Corpus Christi)" },
      [claveFecha(sagradoCorazon)]: { grado: "Solemnidad", color: "blanco", nombre: "El Sagrado Corazón de Jesús" },
      [claveFecha(inmaculadoCorazon)]: { grado: "Memoria obligatoria", color: "blanco", nombre: "El Corazón Inmaculado de María" },
      [claveFecha(cristoRey)]: { grado: "Solemnidad", color: "blanco", nombre: "Nuestro Señor Jesucristo, Rey del Universo" }
    };

    let sagradaFamilia = new Date(anio, 11, 30, 12, 0, 0);
    for (let d = 26; d <= 31; d++) {
      const cand = new Date(anio, 11, d, 12, 0, 0);
      if (cand.getDay() === 0) { sagradaFamilia = cand; break; }
    }
    movibles[claveFecha(sagradaFamilia)] = { grado: "Fiesta", color: "blanco", nombre: "La Sagrada Familia: Jesús, María y José" };

    const fijo = FIJOS_VE[mmdd];
    const mov = movibles[yyyymmdd];
    const domingoFuerte = (diaSem === 0) && (tiempo === "Tiempo de Adviento" || tiempo === "Tiempo de Cuaresma" || tiempo === "Tiempo de Pascua");

    if (mov) {
      celebracion = mov.nombre; grado = mov.grado; color = mov.color;
    } else if (fijo) {
      if (!domingoFuerte && !(diaSem === 0 && fijo.grado !== "Solemnidad" && !(fijo.grado === "Fiesta" && fijo.nombre.includes("Señor")))) {
        celebracion = fijo.nombre; grado = fijo.grado; color = fijo.color;
      }
    }

    let misterioId = "gozosos";
    let misterioNombre = "Misterios Gozosos";
    if (diaSem === 1 || diaSem === 6) { misterioId = "gozosos"; misterioNombre = "Misterios Gozosos"; }
    else if (diaSem === 2 || diaSem === 5) { misterioId = "dolorosos"; misterioNombre = "Misterios Dolorosos"; }
    else if (diaSem === 4) { misterioId = "luminosos"; misterioNombre = "Misterios Luminosos"; }
    else if (diaSem === 3) { misterioId = "gloriosos"; misterioNombre = "Misterios Gloriosos"; }
    else if (diaSem === 0) {
      if (tiempo === "Tiempo de Adviento" || tiempo === "Tiempo de Navidad") { misterioId = "gozosos"; misterioNombre = "Misterios Gozosos"; }
      else if (tiempo === "Tiempo de Cuaresma") { misterioId = "dolorosos"; misterioNombre = "Misterios Dolorosos"; }
      else { misterioId = "gloriosos"; misterioNombre = "Misterios Gloriosos"; }
    }

    return {
      fechaISO: yyyymmdd,
      fechaTexto: `${DIAS_SEMANA[diaSem]}, ${dia} de ${MESES[mes - 1]} de ${anio}`,
      tiempo, color, grado, celebracion, misterioId, misterioNombre
    };
  }

  return { pais: "Venezuela", zonaHoraria: "America/Caracas", version: "2.0.0", obtenerHoy: obtenerDiaLiturgicoVE };
})();
          
