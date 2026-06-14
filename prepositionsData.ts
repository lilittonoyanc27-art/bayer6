/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { PrepositionItem, VerbExpressionItem, QuizQuestion, PrepositionDifference } from './types';

export const prepositionsList: PrepositionItem[] = [
  {
    id: "a",
    spanish: "A",
    armenian: "դեպի, -ին, մոտ, ժամը",
    description: "Ցույց է տալիս ուղղություն, շարժում, կոնկրետ ժամանակ, կամ ուղղված է անձի վրա:",
    usages: [
      {
        title: "Ուղղություն / շարժում դեպի մի տեղ",
        explanation: "Օգտագործվում է, երբ շարժվում ենք դեպի ինչ-որ քաղաք, երկիր կամ վայր:",
        examples: [
          { es: "Voy a España.", hy: "Ես գնում եմ Իսպանիա։" },
          { es: "Vamos al centro.", hy: "Մենք գնում ենք կենտրոն (a + el = al)։" },
          { es: "Ella va a la universidad.", hy: "Նա գնում է համալսարան։" }
        ]
      },
      {
        title: "Ժամ",
        explanation: "Ցույց է տալիս կոնկրետ ժամը, թե երբ է տեղի ունենում գործողությունը:",
        examples: [
          { es: "La clase empieza a las nueve.", hy: "Դասը սկսվում է ժամը իննին։" },
          { es: "Como a las dos.", hy: "Ես ուտում եմ ժամը երկուսին։" }
        ]
      },
      {
        title: "Անձի հետ ուղիղ խնդիր",
        explanation: "Երբ գործողությունն ուղղված է կոնկրետ մարդու (կամ սիրելի կենդանու) վրա, դրվում է a:",
        examples: [
          { es: "Veo a María.", hy: "Ես տեսնում եմ Մարիային։" },
          { es: "Conozco a Carlos.", hy: "Ես ճանաչում եմ Կառլոսին։" }
        ]
      },
      {
        title: "Ir a + infinitivo",
        explanation: "Ապառնի ժամանակի կազմություն՝ պատրաստվել կամ պլանավորել անել ինչ-որ բան:",
        examples: [
          { es: "Voy a estudiar.", hy: "Ես պատրաստվում եմ սովորել։" },
          { es: "Vamos a comer.", hy: "Մենք պատրաստվում ենք ուտել։" },
          { es: "¿Vas a salir?", hy: "Դու պատրաստվո՞ւմ ես դուրս գալ։" }
        ]
      }
    ]
  },
  {
    id: "en",
    spanish: "EN",
    armenian: "մեջ, վրա, -ում, տրանսպորտով",
    description: "Ցույց է տալիս գտնվելու վայր, տրանսպորտային միջոց, կամ կոնկրետ ժամանակահատված (տարի, տարվա եղանակ, ամիս):",
    usages: [
      {
        title: "Գտնվելու վայր",
        explanation: "Ցույց է տալիս, թե որտեղ է գտնվում առարկան կամ անձը (և՛ ներսում, և՛ վրա):",
        examples: [
          { es: "Estoy en casa.", hy: "Ես տանն եմ։" },
          { es: "Vivo en Armenia.", hy: "Ես ապրում եմ Հայաստանում։" },
          { es: "El libro está en la mesa.", hy: "Գիրքը սեղանի վրա է։" }
        ]
      },
      {
        title: "Տրանսպորտային միջոցով",
        explanation: "Ցույց է տալիս, թե ինչ տրանսպորտով ենք ճանապարհորդում (բացառությամբ a pie/ոտքով):",
        examples: [
          { es: "Voy en coche.", hy: "Ես գնում եմ մեքենայով։" },
          { es: "Viajo en avión.", hy: "Ես ճանապարհորդում եմ ինքնաթիռով։" },
          { es: "Vamos en autobús.", hy: "Մենք գնում ենք ավտոբուսով։" }
        ]
      },
      {
        title: "Ժամանակահատված / ամիս / տարի",
        explanation: "Ցույց է տալիս տարեթիվը, տարվա եղանակը կամ ամիսը:",
        examples: [
          { es: "Nací en 2000.", hy: "Ես ծնվել եմ 2000 թվականին։" },
          { es: "En verano hace calor.", hy: "Ամռանը շոգ է լինում։" },
          { es: "En enero hace frío.", hy: "Հունվարին ցուրտ է լինում։" }
        ]
      }
    ]
  },
  {
    id: "de",
    spanish: "DE",
    armenian: "-ից, պատկանելություն, մասին",
    description: "Ցույց է տալիս ծագում, պատկանելություն, պատրաստման նյութ, թեմա կամ ամսաթիվ:",
    usages: [
      {
        title: "Ծագում / որտեղից",
        explanation: "Ցույց է տալիս, թե որտեղից է անձը կամ որտեղից է գալիս:",
        examples: [
          { es: "Soy de Armenia.", hy: "Ես Հայաստանից եմ։" },
          { es: "Vengo de la escuela.", hy: "Ես գալիս եմ դպրոցից։" },
          { es: "Ella es de Madrid.", hy: "Նա Մադրիդից է։" }
        ]
      },
      {
        title: "Պատկանելություն",
        explanation: "Ցույց է տալիս, թե ում է պատկանում առարկան (հայերենի սեռական հոլովը):",
        examples: [
          { es: "Es el coche de Carlos.", hy: "Սա Կառլոսի մեքենան է (de + el = del)։" },
          { es: "La casa de mi abuela es grande.", hy: "Տատիկիս տունը մեծ է։" }
        ]
      },
      {
        title: "Նյութ",
        explanation: "Ցույց է տալիս, թե ինչ նյութից է պատրաստված առարկան:",
        examples: [
          { es: "Una mesa de madera.", hy: "Փայտե սեղան (փայտից սեղան)։" },
          { es: "Una chaqueta de cuero.", hy: "Կաշվե բաճկոն։" }
        ]
      },
      {
        title: "Թեմա՝ մասին",
        explanation: "Ցույց է տալիս, թե ինչի մասին է խոսքը:",
        examples: [
          { es: "Hablamos de viajes.", hy: "Մենք խոսում ենք ճանապարհորդությունների մասին։" },
          { es: "Un libro de historia.", hy: "Պատմության գիրք։" }
        ]
      },
      {
        title: "Ամսաթիվ",
        explanation: "Օգտագործվում է ամսաթիվը և տարեթիվը նշելիս:",
        examples: [
          { es: "Es el 14 de junio de 2026.", hy: "2026 թվականի հունիսի 14-ն է։" }
        ]
      }
    ]
  },
  {
    id: "con",
    spanish: "CON",
    armenian: "հետ, միջոցով",
    description: "Ցույց է տալիս ուղեկցություն (մեկի հետ), գործողության կատարման գործիք կամ բաղադրություն:",
    usages: [
      {
        title: "Մեկի հետ",
        explanation: "Ուղեկցություն կամ համատեղ գործողություն:",
        examples: [
          { es: "Voy con mi amiga.", hy: "Ես գնում եմ ընկերուհուս հետ։" },
          { es: "Vivo con mi familia.", hy: "Ես ապրում եմ ընտանիքիս հետ։" }
        ]
      },
      {
        title: "Միջոց / ինչ-որ բանով",
        explanation: "Այն գործիքը կամ միջոցը, որով կատարվում է գործողությունը:",
        examples: [
          { es: "Escribo con un bolígrafo.", hy: "Ես գրում եմ գրիչով (գրիչի միջոցով)։" },
          { es: "Corto el pan con un cuchillo.", hy: "Ես հացը կտրում եմ դանակով։" }
        ]
      },
      {
        title: "Կազմություն / ինչով",
        explanation: "Ուտելիքի բաղադրիչները կամ պարունակությունը:",
        examples: [
          { es: "Café con leche.", hy: "Կաթով սուրճ։" },
          { es: "Pan con queso.", hy: "Պանրով հաց։" }
        ]
      }
    ]
  },
  {
    id: "sin",
    spanish: "SIN",
    armenian: "առանց",
    description: "Ցույց է տալիս ինչ-որ բանի կամ ինչ-որ մեկի բացակայությունը:",
    usages: [
      {
        title: "Առանց ինչ-որ բանի",
        explanation: "Բացառում է բաղադրիչը, ուղեկցությունը կամ միջոցը:",
        examples: [
          { es: "Café sin azúcar.", hy: "Սուրճ առանց շաքարի։" },
          { es: "No puedo vivir sin música.", hy: "Չեմ կարող ապրել առանց երաժշտության։" },
          { es: "Salgo sin abrigo.", hy: "Ես դուրս եմ գալիս առանց վերարկուի։" }
        ]
      }
    ]
  },
  {
    id: "para",
    spanish: "PARA",
    armenian: "համար, նպատակ, վերջնաժամկետ",
    description: "Ցույց է տալիս գործողության նպատակակետը, նպատակը, վերջնաժամկետը կամ հասցեատիրոջը:",
    usages: [
      {
        title: "Նպատակ (Para + Infinitivo)",
        explanation: "Ցույց է տալիս, թե ինչ նպատակով է կատարվում գործողությունը:",
        examples: [
          { es: "Estudio para aprender español.", hy: "Ես սովորում եմ, որպեսզի իսպաներեն սովորեմ (սովորելու նպատակով)։" },
          { es: "Trabajo para ganar dinero.", hy: "Ես աշխատում եմ գումար վաստակելու համար։" }
        ]
      },
      {
        title: "Մարդու համար (Հասցեատեր)",
        explanation: "Ցույց է տալիս այն անձին, ում համար նախատեսված է առարկան կամ գործողությունը:",
        examples: [
          { es: "Este regalo es para ti.", hy: "Այս նվերը քեզ համար է։" },
          { es: "Compro flores para mi madre.", hy: "Ես ծաղիկներ եմ գնում մայրիկիս համար։" }
        ]
      },
      {
        title: "Վերջնաժամկետ (Deadline)",
        explanation: "Ցույց է տալիս այն ժամանակային սահմանը, մինչև երբ պետք է արվի գործը:",
        examples: [
          { es: "Necesito el trabajo para mañana.", hy: "Ինձ աշխատանքը պետք է մինչև վաղը։" },
          { es: "La tarea es para el lunes.", hy: "Առաջադրանքը երկուշաբթի օրվա համար է (լինելու է երկուշաբթի)։" }
        ]
      },
      {
        title: "Ուղղություն / նպատակակետ",
        explanation: "Ցույց է տալիս վերջնական կորդինատը, ուր ուղևորվում ենք:",
        examples: [
          { es: "Salimos para Madrid.", hy: "Մենք մեկնում ենք Մադրիդ (ուղղությունը Մադրիդն է)։" }
        ]
      }
    ]
  },
  {
    id: "por",
    spanish: "POR",
    armenian: "պատճառով, միջոցով, մոտավոր ժամանակ/տեղ",
    description: "Ցույց է տալիս պատճառ, միջոց, օրվա մոտավոր ժամանակահատված, փոխանակում կամ ընդհանուր տարածքով քայլելը:",
    usages: [
      {
        title: "Պատճառ / Շարժառիթ",
        explanation: "Ցույց է տալիս, թե ինչու կամ ինչի պատճառով է կատարվել գործողությունը:",
        examples: [
          { es: "No salgo por la lluvia.", hy: "Ես դուրս չեմ գալիս անձրևի պատճառով։" },
          { es: "Gracias por tu ayuda.", hy: "Շնորհակալություն քո օգնության համար (օգնության պատճառով)։" }
        ]
      },
      {
        title: "Գործիք / Միջոց / Կապ",
        explanation: "Ցույց է տալիս կապի կամ հաղորդակցման միջոցը:",
        examples: [
          { es: "Te llamo por teléfono.", hy: "Ես քեզ զանգում եմ հեռախոսով։" },
          { es: "Lo envío por correo.", hy: "Ես դա ուղարկում եմ փոստով։" }
        ]
      },
      {
        title: "Մոտավոր ժամանակ (օրվա մասեր)",
        explanation: "Ցույց է տալիս օրվա ընդհանուր ժամանակը (առավոտյան, կեսօրից հետո, երեկոյան):",
        examples: [
          { es: "Por la mañana estudio.", hy: "Առավոտյան ես սովորում եմ։" },
          { es: "Por la tarde descanso.", hy: "Կեսօրից հետո ես հանգստանում եմ։" }
        ]
      },
      {
        title: "Տարածքով / Շուրջը / Միջով",
        explanation: "Ցույց է տալիս անորոշ կամ ընդհանուր շարժում տարածքով:",
        examples: [
          { es: "Paseo por el centro.", hy: "Ես զբոսնում եմ կենտրոնում (կենտրոնի տարածքով)։" },
          { es: "Caminamos por la ciudad.", hy: "Մենք քայլում ենք քաղաքով։" }
        ]
      },
      {
        title: "Փոխանակում / Արժեք",
        explanation: "Օգտագործվում է գնումների ժամանակ, երբ ինչ-որ բան փոխարինում կամ վճարում ենք:",
        examples: [
          { es: "Pago 20 euros por la camiseta.", hy: "Ես շապիկի համար վճարում եմ 20 եվրո։" }
        ]
      }
    ]
  },
  {
    id: "sobre",
    spanish: "SOBRE",
    armenian: "վրա, մասին, մոտավորապես",
    description: "Ցույց է տալիս ֆիզիկական տեղադրություն ինչ-որ բանի վրա, քննարկվող թեմա կամ մոտավոր ժամանակ:",
    usages: [
      {
        title: "Ֆիզիկական տեղադրություն՝ վրա",
        explanation: "Նշանակում է պահարանի, սեղանի կամ այլ հարթության վրա (հաճախ փոխարինելի է encima de-ի հետ):",
        examples: [
          { es: "El libro está sobre la mesa.", hy: "Գիրքը սեղանի վրա է։" }
        ]
      },
      {
        title: "Թեմա՝ մասին",
        explanation: "Ցույց է տալիս խոսակցության, գրքի կամ ֆիլմի նյութը:",
        examples: [
          { es: "Hablamos sobre España.", hy: "Մենք խոսում ենք Իսպանիայի մասին։" },
          { es: "Un documental sobre animales.", hy: "Վավերագրական ֆիլմ կենդանիների մասին։" }
        ]
      },
      {
        title: "Մոտավոր ժամանակ (Մոտավորապես)",
        explanation: "Ցույց է տալիս ոչ ճշգրիտ ժամաքանակ:",
        examples: [
          { es: "Llego sobre las cinco.", hy: "Ես կհասնեմ մոտ ժամը հինգին։" }
        ]
      }
    ]
  },
  {
    id: "entre",
    spanish: "ENTRE",
    armenian: "միջև, մեջտեղում",
    description: "Օգտագործվում է երկու կամ ավելի առարկաների, մարդկանց կամ վայրերի միջև տարածությունը կամ հարաբերությունները նշելու համար:",
    usages: [
      {
        title: "Միջև (տարածություն կամ անձինք)",
        explanation: "Ցույց է տալիս գտնվելու վայրը երկու կետերի միջև կամ համատեղ գործունեություն:",
        examples: [
          { es: "La farmacia está entre el banco y la tienda.", hy: "Դեղատունը բանկի և խանութի միջև է։" },
          { es: "Entre tú y yo no hay problema.", hy: "Քո և իմ միջև խնդիր չկա։" },
          { es: "Entre todos podemos hacerlo.", hy: "Բոլորս միասին (մեր միջև) կարող ենք դա անել։" }
        ]
      }
    ]
  },
  {
    id: "hasta",
    spanish: "HASTA",
    armenian: "մինչև",
    description: "Ցույց է տալիս գործողության, ժամանակի կամ տարածության վերջնական կետը (սահմանը):",
    usages: [
      {
        title: "Մինչև (ժամանակ, տարածություն կամ ողջույն)",
        explanation: "Սահմանափակում է գործողության ավարտը կամ հրաժեշտի խոսքերում է:",
        examples: [
          { es: "Trabajo hasta las seis.", hy: "Ես աշխատում եմ մինչև ժամը վեցը։" },
          { es: "Camino hasta la escuela.", hy: "Ես քայլում եմ մինչև դպրոց։" },
          { es: "Hasta mañana.", hy: "Մինչև վաղը։" },
          { es: "Hasta luego.", hy: "Մինչ հանդիպում (մինչ երբեմն)։" }
        ]
      }
    ]
  },
  {
    id: "desde",
    spanish: "DESDE",
    armenian: "սկսած, -ից",
    description: "Ցույց է տալիս գործողության սկզբնակետը ժամանակի կամ տարածության մեջ:",
    usages: [
      {
        title: "Սկսած մի կետից (ժամանակ կամ տարածություն)",
        explanation: "Արտահայտում է այն կետը, որտեղից սկսվել է իրավիճակը:",
        examples: [
          { es: "Trabajo desde las nueve.", hy: "Ես աշխատում եմ ժամը իննից (իննից սկսած)։" },
          { es: "Vivo aquí desde 2020.", hy: "Ես այստեղ ապրում եմ 2020 թվականից։" },
          { es: "Desde mi casa hasta la escuela hay diez minutos.", hy: "Իմ տնից մինչև դպրոց տասը րոպե է։" }
        ]
      }
    ]
  },
  {
    id: "durante",
    spanish: "DURANTE",
    armenian: "ընթացքում",
    description: "Ցույց է տալիս ժամանակի տևողությունը, որի ընթացքում կատարվում է ինչ-որ գործողություն:",
    usages: [
      {
        title: "Գործողության տևողություն",
        explanation: "Ցույց է տալիս իրադարձության ժամանակային միջակայքը:",
        examples: [
          { es: "Durante el verano viajo mucho.", hy: "Ամռան ընթացքում ես շատ եմ ճանապարհորդում։" },
          { es: "Durante la clase hablamos español.", hy: "Դասի ընթացքում մենք խոսում ենք իսպաներեն։" },
          { es: "Durante la película no hablo.", hy: "Ֆիլմի ընթացքում ես չեմ խոսում։" }
        ]
      }
    ]
  },
  {
    id: "antes_de",
    spanish: "ANTES DE",
    armenian: "առաջ",
    description: "Ցույց է տալիս ժամանակային կամ գրավոր հերթականության մեջ ավելի վաղ տեղի ունեցած իրադարձություն:",
    usages: [
      {
        title: "Գործողությունից կամ ժամից առաջ",
        explanation: "Օգտագործվում է գոյականների կամ անորոշ դերբայների հետ:",
        examples: [
          { es: "Antes de comer, me lavo las manos.", hy: "Ուտելուց առաջ լվանում եմ ձեռքերս։" },
          { es: "Antes del viaje, preparo la maleta.", hy: "Ճանապարհորդությունից առաջ պատրաստում եմ ճամպրուկը (antes de + el = del)։" },
          { es: "Antes de dormir, leo un libro.", hy: "Քնելուց առաջ գիրք եմ կարդում։" }
        ]
      }
    ]
  },
  {
    id: "despues_de",
    spanish: "DESPUÉS DE",
    armenian: "հետո",
    description: "Ցույց է տալիս ժամանակային հերթականության մեջ ավելի ուշ տեղի ունեցած իրադարձություն:",
    usages: [
      {
        title: "Գործողությունից կամ ժամից հետո",
        explanation: "Հաջորդող իրադարձությունը նշելու համար:",
        examples: [
          { es: "Después de clase voy a casa.", hy: "Դասից հետո գնում եմ տուն։" },
          { es: "Después de comer, descanso.", hy: "Ուտելուց հետո հանգստանում եմ։" },
          { es: "Después del trabajo, salgo con mis amigos.", hy: "Աշխատանքից հետո դուրս եմ գալիս ընկերներիս հետ (de + el = del)։" }
        ]
      }
    ]
  },
  {
    id: "encima_de",
    spanish: "ENCIMA DE",
    armenian: "վերևում / վրա",
    description: "Ցույց է տալիս ֆիզիկապես ինչ-որ բանի վրա կամ դրա վերին մասում գտնվելը:",
    usages: [
      {
        title: "Ֆիզիկապես վրա",
        explanation: "Կոնկրետ հպումով կամ առանց հպման, բարձր դիրք մեկ այլ առարկայի նկատմամբ:",
        examples: [
          { es: "El gato está encima de la cama.", hy: "Կատուն մահճակալի վրա է։" },
          { es: "El móvil está encima de la mesa.", hy: "Հեռախոսը սեղանի վրա է։" }
        ]
      }
    ]
  },
  {
    id: "debajo_de",
    spanish: "DEBAJO DE",
    armenian: "տակ",
    description: "Ցույց է տալիս ֆիզիկապես ինչ-որ բանի ներքևում կամ տակը գտնվելը:",
    usages: [
      {
        title: "Ֆիզիկապես տակ",
        explanation: "Ցույց է տալիս ստորին դիրքը:",
        examples: [
          { es: "El perro está debajo de la mesa.", hy: "Շունը սեղանի տակ է։" },
          { es: "Mis zapatos están debajo de la cama.", hy: "Իմ կոշիկները մահճակալի տակ են։" }
        ]
      }
    ]
  },
  {
    id: "delante_de",
    spanish: "DELANTE DE",
    armenian: "առջևում",
    description: "Ցույց է տալիս, որ առարկան կամ անձը գտնվում է մեկ այլ բանի դիմացի կողմում կամ առջևում:",
    usages: [
      {
        title: "Առջևում գտնվելը",
        explanation: "Դիրքը մյուսի դիմացի մասում:",
        examples: [
          { es: "El coche está delante de la casa.", hy: "Մեքենան տան առջևում է։" },
          { es: "Estoy delante de la escuela.", hy: "Ես դպրոցի առջևում եմ։" }
        ]
      }
    ]
  },
  {
    id: "detras_de",
    spanish: "DETRÁS DE",
    armenian: "հետևում",
    description: "Ցույց է տալիս, որ առարկան կամ անձը գտնվում է մեկ այլ բանի հետևի մասում:",
    usages: [
      {
        title: "Հետևում գտնվելը",
        explanation: "Թիկունքում կամ հետևի տարածքում տեղադրվածությունը:",
        examples: [
          { es: "El jardín está detrás de la casa.", hy: "Այգին տան հետևում է։" },
          { es: "La mochila está detrás de la silla.", hy: "Ուսապարկը աթոռի հետևում է։" }
        ]
      }
    ]
  },
  {
    id: "al_lado_de",
    spanish: "AL LADO DE",
    armenian: "կողքին",
    description: "Ցույց է տալիս անմիջապես կողքին կամ հարևանությամբ գտնվելը:",
    usages: [
      {
        title: "Կողքին լինելը",
        explanation: "Հարևանությամբ, կից տարածքում:",
        examples: [
          { es: "La farmacia está al lado del supermercado.", hy: "Դեղատունը սուպերմարկետի կողքին է (al lado de + el = del)։" },
          { es: "Estoy al lado de mi amiga.", hy: "Ես ընկերուհուս կողքին եմ։" }
        ]
      }
    ]
  },
  {
    id: "cerca_de",
    spanish: "CERCA DE",
    armenian: "մոտ",
    description: "Ցույց է տալիս կարճ տարածություն կամ մոտիկություն ինչ-որ բանի նկատմամբ:",
    usages: [
      {
        title: "Տարածքային մոտիկություն",
        explanation: "Ոչ հեռու գտնվող վայր:",
        examples: [
          { es: "Vivo cerca del centro.", hy: "Ես ապրում եմ կենտրոնի մոտ (cerca de + el = del)։" },
          { es: "La escuela está cerca de mi casa.", hy: "Դպրոցը իմ տան մոտ է։" }
        ]
      }
    ]
  },
  {
    id: "lejos_de",
    spanish: "LEJOS DE",
    armenian: "հեռու",
    description: "Ցույց է տալիս մեծ տարածություն կամ հեռավորություն ինչ-որ բանից:",
    usages: [
      {
        title: "Տարածքային հեռավորություն",
        explanation: "Զգալի հեռավորության վրա գտնվելը:",
        examples: [
          { es: "Vivo lejos de la universidad.", hy: "Ես ապրում եմ համալսարանից հեռու։" },
          { es: "El hotel está lejos del centro.", hy: "Հյուրանոցը կենտրոնից հեռու է (de + el = del)։" }
        ]
      }
    ]
  },
  {
    id: "frente_a",
    spanish: "FRENTE A",
    armenian: "դիմաց",
    description: "Ցույց է տալիս, որ առարկաները կամ անձինք գտնվում են դեմ-դիմաց:",
    usages: [
      {
        title: "Դիմացի դիրք",
        explanation: "Ուղիղ հակառակ կողմում գտնվելը:",
        examples: [
          { es: "El banco está frente a la farmacia.", hy: "Բանկը դեղատան դիմաց է։" },
          { es: "Estoy frente al hotel.", hy: "Ես հյուրանոցի դիմաց եմ (frente a + el = al)։" }
        ]
      }
    ]
  },
  {
    id: "alrededor_de",
    spanish: "ALREDEDOR DE",
    armenian: "շուրջը",
    description: "Ցույց է տալիս շրջանաձև դիրք կամ տարածք ինչ-որ բանի շուրջը:",
    usages: [
      {
        title: "Շուրջը գտնվելը կամ շարժվելը",
        explanation: "Բոլոր կողմերից շրջապատող կամ պտտվող դիրք:",
        examples: [
          { es: "Hay flores alrededor de la casa.", hy: "Տան շուրջը ծաղիկներ կան։" },
          { es: "Caminamos alrededor del parque.", hy: "Մենք քայլում ենք այգու շուրջը (de + el = del)։" }
        ]
      }
    ]
  },
  {
    id: "hacia",
    spanish: "HACIA",
    armenian: "դեպի, մոտավորապես",
    description: "Ցույց է տալիս ուղղություն (բայց ոչ պարտադիր վերջնական կետին հասնելը) կամ ժամանակի մոտավորություն:",
    usages: [
      {
        title: "Ուղղություն դեպի",
        explanation: "Շարժվել ինչ-որ բանի ուղղությամբ (frequently translated as 'toward'):",
        examples: [
          { es: "Voy hacia el centro.", hy: "Ես գնում եմ դեպի կենտրոն (կենտրոնի ուղղությամբ)։" },
          { es: "Camina hacia la puerta.", hy: "Նա քայլում է դեպի դուռը։" }
        ]
      },
      {
        title: "Մոտավոր ժամանակ",
        explanation: "Օգտագործվում է մոտավոր ժամ նշելիս:",
        examples: [
          { es: "Llegaré hacia las cinco.", hy: "Ես կհասնեմ մոտ ժամը հինգին։" }
        ]
      }
    ]
  },
  {
    id: "contra",
    spanish: "CONTRA",
    armenian: "դեմ, ընդդեմ",
    description: "Ցույց է տալիս հակառակություն, բախում կամ ֆիզիկական հենվել ինչ-որ բանի:",
    usages: [
      {
        title: "Ընդդեմ / Դեմ լինելը",
        explanation: "Գաղափարների հակադրություն կամ սպորտային մրցակցություն:",
        examples: [
          { es: "Estoy contra esta idea.", hy: "Ես դեմ եմ այս գաղափարին։" },
          { es: "El equipo juega contra España.", hy: "Թիմը խաղում է Իսպանիայի դեմ։" }
        ]
      }
    ]
  },
  {
    id: "segun",
    spanish: "SEGÚN",
    armenian: "ըստ",
    description: "Ցույց է տալիս տեղեկատվության աղբյուրը կամ տեսակետը:",
    usages: [
      {
        title: "Ըստ ինչ-որ մեկի կամ աղբյուրի",
        explanation: "Հղում է կատարում անձին կամ կանոնին:",
        examples: [
          { es: "Según mi madre, hace frío.", hy: "Ըստ մայրիկիս՝ ցուրտ է։" },
          { es: "Según el profesor, esto es importante.", hy: "Ըստ ուսուցչի՝ սա կարևոր է։" }
        ]
      }
    ]
  },
  {
    id: "a_traves_de",
    spanish: "A TRAVÉS DE",
    armenian: "միջոցով / միջով",
    description: "Ցույց է տալիս միջավայրը, որի միջով անցնում է ինչ-որ բան, կամ օգնող միջոցը:",
    usages: [
      {
        title: "Միջոցով / Օգնությամբ",
        explanation: "Ինչ-որ բան սովորելու կամ անելու գործիքը/աղբյուրը:",
        examples: [
          { es: "Aprendo español a través de videos.", hy: "Ես իսպաներեն եմ սովորում տեսանյութերի միջոցով։" }
        ]
      },
      {
        title: "Միջով (ֆիզիկական անցում)",
        explanation: "Անցնել տարածության կամ պատնեշի միջով:",
        examples: [
          { es: "La luz entra a través de la ventana.", hy: "Լույսը մտնում է պատուհանի միջով։" }
        ]
      }
    ]
  },
  {
    id: "junto_a",
    spanish: "JUNTO A",
    armenian: "կողքին, մոտ",
    description: "Ցույց է տալիս անմիջական մոտիկություն կամ դիրք ինչ-որ բանի կողքին:",
    usages: [
      {
        title: "Կողքին կամ կից լինելը",
        explanation: "Շատ մոտ կամ միասին գտնվելը:",
        examples: [
          { es: "Me siento junto a mi amiga.", hy: "Ես նստում եմ ընկերուհուս կողքին։" },
          { es: "La casa está junto al río.", hy: "Տունը գետի մոտ է (junto a + el = al)։" }
        ]
      }
    ]
  },
  {
    id: "excepto_salvo",
    spanish: "EXCEPTO / SALVO",
    armenian: "բացի",
    description: "Օգտագործվում է խմբից կամ կանոնից բացառում անելու համար:",
    usages: [
      {
        title: "Բացառում",
        explanation: "Ցույց է տալիս, որ տվյալ տարրը չի ներառվում ընդհանուր խմբում:",
        examples: [
          { es: "Todos vienen excepto Carlos.", hy: "Բոլորը գալիս են, բացի Կառլոսից։" },
          { es: "Me gusta todo salvo esta comida.", hy: "Ինձ ամեն ինչ դուր է գալիս, բացի այս ուտելիքից։" }
        ]
      }
    ]
  },
  {
    id: "incluso",
    spanish: "INCLUSO",
    armenian: "նույնիսկ",
    description: "Օգտագործվում է ընդգծելու համար մի բան, որն անսպասելի է կամ ծայրահեղ:",
    usages: [
      {
        title: "Նույնիսկ (շեշտադրում)",
        explanation: "Ներառում է ծայրահեղ կամ անսպասելի տարբերակը ևս:",
        examples: [
          { es: "Incluso mi hermano entiende esta regla.", hy: "Նույնիսկ եղբայրս է հասկանում այս կանոնը։" },
          { es: "Todos vinieron, incluso Ana.", hy: "Բոլորը եկան, նույնիսկ Անան։" }
        ]
      }
    ]
  }
];

