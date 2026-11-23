

	var proyectos = new Array();
	var cadenaProyectos = "";
	var opcionesProyectos = new Array();
	var proyectosPorAno = new Array();
	var cadenaAnos= "";
	
	function Proyecto(nombre,titulo,ano,descripcion,imgs,vids) {
		this.nombre = nombre;
		this.titulo = titulo;
		this.ano = ano;
		this.descripcion = descripcion;
        this.imgs = imgs;
		this.cadenaImgs = "";	
		this.vids = vids;
		
		this.cadenaVideos = "";	
				
		
		if (this.vids.length > 0){
			this.cadenaImgs += "<span class='infoImgsVid'>imgs</span>";
		}
		this.cadenaImgs += "<span class='anterior'>&#9668;</span>";
		var posImg = 1;		
		imgs.forEach(function(imagen) {
			var vinculoImg = "<span class='imagen' imgMostrada='false' enlace='" + imagen + "'>" + posImg + "</span>";
			this.cadenaImgs += vinculoImg;
			posImg++;
		}, this);
		this.cadenaImgs += "<span class='posterior seleccionado'>&#9658;</span>";
		
		if (this.vids.length > 0){
			this.cadenaVideos += "<span class='infoImgsVid'>vids</span>";
			if (this.vids.length > 1){
				this.cadenaVideos += "<span class='vidAnterior'>&#9668;</span>";
			}
			var posVid = 1;		
			vids.forEach(function(video) {
				var vinculoImg = "<span class='video' vidMostrado='false' enlace='" + video + "'>" + posVid + "</span>";
				this.cadenaVideos += vinculoImg;
				posVid++;
			}, this);
			if (this.vids.length > 1){
				this.cadenaVideos += "<span class='vidPosterior'>&#9658;</span>";
			}			
		}
		
		(function anadirAProyectos(){
			var vinculo = "<span class='proyecto' enlace='" + nombre + "'>" + titulo + "</span>";
			cadenaProyectos = cadenaProyectos + vinculo;
			opcionesProyectos.push(nombre);
			
			if (proyectosPorAno[ano] == undefined) {
				proyectosPorAno[ano] = vinculo;
			} else {			
				proyectosPorAno[ano] = proyectosPorAno[ano] + vinculo;
			}
		})();	
	};
	
	/*proyectos['Escala'] = new Proyecto('Escala',
								'Escala',
								'2014',
								"",
								[],
								 []);*/
	proyectos['CARNE'] = new Proyecto('CARNE',
								'CARNE',
								'2014',
								'<p style="text-align: right;">El camino del cielo está empedrado de carne.<br> La carne de Rene. Virgilio Piñera</p><br> En esta época eminentemente carnal, nos guste o no, la carne mueve el mundo: Nuestro cuerpo, carne. La belleza, carne. El deseo, carne. El hombre, pedazo de carne. Carne y solamente carne, tierna, ardiente y jugosa. ¡Ay! de aquel que reniegue de ella, pues no será más que un solitario, un místico, un anacoreta…<br>Por más que escrutemos no encontraremos otra cosa que no sea carne, neta y pesada carne, y salirse de sus límites significa caer al vacío. ¿Qué es eso del espíritu? ¿Lo sabe alguien? ¿Quién lo ha tocado?. El cuerpo es lo único y nada más que el cuerpo. Cuerpo preciado y milagroso que estamos obligados a cuidar, a preservar bello, en todo momento, sometidos a las exigencias de su carne, esa carne caprichosa.<br> Carne, motor de vida y sin la que no hay vida posible. Pero al fin: Carne finita, carne perecedera, tras la que no quedará nada cuando marchite, se agote y detenga su admirable maquinaria.',
								['imgs/carne/david_ortega_carne_01.jpg',
								'imgs/carne/david_ortega_carne_02.jpg',
								'imgs/carne/david_ortega_carne_03.jpg',
								'imgs/carne/david_ortega_carne_04.jpg',
								'imgs/carne/david_ortega_carne_05.jpg',
								'imgs/carne/david_ortega_carne_06.jpg',
								'imgs/carne/david_ortega_carne_07.jpg',
								'imgs/carne/david_ortega_carne_08.jpg'],
								['videos/usado-carne-trabajando.mp4',
								'videos/usado-carne.mp4',
								'videos/usado-carne-galeria-jose-rincon.mp4']);
	
	proyectos['Muybrigde'] = new Proyecto('Muybrigde',
								'Muybrigde',
								'2014',
								"Con las obras de esta serie trato de homenajear a Eadweard Muybridge, uno de los pioneros en la historia de la fotografía y cuyo trabajo me interesa especialmente, no solo por el hecho de que su trabajo se encuentre en esa frontera arte y ciencia en que yo mismo trato de desarrollarme, sino también por que la mayor parte de sus estudios atienden al motivo de esta exposición: El cuerpo. Rememorando a este artista-científico he realizado un conjunto de piezas basadas en una de sus series “The human locomotion photographs”, un completo estudio sobre la anatomía humana, su funcionamiento y su mecánica.<br> Si bien es cierto que desde un primer momento los trabajos de Muybridge han servido de fuente de inspiración a multitud de artistas como Picasso, Bacon o Duchamp y que se consideran fundamentales para el nacimiento de movimientos artísticos como el cubismo o el futurismo, no podemos olvidar que estas fotografías partieron de un interés científico o al menos pseudocientífico: la necesidad de constatar si los caballos, durante su galope, mantenían algún casco en el suelo, o si por el contrario había instantes en que las cuatro patas se encontraban en el aire. Es decir, constatar si los caballos saltaban o corrían durante las carreras. Esto es algo del todo carente de interés para alguien ajeno a deportes hípicos y hoy en día trivial, con las tecnologías de que disponemos. Por eso, aunque el interés del trabajo de Muybridge hoy en día nos pueda parecer obsoleto, no debemos pasar por alto el espíritu que lo motivó, un espíritu analítico propio del método científico y que de forma consciente o inconsciente no solo proporcionó el esclarecimiento de una incertidumbre, sino que además dio lugar a una serie de trabajos que formalmente componen una obra de arte, ésta sí por demás contemporánea.<br>Aunque como hemos dicho, el trabajo de Muybridge ha sido superado técnicamente, no deja de sorprender el hecho de que la fría observación científica haya dado lugar a un conjunto tan bello de imágenes. Estéticamente interesantes si estudiamos cada una de ellas de forma aislada, e impresionantes si analizamos la intención del conjunto desde una perspectiva contemporánea, cuando la catalogación se ha convertido en un género artístico per se, que busca “la generación de modelos, cánones o tipologías que intenten organizar el mundo”, como defiende Álvaro de los Ángeles en su ensayo Tiempo y memoria. Registrar, enunciar, catalogar y releer.",
								['imgs/homenajemuy/davidortega_homenaje_muybrigde_01.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_02.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_03.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_04.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_05.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_06.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_07.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_08.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_09.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_10.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_11.jpg',
								'imgs/homenajemuy/davidortega_homenaje_muybrigde_12.jpg'],
								['videos/usado-muybridge-pequena-pirueta.mp4',
								'videos/usado-muybridge-anatomia-salto.mp4']);
	
	proyectos['Atrapados'] = new Proyecto('Atrapados',
								'Atrapados',
								'2013',
								"Video instalación consistente en tres desagües que bajan desde le techo por la pared. A simple vista, comunes tuberías de PVC, pero ciertos ruidos, indican que dentro podría haber algo. Al agacharse a mirar por el desagüe confirmamos que en el interior de cada canalón hay un personaje atrapado. Estos personajes están atorados, encajados, sin posibilidad de avanzar ni retroceder y en sus caras se hace patente ese sentimiento de angustia y claustrofobia por otra parte tan habitual en estos tiempos.",
								['imgs/atrapados/01.jpg',
								 'imgs/atrapados/02.jpg',
								 'imgs/atrapados/03.jpg'],
								 []);
	
	proyectos['Interruptus'] = new Proyecto('Interruptus',
								'Interruptus',
								'2013',
								"Ya no recuerdas ni como ni por que has empezado con esto. Ha sido para relajarte un poco, para desestresarte. Tal vez por ese periodo de abstinencia que llevas o quizás simplemente por aburrimiento. Da igual, que importa, ahora estas tú solo, tú en esa burbuja donde te aíslas y en la que tratas de liberar toda la excitación acumulada. Absorto en ti mismo vas haciendo recuento de imágenes estimulantes, balance de todas tus fantasías. Estas ensimismado en tu lujuria, en puro estado de concentración sexual. Y cuando ya sientes que te recorre el cuerpo ese leve escalofrío que nace en la base de la espalada y que precede al estallido... De repente un ruido, una puerta que se abre, unos pasos tras de ti, te sientes observado, se ha roto la burbuja y te han descubierto en pleno acto de intimidad, interrumpido en el momento más placentero...",
								['imgs/interruptus/david_ortega_interruptus_01.jpg',
								 'imgs/interruptus/david_ortega_interruptus_02.jpg',
								 'imgs/interruptus/david_ortega_interruptus_03.jpg',
								 'imgs/interruptus/david_ortega_interruptus_04.jpg',
								 'imgs/interruptus/david_ortega_interruptus_05.jpg'],
								 ['videos/usado-interruptus.mp4']);
								
	proyectos['Palabras'] = new Proyecto('Palabras',
								'Palabras',
								'2013',
								'<p style="text-align: right;">Cuando las palabras se aplican a las artes visuales. <br> Tanto unas como otras pierden precisión.<br> John Berger</p><br> El libro esta compuesto por una serie de páginas en las que todas las palabras en gofrado sobre papel negro, son prácticamente ilegibles y no dicen nada. Pero en las tapas una forma blanca y limpia rompe el discurso, abriéndose paso entre tanta palabra carente de significado.<br>Palabras trata de enfrentar la obra de arte y su manufactura plástica frente al discurso y alegato exclusivamente teórico. Poniendo de manifiesto como la degeneración del conceptualismo abrió la puerta al tiempo del discurso de palabras vacías, redundantes y sin sentido, que dejan de lado el corpus formal de la obra, e incluso la obra de arte en sí.',
								['imgs/palabras/david_ortega_palabras_01.jpg',
								 'imgs/palabras/david_ortega_palabras_02.jpg',
								 'imgs/palabras/david_ortega_palabras_03.jpg',
								 'imgs/palabras/david_ortega_palabras_04.jpg',
								 'imgs/palabras/david_ortega_palabras_05.jpg'],
								 []);								

	proyectos['ContraLaPared'] = new Proyecto('ContraLaPared',
								'Contra la pared',
								'2013',
								'',
								['imgs/contralapared/david_ortega_contralapared_01.jpg',
								 'imgs/contralapared/david_ortega_contralapared_02.jpg',
								 'imgs/contralapared/david_ortega_contralapared_03.jpg',
								 'imgs/contralapared/david_ortega_contralapared_04.jpg',
								 'imgs/contralapared/david_ortega_contralapared_05.jpg'],
								 ['videos/usado-contralapared.mp4']);																
								
	proyectos['PequenasBatallas'] = new Proyecto('PequenasBatallas',
								'Pequenas batallas',
								'2013',
								'Para elegir quien comienza un juego, para decidir quien paga prenda o quien debería realizar un atrevimiento... sólo son juegos de manos, inocentes, blancos, carentes de competitividad, pero aun así siempre usados para tomar decisiones sobre asuntos más trascendentales y profundos.<br>La trivialidad de estos juegos en contraste con las consecuencias que acarrean sus resultados, me sirve como pretexto para poner de manifiesto la repercusión que tienen los pequeños actos en los grandes acontecimientos.<br>Así como en la guerra las pequeñas batallas son las que deciden el resultado final de la contienda, en la vida, los pequeños gestos, las decisiones minias que nos parecen  insignificantes, son las que al final de una forma u otra condicionan nuestra vida y deciden el camino de nuestro destino.',
								
								['imgs/pequenasbatallas/david_ortega_pequenasbatallas_01.jpg',
								'imgs/pequenasbatallas/david_ortega_pequenasbatallas_02.jpg',
								'imgs/pequenasbatallas/david_ortega_pequenasbatallas_03.jpg'],
								 ['videos/usado-pequenas-batallas.mp4']);																								
	
	proyectos['InUtero'] = new Proyecto('InUtero',
								'InUtero',
								'2012',
								'A veces, de repente, me siento asfixiado, atorado como si estuviera en el interior de una pequeña burbuja que me oprime. Me retuerzo sobre mi mismo intentando escapar pero no hay manera. Busco una salida a esta pompa de carne que me tiene prisionero que me retiene y que me atrapa. Y yo me estiro, aprieto con fuerza, trato de expandirme pero este globo amniótico no cede. La fina cutícula de esta prisión que me envuelve se estira, parece ir a romperse y por fin liberarme. Vana ilusión, la celda se repliega, me retiene en sus entrañas. Horrible angustia que me tiene agotado. Quizás debería desistir, renunciar a la evasión. Absorto me detengo, me pregunto por qué escapar. No se está mal aislado, protegido del exterior, a salvo de todo mal. Pero no... no puedo rendirme, no he de caer en el engaño. Estoy atrapado y tengo que escapar... Nueva contracción... vuelta a empezar.',
								['imgs/InUtero/01.jpg',
								 'imgs/InUtero/02.jpg',
								 'imgs/InUtero/03.jpg',
								 'imgs/InUtero/04.jpg',
								 'imgs/InUtero/05.jpg',
								 'imgs/InUtero/06.jpg'],
								 []);
								 
	proyectos['Espejos'] = new Proyecto('Espejos',
								'Espejos',
								'2012',
								"Sería demasiado simple pensar que fue únicamente la hermosura de su rostro lo que sedujo tanto la vanidad de Narciso como para condenarse a perpetuidad a permanecer atado a su réplica. Algo de lo que encontró en su reflejo debió fascinar de tal modo al mitológico joven como para que renunciara a su vida y muriera absorto en la contemplación de su imagen duplicada.<br>¿Qué se esconde en los espejos?. No es posible que un simple fragmento de la realidad pueda subyugarnos de tal manera. ¿Qué encierran esas pulidas superficies?. ¿Acaso son algo más que un eco fiel de nuestra imagen repetida?.<br>Ante la soledad cómplice de un espejo desaparece la máscara, no hay cabida para el engaño. Desvelamos nuestros más profundos secretos y a cambio se nos descubre la verdad, tan amarga o tan dulce como ésta sea. Porque enfrentarse al espejo, es enfrentarse cara a cara a nuestro verdadero yo.<br>Información técnica: Las obras consisten en una serie de espejos circulares de un metro de diámetro, cada uno de los cuales, provisto con un sistema de sensores que permiten detectar al espectador. Cuando los sensores detectan su presencia, surge una imagen de luz sobre el espejo.",
								['imgs/espejos/01.jpg',
								 'imgs/espejos/02.jpg',
								 'imgs/espejos/03.jpg',
								 'imgs/espejos/04.jpg',
								 'imgs/espejos/05.jpg'],
								 ['videos/usado-espejos-test.mp4',
								 'videos/usado-espejos-muestra.mp4',
								 'videos/usado-espejos-david-ortega.mp4']);										 							 								

	/*proyectos['Ego'] = new Proyecto('Ego',
								'Ego',
								'2012',
								"",
								[],
								 []);									 */

	/*proyectos['Memoria'] = new Proyecto('Memoria',
								'Memoria',
								'2012',
								"",
								[],
								 []);*/									 								
								
	proyectos['Elasticos'] = new Proyecto('Elasticos',
								'Elasticos',
								'2011',
								"Con las obras de Elásticos David Ortega presenta una serie de fantasías circenses en posturas imposibles... Placeres flexibles de elásticos narcisos que desafían la física y las leyes naturales... Sorprendente onanismo de golosos contorsionistas en acrobáticas y lujuriosas posturas... Gimnastas del placer que disfrutan las deliciosas y envidiables maravillas que reservan la autofelatio y el amor propio.<br>De lo que a primera vista solo parecen marañas informes de líneas de colores, van surgiendo volumétricas anatomías de trazos delicados, que se retuercen sobre si mismas en busca del placer. Cada figura exhibe su frente y envés, permitiendo de esta forma poder apreciar en detalle la complejidad de su heroica proeza.<br>Elástico es también el soporte sobre el que está estampada cada una de las obras. Como los protagonistas, el látex es un material maleable y flexible, pero además, al natural, las laminas de goma semejan un tejido orgánico, una piel tatuada, una dermis sintética cuya textura incita a la caricia.",
								['imgs/elasticos/01.jpg',
								 'imgs/elasticos/02.jpg',
								 'imgs/elasticos/03.jpg',
								 'imgs/elasticos/04.jpg'],
								 []);								

	/*proyectos['Geometrias'] = new Proyecto('Geometrias',
								'Geometrias',
								'2011',
								"",
								[],
								[]);	*/		
								
	proyectos['Urbanitas'] = new Proyecto('Urbanitas',
								'Urbanitas',
								'2011',
								"Antes incluso de abandonar nuestra naturaleza nómada, los seres humanos ya nos caracterizábamos por una capacidad para alterar el entorno que nos rodeaba e ir adaptándolo a nuestras necesidades y gustos. Talar algunos árboles para la fabricación de herramientas y pintar cuevas para la celebración de rituales, no fueron más que pequeñas alteraciones, someros cambios que no hacían más que anticipar nuestra capacidad transformadora del entorno.<br>Cuando comenzamos a establecernos en lugares concretos, de alguna forma pasamos a considerar que el paisaje que nos rodeaba nos pertenecía y por lo tanto teníamos el derecho a modificarlo a nuestro antojo. El desarrollo de la agricultura hizo que nuestros cultivos exterminaran los paisajes autóctonos y donde crecían frondosos bosques y selvas, surgieron extensos campos con organizadas geometrías de surcos. Allí donde se extendían áridos páramos, comenzaron a fluir canales de regadío que permitían el crecimiento de enormes extensiones de huertos y pastos.<br>A la par que han ido avanzando nuestros conocimientos técnicos y mejorando nuestras herramientas, la osadía humana también ha crecido y de manera exponencial hemos ido modelando en mayor medida el mundo que nos rodea. Progresivamente, donde antes se extendían mares, construimos nuevas ciudades, anegamos desiertos, horadamos montañas y creamos islas en mitad del océano como por arte de magia.<br>Kilómetros y kilómetros de acero, asfalto y ladrillo van dando forma a un mundo a nuestra imagen y semejanza. Como si fuésemos dioses, creamos un espacio a nuestra medida, con nuestra propia escala y que cubre nuestras cada vez más voraces necesidades.<br>Con esta capacidad constructora, podríamos pensar que corremos el riesgo de perder la heterogeneidad natural de nuestro entorno y destruir los matices particulares de cada localidad. Pero si bien es cierto que en algunos casos, las ciudades y los paisajes han llegado a estandarizarse de tal manera que resulta imposible distinguir entre unos y otros, por lo general, hay algo que ha hecho que nuestras ciudades mantengan un carácter personal y un espíritu propio.<br>Quizás la historia o el proceso de construcción de cada paisaje, sea lo que ha dotado a éstos de una personalidad caracterísitica que los convierte en el reflejo de los ciudadanos que lo habitan y los han creado.<br>Este factor diferenciador es el que nos lleva a preguntarnos qué alberga de París un parisino o qué peculiaridad hay en el carácter de los londinenses que hace distintas sus calles a las de otras ciudades como Berlin o Madrid.<br>",
								['imgs/urbanitas/01.jpg',
								 'imgs/urbanitas/06.jpg',
								 'imgs/urbanitas/02.jpg',
								 'imgs/urbanitas/03.jpg',
								 'imgs/urbanitas/04.jpg',
								 'imgs/urbanitas/05.jpg',
								 'imgs/urbanitas/07.jpg',
								 'imgs/urbanitas/david_ortega_grita.jpg'],
								 []);								
								 
	proyectos['CuartosOscuros'] = new Proyecto('CuartosOscuros',
								'CuartosOscuros',
								'2010',
								"Las obras de este proyecto nos presentan una serie de imágenes completamente negras..., pero solo a simple vista, porque de la oscuridad van surgiendo cuerpos desnudos que se acoplan en acrobáticas posturas sexuales, formando intricadas estructuras.<br>Se trata de presentar el mundo macho, el mundo de los cuartos oscuros; esos espacios en negro, sin referencias, donde el tacto y el deseo son los únicos guías posibles.<br>Los amantes huyen de las miradas ajenas a donde todo está permitido y se camuflan entre las sombras. Bajo el manto de la oscuridad se desatan los instintos y se liberan las pasiones de los que buscan el anonimato. Nada hay que esconder donde ya todo esta oculto, donde no hay tabúes y las convicciones morales se han diluido en el sudor de los cuerpos.<br>Con esta exposición, el artista, lejos de convertir al espectador en simple voyeur, le invita a adentrarse en este mundo de amor entre tinieblas.",
								['imgs/cuartososcuros/01.jpg',
								 'imgs/cuartososcuros/02.jpg',
								 'imgs/cuartososcuros/03.jpg',
								 'imgs/cuartososcuros/04.jpg',
								 'imgs/cuartososcuros/05.jpg',
								 'imgs/cuartososcuros/06.jpg',
								 'imgs/cuartososcuros/07.jpg',
								 'imgs/cuartososcuros/08.jpg',
								 'imgs/cuartososcuros/09.jpg',
								 'imgs/cuartososcuros/10.jpg',
								 'imgs/cuartososcuros/11.jpg'],
								 []);
								 
	proyectos['Habitables'] = new Proyecto('Habitables',
								'Habitables',
								'2010',
								"Mis padres, algunas fotos conmigo en brazos, amarilleando en la pared del estudio... Mi hermano Ricardo, la colección de discos que me regaló cuando se pasó al CD y que ahora quiere recuperar... Mi carrera, unos libros cogiendo polvo en la estantería y un diploma que enmarcó orgullosa mi madre... Mi amigo Chechu, la cachimba que nos compramos en Marruecos y el ajedrez con el que me enseñó a jugar para no aburrirnos en el viaje... Son tantos los objetos que inundan mi casa que a veces pienso que, en vez de vivir en un piso, vivo en una de esas tiendas, típicas de un zoco, llenas de fruslerías y cachivaches de dudosa utilidad.<br>Muchos de mis amigos, cuando vienen a cenar a casa, me comentan que les encanta la decoración, o más bien la falta de ella, y que les recuerda a un museo. Debe de ser por eso por lo que rápidamente todo el mundo empieza a curiosear por el salón, sin dejar de preguntarme: ¿Y esto tan chulo…? ¿Dónde has comprado eso...? ¿Y esta foto...? ¿Tú también has estado en Chile...? En cierta manera, la curiosidad de mis invitados hace que me sienta orgulloso, pero a la vez pienso que todos esos visitantes están invadiendo un poco mi intimidad, que están hurgando en mis recuerdos, y me siento como si realmente me estuviesen viendo desnudo.<br>Normalmente no me pregunto de dónde viene cada una de las cosas que andan esparcidas por casa cogiendo polvo. En el día a día, es como si todo hubiese estado ahí desde siempre, como si nunca hubiera podido estar en otro lugar. Pero a veces, cuando me siento tranquilo en el sillón, sin pensar realmente en nada, miro a mi alrededor y me percato de que, en realidad, todos los objetos que decoran mi casa esconden una historia, a veces un simple detalle que hace excepcional el modo en que han llegado allí, ensamblando un recuerdo arraigado que los rodea de encanto.<br>Si miro también la decoración de las casas de la gente que voy conociendo, descubro o imagino cómo son las personas que viven allí, cuáles son sus gustos y cómo han sido sus vidas. Me doy cuenta de que cada casa es un autorretrato hecho con pinceladas pacientes: un libro aquí, una foto allí, ese jarrón…, pinceladas que nos muestran, tras el aspecto del retratado, su carácter, sus gustos y sus inquietudes.<br>Al nacer no somos mas que una casa nueva, deshabitada y sin amueblar. Un espacio diáfano. Con el tiempo las experiencias que nos ofrece la vida, nuestro entorno, nuestra educación, los que nos rodean... decoran poco a poco esos rincones vacíos y amueblan nuestra personalidad.<br>Cuando las circunstancias comienzan a habitarnos, van poniendo su impronta en nuestro carácter y en nuestra casa. Hasta que la vida adquiere ese calor de hogar.",
								['imgs/habitables/01.jpg',
								 'imgs/habitables/02.jpg',
								 'imgs/habitables/03.jpg',
								 'imgs/habitables/04.jpg'],
								 []);								 
								 
	proyectos['AMORdazados'] = new Proyecto('AMORdazados',
								'AMORdazados',
								'2009',
								"Estética sado, muecas, gritos ahogados... Los delicados trazos de la punta seca dan forma a rostros congelados en un espasmódico aullido de dolor. Los grabados de David Ortega son como puños que golpean al espectador buscando trasmitir la impotencia y el sufrimiento de aquellos que están amordazados.<br>Con el estilo sobrio y casi monocromo de las obras se realza la sensación de angustia de los retratados, generando un verismo crudo en el que la belleza es doblegada por la fuerza de correas y bozales.<br>Las mordazas físicas sirven al artista como metáfora de esas otras mordazas sociales, religiosas y políticas : que son la intolerancia y la incomprensión con la que se silencia un grito, el grito sordo del amor que, todavía hoy, 'no puede decir su nombre'.",
								['imgs/amordazados/01.jpg',
								 'imgs/amordazados/02.jpg',
								 'imgs/amordazados/03.jpg',
								 'imgs/amordazados/04.jpg',
								 'imgs/amordazados/05.jpg',
								 'imgs/amordazados/06.jpg',
								 'imgs/amordazados/07.jpg',
								 'imgs/amordazados/08.jpg',
								 'imgs/amordazados/09.jpg',
								 'imgs/amordazados/10.jpg',
								 'imgs/amordazados/11.jpg',
								 'imgs/amordazados/12.jpg',
								 'imgs/amordazados/13.jpg',
								 'imgs/amordazados/14.jpg'],
								 []);
																	

									 
	
	var opcionesPrincipales = new Array();
		opcionesPrincipales[0] = "news";
		opcionesPrincipales[1] = "proyectos";
		opcionesPrincipales[2] = "bio";
	
	var cadenaPrincipales = "";
	
	(function estableceAnos()
	{	
		Object.keys(proyectosPorAno).forEach(function(key) {			
			var vinculo = "<span class='ano' enlace='" + key + "'>" + key + "</span>";
			cadenaAnos = vinculo + cadenaAnos;
		});
	})();


	(function establecePrincipales()
	{	
		opcionesPrincipales.forEach(function(opcion) {
			var vinculo = "<span class='principal' enlace='" + opcion + "'>" + opcion + "</span>";
			cadenaPrincipales = cadenaPrincipales + vinculo;
		});
	})();

	function mostrarProyecto(idProyecto)
	{	
		$(".proyectos").show();
		$("span.proyecto[enlace="+idProyecto+"]").addClass("seleccionado");
		$(".presentacionProyecto").show();
		$(".nombreProyecto").text(idProyecto);	
		$(".contenidoProyecto").html(proyectos[idProyecto].descripcion);
		$(".avanzaImgProyecto").hide();
		
		if (proyectos[idProyecto].imgs.length > 0){
			$(".imagenes").show();
			$(".imagenes").html(proyectos[idProyecto].cadenaImgs);
		}
				
		$(".videos").hide();
		if (proyectos[idProyecto].vids.length > 0){
			$(".videos").show();
			$(".videos").html(proyectos[idProyecto].cadenaVideos);
		}
		$(".video").filter(":first").attr("vidMostrado","true");	
		detenerVideo();
		$(".vidPresentado").hide();

		var imgsProyectoSel = proyectos[idProyecto].imgs;
		if (imgsProyectoSel.length > 1){
			$(".avanzaImgProyecto").show();
		}
		$(".imagen").filter(":first").addClass("seleccionado");
		$(".imagen").filter(":first").attr("imgMostrada","true");		
		mostrarImagen($(".imagen").filter(":first").attr('enlace'));
		
		$(".imagen").hover( function() { 
						$(".imagen").removeClass("preseleccionado");
						$(this).addClass("preseleccionado");
						}, 
			   function() {
						$(this).removeClass("preseleccionado");
						}
		);
				
		$(".imagen").click(function seleccionImagen(){			
			$(".imagen").removeClass("seleccionado");
			$(".imagen").attr("imgMostrada","false");
			$(this).addClass("seleccionado");
			
			mostrarImagen($(this).attr("enlace"));
			
			$(this).attr("imgMostrada","true");
			
			activaDesactivaAntPos();
			desactivaVideos();
		});	
		
		$(".anterior").click(function seleccionImagenAnterior(){				
			antImagen = $("[imgMostrada=true]").prev();
			if (!antImagen.hasClass("anterior")){
				$(".imagen").removeClass("seleccionado");
				antImagen.addClass("seleccionado");	
				
				mostrarImagen(antImagen.attr("enlace"));
				
				$(".imagen").attr("imgMostrada","false");
				antImagen.attr("imgMostrada","true");					
			}
			
			activaDesactivaAntPos();
			desactivaVideos();	
		});	
		
		$(".posterior").click(function seleccionImagenPosterior(){
			sigImagen = $("[imgMostrada=true]").next();
			if (!sigImagen.hasClass("posterior")){
				$(".imagen").removeClass("seleccionado");	
				sigImagen.addClass("seleccionado");				
				
				mostrarImagen(sigImagen.attr("enlace"));
				
				$(".imagen").attr("imgMostrada","false");				
				sigImagen.attr("imgMostrada","true");					
			}		
			activaDesactivaAntPos();
			desactivaVideos();
		});	
		
		$(".video").hover( function() { 
						$(".video").removeClass("preseleccionado");
						$(this).addClass("preseleccionado");
						}, 
			   function() {
						$(this).removeClass("preseleccionado");
						}
		);
		
		$(".video").click(function seleccionVideo(){			
			$(".video").removeClass("seleccionado");
			$(".video").attr("vidMostrado","false");
			$(this).addClass("seleccionado");
			
			mostrarVideo($(this).attr("enlace"));
	
			$(this).attr("vidMostrado","true");
			
			activaDesactivaAntPos();
			desactivaImagenes();
		});	
		
		$(".vidAnterior").click(function seleccionVideoAnterior(){				
			antImagen = $("[vidMostrado=true]").prev();
			if (!antImagen.hasClass("vidAnterior")){
				$(".video").removeClass("seleccionado");
				antImagen.addClass("seleccionado");	
				
				mostrarVideo(antImagen.attr("enlace"));
				
				$(".video").attr("vidMostrado","false");
				antImagen.attr("vidMostrado","true");					
			}
			
			activaDesactivaAntPos();
			desactivaImagenes();	
		});	
		
		$(".vidPosterior").click(function seleccionVideoPosterior(){
			sigImagen = $("[vidMostrado=true]").next();
			if (!sigImagen.hasClass("vidPosterior")){
				$(".video").removeClass("seleccionado");	
				sigImagen.addClass("seleccionado");				
				
				mostrarVideo(sigImagen.attr("enlace"));
				
				$(".video").attr("vidMostrado","false");				
				sigImagen.attr("vidMostrado","true");					
			}		
			activaDesactivaAntPos();
			desactivaImagenes();
		});	
	};
	
	function mostrarVideo(video){
		$(".imgPresentada").hide();
		var reproductor = $(".vidPresentado")[0];
		reproductor.pause();
		reproductor.src = video;
		reproductor.load();
		$(".vidPresentado").show();		
	}
	
	function mostrarImagen(imagen){
		detenerVideo();
		$(".vidPresentado").hide();
		$(".imgPresentada").attr("src",imagen).attr("alt",$(".nombreProyecto").text());
		$(".imgPresentada").show();		
	}

	function detenerVideo(){
		var reproductor = $(".vidPresentado")[0];
		reproductor.pause();
		reproductor.removeAttribute("src");
		reproductor.load();
	}
	
	function desactivaVideos(){
		$(".video").removeClass("seleccionado");
		$(".vidPosterior").removeClass("seleccionado");
		$(".vidAnterior").removeClass("seleccionado");	
	}
	
	function desactivaImagenes(){
		$(".imagen").removeClass("seleccionado");
		$(".posterior").removeClass("seleccionado");
		$(".anterior").removeClass("seleccionado");	
	}
	
	function activaDesactivaAntPos(){
		selImagen = $("[imgMostrada=true]");
		if (!selImagen.next().hasClass("posterior")){
			$(".posterior").addClass("seleccionado");			
		} else {
			$(".posterior").removeClass("seleccionado");			
		}
		
		if (!selImagen.prev().hasClass("anterior")){
			$(".anterior").addClass("seleccionado");			
		} else {
			$(".anterior").removeClass("seleccionado");
		}		

		selVideo = $("[vidMostrado=true]");
		if (!selVideo.next().hasClass("vidPosterior")){
			$(".vidPosterior").addClass("seleccionado");			
		} else {
			$(".vidPosterior").removeClass("seleccionado");			
		}
		
		if (!selVideo.prev().hasClass("vidAnterior")){
			$(".vidAnterior").addClass("seleccionado");			
		} else {
			$(".vidAnterior").removeClass("seleccionado");
		}				
	};
	
	

	function ocultarProyectos()
	{
		$(".proyectos").hide();		
		$(".imagenes").hide();	
		$(".videos").hide();
		$(".presentacionProyecto").hide();	
	};