// 6 Words / Expressions with explanations requested in prompt
export const sixKeyExpressions: VerbExpressionItem[] = [
  {
    id: "sonar_con",
    verb: "Soñar con",
    translation: "երազել ինչ-որ բանի / մեկի մասին",
    exampleEs: "Sueño con viajar a España.",
    exampleHy: "Ես երազում եմ Իսպանիա ճանապարհորդելու մասին։",
    tip: "Իսպաներենում «երազել» երևույթի հետ միշտ օգտագործվում է 'con' («հետ») նախդիրը, այլ ոչ թե 'de' կամ 'sobre'-ն, ինչպես մտածում ենք հայերենում («մասին»)։"
  },
  {
    id: "pensar_en",
    verb: "Pensar en",
    translation: "մտածել ինչ-որ բանի / մեկի մասին",
    exampleEs: "Pienso en mi futuro.",
    exampleHy: "Ես մտածում եմ իմ ապագայի մասին։",
    tip: "«Մտածել ինչ-որ բանի մասին» արտահայտելիս օգտագործում ենք 'en' («մեջ») նախդիրը։ 'Pensar de' օգտագործվում է միայն այն ժամանակ, երբ հարցնում ենք մեկի կարծիքը (օր.՝ ¿Qué piensas de mi coche? - Ի՞նչ ես կարծում մեքենայիս մասին)։"
  },
  {
    id: "depender_de",
    verb: "Depender de",
    translation: "կախված լինել ինչ-որ բանից / մեկից",
    exampleEs: "La decisión depende del tiempo.",
    exampleHy: "Որոշումը կախված է եղանակից (depende de + el = del)։",
    tip: "Իսպաներենում «կախում ունենալ» կապակցության հետ պարտադիր օգտագործվում է 'de' («-ից») նախդիրը։"
  },
  {
    id: "enamorarse_de",
    verb: "Enamorarse de",
    translation: "սիրահարվել ինչ-որ մեկին",
    exampleEs: "Él se enamoró de ella inmediatamente.",
    exampleHy: "Նա անմիջապես սիրահարվեց նրան։",
    tip: "Հայերենում սիրահարվում ենք «ինչ-որ մեկԻՆ» (տրական հոլով), իսկ իսպաներենում սիրահարվում ենք «ինչ-որ մեկԻՑ» (օգտագործվում է 'de' նախդիրը)։"
  },
  {
    id: "aprender_a",
    verb: "Aprender a",
    translation: "սովորել անել ինչ-որ բան",
    exampleEs: "Aprendo a hablar español con fluidez.",
    exampleHy: "Ես սովորում եմ սահուն խոսել իսպաներեն։",
    tip: "Երբ 'aprender' (սովորել) բային հաջորդում է մեկ այլ բայի անորոշ դերբայ (Infinitivo), նրանց միջև պրակտիկորեն միշտ դրվում է 'a' նախդիրը։"
  },
  {
    id: "consistir_en",
    verb: "Consistir en",
    translation: "բաղկացած լինել / կայանալ ինչ-որ բանի մեջ",
    exampleEs: "El examen consiste en tres partes.",
    exampleHy: "Քննությունը բաղկացած է երեք մասից (կայանում է երեք մասերի մեջ)։",
    tip: "Իսպաներենում «բաղկացած լինել» կամ «կայանալ» բայերի հետ գործածվում է 'en' («մեջ») նախդիրը, ի տարբերություն հայերենի «-ից» հոլովի։"
  }
];

export const prepositionDifferences: PrepositionDifference[] = [
  {
    id: "para_por",
    title: "PARA և POR տարբերությունը",
    leftTitle: "PARA",
    rightTitle: "POR",
    leftDesc: "Նպատակ, ում համար (հասցեատեր), վերջնաժամկետ, ուղղություն",
    rightDesc: "Պատճառ, միջոց (հեռախոս, մեքենա), մոտավոր ժամանակ/տեղ, փոխանակում",
    comparisonPoints: [
      {
        leftEs: "Trabajo para ganar dinero.",
        leftHy: "Ես աշխատում եմ գումար վաստակելու համար (Նպատակ)։",
        rightEs: "No trabajo por la enfermedad.",
        rightHy: "Ես չեմ աշխատում հիվանդության պատճառով (Պատճառ)։",
        context: "Նպատակն ընդդեմ Պատճառի"
      },
      {
        leftEs: "Este regalo es para Ana.",
        leftHy: "Այս նվերը Անայի համար է (Հասցեատեր)։",
        rightEs: "Gracias por el regalo.",
        rightHy: "Շնորհակալություն նվերի համար (Պատճառ/Փոխանակում)։",
        context: "Հասցեատերն ընդդեմ Շնորհակալության առարկայի"
      }
    ]
  },
  {
    id: "a_en",
    title: "A vs EN տարբերությունը",
    leftTitle: "A (դեպի)",
    rightTitle: "EN (մեջ, վրա)",
    leftDesc: "Շարժում և ուղղություն դեպի տեղ",
    rightDesc: "Գտնվելու վայր (ստատիկ կանգնած/մնացած)",
    comparisonPoints: [
      {
        leftEs: "Voy a Madrid.",
        leftHy: "Ես գնում եմ Մադրիդ (Շարժում դեպի)։",
        rightEs: "Estoy en Madrid.",
        rightHy: "Ես Մադրիդում եմ (Ստատիկ գտնվելու վայր)։",
        context: "Դինամիկ շարժումն ընդդեմ Ստատիկ գտնվելու"
      }
    ]
  },
  {
    id: "de_desde",
    title: "DE vs DESDE տարբերությունը",
    leftTitle: "DE (-ից)",
    rightTitle: "DESDE (սկսած...-ից)",
    leftDesc: "Ծագում, պատկանելություն, ընդհանուր սկզբնակետ",
    rightDesc: "Գործողության կոնկրետ սկիզբ ժամանակային կամ ֆիզիկական կետից",
    comparisonPoints: [
      {
        leftEs: "Soy de Armenia.",
        leftHy: "Ես Հայաստանից եմ (Ծագում)։",
        rightEs: "Trabajo desde las nueve.",
        rightHy: "Ես աշխատում եմ ժամը իննից սկսած (Սկիզբ ժամանակի մեջ)։",
        context: "Ծագումն ընդդեմ Գործողության սկզբի"
      }
    ]
  },
  {
    id: "hasta_hacia",
    title: "HASTA vs HACIA տարբերությունը",
    leftTitle: "HASTA (մինչև)",
    rightTitle: "HACIA (դեպի / մոտավորապես)",
    leftDesc: "Վերջնակետ կամ վերջին սահման",
    rightDesc: "Մոտավոր ուղղություն կամ մոտավոր ժամ ժամանակի մեջ",
    comparisonPoints: [
      {
        leftEs: "Trabajo hasta las seis.",
        leftHy: "Ես աշխատում եմ մինչև ժամը վեցը (Վերջնակետ)։",
        rightEs: "Voy hacia el centro.",
        rightHy: "Ես գնում եմ դեպի կենտրոն (ուղղությամբ, ոչ փաստացի սահման)։",
        context: "Սահմանային կետն ընդդեմ Ուղղության"
      }
    ]
  },
  {
    id: "sobre_encimade",
    title: "SOBRE vs ENCIMA DE տարբերությունը",
    leftTitle: "SOBRE (վրա / մասին)",
    rightTitle: "ENCIMA DE (ֆիզիկապես վրա)",
    leftDesc: "Կարող է նշանակել թե՛ ֆիզիկական դիրք, թե՛ վերացական թեմա (մասին / շուրջ)",
    rightDesc: "Բացառապես ֆիզիկական տեղադրություն մեկ այլ առարկայի վրա",
    comparisonPoints: [
      {
        leftEs: "Hablamos sobre música.",
        leftHy: "Մենք խոսում ենք երաժշտության մասին (Վերացական թեմա)։",
        rightEs: "El móvil está encima de la mesa.",
        rightHy: "Հեռախոսը սեղանի վրա է (Ֆիզիկական տիրույթ)։",
        context: "Թեման ընդդեմ Ֆիզիկական սեղմվածության"
      }
    ]
  }
];

export const quizQuestions: QuizQuestion[] = [
  {
    id: "q1",
    sentence: "Voy _____ España este verano.",
    correctAnswer: "a",
    options: ["a", "en", "de", "con"],
    translationHy: "Ես գնում եմ Իսպանիա այս ամառ։",
    explanation: "Շարժում և ուղղություն դեպի վայր արտահայտելու համար օգտագործվում է 'a' նախդիրը:",
    preposition: "a"
  },
  {
    id: "q2",
    sentence: "El libro está _____ la mesa.",
    correctAnswer: "en",
    options: ["a", "en", "con", "sin"],
    translationHy: "Գիրքը սեղանի վրա է։",
    explanation: "'en' նախդիրը ցույց է տալիս գտնվելու վայր (ինչպես մեջ, այնպես էլ վրա տիրույթներում)։",
    preposition: "en"
  },
  {
    id: "q3",
    sentence: "Soy _____ Armenia y vivo en Ereván.",
    correctAnswer: "de",
    options: ["de", "desde", "a", "en"],
    translationHy: "Ես Հայաստանից եմ և ապրում եմ Երևանում։",
    explanation: "Ծագում կամ հայրենիք նշելիս միշտ օգտագործվում է 'de' նախդիրը:",
    preposition: "de"
  },
  {
    id: "q4",
    sentence: "Voy al trabajo _____ coche todos los días.",
    correctAnswer: "en",
    options: ["en", "por", "con", "a"],
    translationHy: "Ես ամեն օր աշխատանքի եմ գնում մեքենայով։",
    explanation: "Տրանսպորտային միջոցներով ճանապարհորդելիս օգտագործում ենք 'en' նախդիրը (en coche, en autobús, en tren)։",
    preposition: "en"
  },
  {
    id: "q5",
    sentence: "No puedo tomar café _____ azúcar, me amarga mucho.",
    correctAnswer: "sin",
    options: ["con", "sin", "para", "por"],
    translationHy: "Չեմ կարող սուրճ խմել առանց շաքարի, ինձ շատ է դառնում։",
    explanation: "Բաղադրիչի կամ առարկայի բացակայությունն արտահայտում ենք 'sin' (առանց) նախդիրով:",
    preposition: "sin"
  },
  {
    id: "q6",
    sentence: "Estudio mucho _____ hablar español como un nativo.",
    correctAnswer: "para",
    options: ["por", "para", "de", "hacia"],
    translationHy: "Ես շատ եմ սովորում, որպեսզի (նպատակով) խոսեմ իսպաներեն ինչպես տեղացի։",
    explanation: "Գործողության հստակ նպատակը ('para' + infinitivo) արտահայտելու համար օգտագործում ենք 'para' նախդիրը:",
    preposition: "para"
  },
  {
    id: "q7",
    sentence: "No pudimos salir de paseo _____ la intensa lluvia.",
    correctAnswer: "por",
    options: ["para", "por", "desde", "sin"],
    translationHy: "Մենք չկարողացանք զբոսանքի գնալ ուժեղ անձրևի պատճառով։",
    explanation: "Գործողության պատճառը կամ շարժառիթն արտահայտվում է 'por' նախդիրով:",
    preposition: "por"
  },
  {
    id: "q8",
    sentence: "Te llamo _____ teléfono esta noche, ¿vale?",
    correctAnswer: "por",
    options: ["con", "en", "por", "a"],
    translationHy: "Այսօր երեկոյան քեզ կզանգեմ հեռախոսով, եղա՞վ։",
    explanation: "Հաղորդակցման կամ կապի միջոցները (հեռախոս, փոստ, համացանց) իսպաներենում տրվում են 'por' նախդիրով:",
    preposition: "por"
  },
  {
    id: "q9",
    sentence: "Siempre he soñado _____ conocer las playas de España.",
    correctAnswer: "con",
    options: ["sobre", "de", "en", "con"],
    translationHy: "Ես միշտ երազել եմ Իսպանիայի լողափերը տեսնելու մասին։",
    explanation: "'Soñar con' կայուն արտահայտություն է, որը նշանակում է «երազել ինչ-որ բանի մասին»։",
    preposition: "con"
  },
  {
    id: "q10",
    sentence: "La farmacia está _____ el banco y la pastelería.",
    correctAnswer: "entre",
    options: ["entre", "sobre", "hasta", "contra"],
    translationHy: "Դեղատունը բանկի և հրուշակագործարանի միջև է։",
    explanation: "Երկու կետերի կամ առարկաների միջև տարածությունը նշվում է 'entre' նախդիրով:",
    preposition: "entre"
  },
  {
    id: "q11",
    sentence: "La reunión de trabajo empezará _____ las tres en punto.",
    correctAnswer: "a",
    options: ["en", "a", "sobre", "de"],
    translationHy: "Աշխատանքային հանդիպումը կսկսվի ուղիղ ժամը երեքին։",
    explanation: "Կոնկրետ ժամը նշվում է 'a' նախդիրով (a las tres, a la una)։",
    preposition: "a"
  },
  {
    id: "q12",
    sentence: "Yo camino _____ mi casa hasta el parque municipal todos los días.",
    correctAnswer: "desde",
    options: ["de", "desde", "en", "por"],
    translationHy: "Ես ամեն օր քայլում եմ իմ տնից սկսած մինչև մունիցիպալ այգի։",
    explanation: "Գործողության կոնկրետ սկզբնակետը նշվում է 'desde' (սկսած...-ից) նախդիրով, որը հաճախ լրացվում է 'hasta'-ով։",
    preposition: "desde"
  },
  {
    id: "q13",
    sentence: "_____ la lluvia, decidí llevar un paraguas.",
    correctAnswer: "por",
    options: ["por", "para", "con", "sin"],
    translationHy: "Անձրևի պատճառով ես որոշեցի անձրևանոց վերցնել։",
    explanation: "Պատճառահետևանքային կապ արտահայտելու համար նախապատվությունը տրվում է 'por' նախդիրին։",
    preposition: "por"
  },
  {
    id: "q14",
    sentence: "Me gusta tomar el café _____ leche fría.",
    correctAnswer: "con",
    options: ["con", "sin", "de", "en"],
    translationHy: "Ինձ դուր է գալիս սուրճը խմել սառը կաթով։",
    explanation: "Բաղադրիչների միացությունն արտահայտվում է 'con' (հետ/ինչ-որ բանով) նախդիրով։",
    preposition: "con"
  },
  {
    id: "q15",
    sentence: "Esta carta de recomendación profesional es _____ ti.",
    correctAnswer: "para",
    options: ["por", "para", "de", "a"],
    translationHy: "Այս մասնագիտական երաշխավորագիրը քեզ համար է։",
    explanation: "Հասցեատիրոջը / ստացողին նշելու համար օգտագործվում է 'para' (համար):",
    preposition: "para"
  },
  {
    id: "q16",
    sentence: "Siempre pienso _____ mis próximas vacaciones en la playa.",
    correctAnswer: "en",
    options: ["de", "sobre", "en", "con"],
    translationHy: "Ես միշտ մտածում եմ լողափնյա իմ հաջորդ արձակուրդի մասին։",
    explanation: "'Pensar en' նշանակում է մտածել ինչ-որ բանի / մեկի մասին: Իսպաներենում օգտագործվում է 'en' նախդիրը։",
    preposition: "en"
  },
  {
    id: "q17",
    sentence: "El perro se esconde _____ de la cama cuando hay tormenta.",
    correctAnswer: "debajo",
    options: ["debajo", "encima", "detrás", "frente"],
    translationHy: "Շունը թաքնվում է մահճակալի տակ, երբ փոթորիկ է լինում։",
    explanation: "Ֆիզիկապես ինչ-որ բանի տակ գտնվելը արտահայտվում է 'debajo de' կապակցությամբ։",
    preposition: "debajo_de"
  },
  {
    id: "q18",
    sentence: "Estábamos dando un tranquilo paseo _____ el parque público.",
    correctAnswer: "por",
    options: ["a", "en", "para", "por"],
    translationHy: "Մենք հանգիստ զբոսնում էինք հանրային այգու տարածքով։",
    explanation: "'Pasear por' նշանակում է զբոսնել ինչ-որ տարածքով կամ տարածքի շուրջը (շարժման անորոշ ուղի)։",
    preposition: "por"
  },
  {
    id: "q19",
    sentence: "Mi madre se enamoró _____ mi padre en la universidad.",
    correctAnswer: "de",
    options: ["de", "con", "a", "en"],
    translationHy: "Մայրս հայրիկիս սիրահարվել է համալսարանում։",
    explanation: "'Enamorarse de alguien' կառույցն օգտագործում է 'de' նախդիրը (սիրահարվել մեկին)։",
    preposition: "de"
  },
  {
    id: "q20",
    sentence: "Tengo que entregar el proyecto escrito _____ el lunes sin falta.",
    correctAnswer: "para",
    options: ["por", "para", "hasta", "desde"],
    translationHy: "Ես անպատճառ պետք է հանձնեմ գրավոր նախագիծը մինչև երկուշաբթի ժամկետում։",
    explanation: "Ժամանակային վերջնաժամկետ (deadline) նշելու համար օգտագործվում է 'para' նախդիրը։",
    preposition: "para"
  }
];
