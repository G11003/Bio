// --- 1. Base de Datos Académica (Nivel Medio Superior) ---
const infoData = {
    percepcion: {
        title: "Percepción del Entorno",
        tabs: [
            {
                label: "Piel y sus funciones",
                content: `
                    <h3>Sistema Tegumentario: La Frontera Biológica</h3>
                    <p>La piel no es solo una envoltura pasiva; es el órgano más extenso del cuerpo humano (aproximadamente 2 m²) y actúa como una barrera dinámica esencial para la homeostasis, la inmunidad y el intercambio sensorial.</p>
                    <img src="https://i.ytimg.com/vi/GXGo63GDG98/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBRRPNz5V4UzgHd4VYZFE9IuGo7RA" alt="Anatomía de la piel" class="content-img" style="width: 100%; border-radius: 8px; margin: 15px 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <details>
                        <summary>1. Estructura Tisular y Fisiología</summary>
                        <div style="padding-top: 10px;">
                            <p>La piel se organiza en tres estratos fisiológicos principales:</p>
                            <ul>
                                <li><strong>Epidermis:</strong> Epitelio avascular. En su estrato basal ocurre la mitosis continua celular. Contiene <em>Melanocitos</em> (sintetizan melanina para absorber radiación UV), <em>Células de Langerhans</em> (respuesta inmunitaria innata) y queratinocitos que, al morir, forman la capa córnea protectora externa.</li>
                                <li><strong>Dermis:</strong> Tejido conectivo vascularizado de soporte. Provee resistencia (colágeno) y elasticidad (elastina). Aquí residen los anexos cutáneos: glándulas sudoríparas, folículos pilosos y una vasta red de mecanorreceptores sensoriales.</li>
                                <li><strong>Hipodermis (Tejido subcutáneo):</strong> Red de tejido adiposo que sirve como aislante térmico, reservorio energético y amortiguador biomecánico ante traumatismos.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Termorregulación y Funciones Metabólicas</summary>
                        <div style="padding-top: 10px;">
                            <p><strong>Control Térmico:</strong> Ante el aumento de temperatura, el hipotálamo ordena la vasodilatación dérmica (liberando calor por radiación) y activa la sudoración (enfriamiento por evaporación). En el frío, ocurre vasoconstricción y contracción muscular (escalofríos) para retener energía calórica.</p>
                            <p><strong>Síntesis de Vitamina D:</strong> La radiación UVB convierte un precursor del colesterol en la epidermis en vitamina D3 (colecalciferol), la cual viaja al riñón y al hígado para volverse funcional, permitiendo la absorción de calcio en el intestino.</p>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Quemaduras y Melanoma</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Quemaduras Tisulares:</strong> Se clasifican por profundidad. 1er grado: afecta solo epidermis (eritema). 2do grado: alcanza la dermis (flictenas/ampollas). 3er grado: destruye el espesor total y terminales nerviosas, requiriendo injertos dado que se destruyen las células madre epiteliales.</p>
                            <p>🧠 <strong>Conclusión:</strong> El sistema tegumentario es un órgano adaptativo que modula nuestra interacción física con el ambiente, previniendo la desecación y bloqueando agentes patógenos.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Tegumentos internos",
                content: `
                    <h3>Mucosas y Serosas: Recubrimientos Viscerales</h3>
                    <p>Mientras la piel interactúa con el exterior, los tegumentos internos son epitelios especializados que forran las cavidades orgánicas, facilitando la absorción, secreción y la reducción de la fricción entre los órganos en movimiento.</p>
                    <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&w=1000&q=80" alt="Tejidos epiteliales" class="content-img" style="width: 100%; border-radius: 8px; margin: 15px 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    
                    <details>
                        <summary>1. Membranas Mucosas (Interacción Externa)</summary>
                        <div style="padding-top: 10px;">
                            <p>Recubren sistemas que tienen aperturas hacia el exterior del cuerpo (Tracto respiratorio, digestivo, urinario y reproductivo).</p>
                            <ul>
                                <li><strong>Estructura:</strong> Epitelio húmedo sobre una capa de tejido conectivo laxo (lámina propia).</li>
                                <li><strong>Fisiología:</strong> Poseen células caliciformes que secretan moco, un fluido viscoso que lubrica el paso de sustancias y atrapa patógenos y partículas de polvo, funcionando como defensa primaria.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Membranas Serosas (Cavidades Cerradas)</summary>
                        <div style="padding-top: 10px;">
                            <p>Recubren cavidades que no tienen salida al exterior, como la cavidad torácica y abdominal.</p>
                            <ul>
                                <li><strong>Morfología de doble capa:</strong> Consisten en una <em>hoja parietal</em> (pegada a la pared de la cavidad) y una <em>hoja visceral</em> (pegada directamente al órgano).</li>
                                <li><strong>Fisiología:</strong> Entre ambas capas secretan un fluido seroso que actúa como lubricante anatómico. Ejemplos críticos: <em>Pleura</em> (permite a los pulmones expandirse sin rozar las costillas), <em>Pericardio</em> (protege el latido cardíaco) y <em>Peritoneo</em> (sostiene y lubrica los intestinos).</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Pleuritis</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Pleuritis (Pleuresía):</strong> Inflamación de las capas pleurales. Cuando la serosa se inflama, pierde su lubricación. La fricción resultante entre la pleura parietal y visceral causa un dolor torácico agudo al inhalar (dolor pleurítico), comprometiendo gravemente la ventilación mecánica.</p>
                            <p>🧠 <strong>Conclusión:</strong> Los tegumentos internos aíslan biológicamente los compartimentos corporales, garantizando la biomecánica de órganos vitales sin daño por fricción.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Órganos de los sentidos",
                content: `
                    <h3>Transducción Neurosensorial: Interpretando el Mundo</h3>
                    <p>Los sentidos no "sienten"; son instrumentos biológicos especializados en la <em>transducción</em>: la conversión de diferentes tipos de energía del entorno (electromagnética, mecánica o química) en potenciales de acción (electricidad) comprensibles para el cerebro.</p>
                    <div class="    -container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=Gf9TKi8gxvE" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <details>
                        <summary>1. Vista (Fotorrecepción electromagnética)</summary>
                        <div style="padding-top: 10px;">
                            <p>El globo ocular opera bajo principios de óptica física. La córnea y el cristalino refractan y enfocan la luz hacia la retina (tejido neural en la parte posterior).</p>
                            <ul>
                                <li><strong>Bastones:</strong> Altamente sensibles a la luz tenue. Permiten la visión nocturna (escotópica) en escala de grises.</li>
                                <li><strong>Conos:</strong> Concentrados en la fóvea central. Requieren alta intensidad de luz y poseen fotopigmentos específicos que otorgan la visión cromática (fotópica) y la alta agudeza visual.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Audición y Equilibrio (Mecanorrecepción)</summary>
                        <div style="padding-top: 10px;">
                            <p>Ambos sistemas residen en el hueso temporal (oído interno).</p>
                            <ul>
                                <li><strong>Audición:</strong> Las ondas sonoras vibran la membrana timpánica, que mueve los huesecillos (martillo, yunque, estribo). Este movimiento deforma la <em>cóclea</em> llena de líquido. Allí, las células ciliadas del Órgano de Corti se doblan, abriendo canales iónicos que generan el impulso nervioso sonoro.</li>
                                <li><strong>Equilibrio:</strong> El aparato vestibular (conductos semicirculares) detecta la rotación y aceleración espacial mediante el movimiento de la endolinfa, coordinando el balance muscular reflejo.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Gusto y Olfato (Quimiorrecepción)</summary>
                        <div style="padding-top: 10px;">
                            <p>Detectan la conformación molecular de las sustancias químicas.</p>
                            <ul>
                                <li><strong>Gusto:</strong> Las papilas de la lengua detectan moléculas disueltas en saliva, codificando cinco sabores primarios: dulce, salado, ácido, amargo y umami.</li>
                                <li><strong>Olfato:</strong> El epitelio olfatorio detecta compuestos volátiles. Es el único sentido que proyecta directamente al sistema límbico (amígdala e hipocampo) antes de llegar a la corteza, lo que explica la intensa respuesta emocional y de memoria evocada por los aromas.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>4. Correlación Clínica: Glaucoma</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Glaucoma:</strong> Patología caracterizada por la acumulación de humor acuoso (líquido intraocular) por un drenaje defectuoso. El aumento patológico de la presión intraocular aplasta isquémicamente el nervio óptico, causando pérdida irreversible de la visión periférica y, eventualmente, ceguera.</p>
                        </div>
                    </details>
                `
            }
        ]
    },
    locomocion: {
        title: "Locomoción Biomecánica",
        tabs: [
            {
                label: "Sistema óseo y articular",
                content: `
                    <h3>Osteología y Artrología: El Chasis Dinámico</h3>
                    <p>Erróneamente considerado un tejido inerte, el esqueleto humano (206 huesos) es un órgano vivo en constante metabolismo que rige la palanca biomecánica, la protección visceral y la homeostasis mineral del organismo.</p>
                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=lg8JdHrlwXw" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <details>
                        <summary>1. Histología y Remodelación Ósea</summary>
                        <div style="padding-top: 10px;">
                            <p>La matriz extracelular está conformada en un 25% por colágeno (que otorga flexibilidad y resistencia a la tensión) y un 50% por hidroxiapatita cálcica (que aporta dureza).</p>
                            <ul>
                                <li><strong>Osteoblastos:</strong> Células formadoras de hueso; secretan matriz y facilitan la calcificación.</li>
                                <li><strong>Osteoclastos:</strong> Células multinucleadas destructoras de hueso; secretan ácidos y enzimas lisosómicas para reabsorber el tejido viejo y liberar calcio a la sangre.</li>
                                <li><strong>Hematopoyesis:</strong> Ocurre en la médula ósea roja (en los extremos de huesos largos), donde nacen todas las células sanguíneas (eritrocitos, leucocitos).</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Clasificación Articular Biomecánica</summary>
                        <div style="padding-top: 10px;">
                            <p>Las articulaciones, o uniones interóseas, se clasifican según su rango de movilidad y el tejido que las conecta:</p>
                            <ul>
                                <li><strong>Sinartrosis (Fibrosas):</strong> Carentes de movimiento. Proveen protección estructural absoluta, como las suturas del cráneo.</li>
                                <li><strong>Anfiartrosis (Cartilaginosas):</strong> Movimiento muy limitado. Proveen soporte de peso con ligera flexibilidad, como los discos intervertebrales y la sínfisis púbica.</li>
                                <li><strong>Diartrosis (Sinoviales):</strong> Amplio rango de movimiento (rodilla, hombro). Cuentan con cartílago hialino para reducir la fricción ósea, y una cápsula articular que secreta líquido sinovial como lubricante biológico de alta viscosidad.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Osteoporosis</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Osteoporosis:</strong> Enfermedad metabólica donde el índice de resorción ósea (actividad de los osteoclastos) supera sistemáticamente a la deposición ósea (osteoblastos). Esto vuelve a la estructura del hueso esponjoso porosa, frágil e incapaz de soportar estrés mecánico normal, elevando drásticamente el riesgo de fracturas espontáneas.</p>
                            <p>🧠 <strong>Conclusión:</strong> El sistema óseo es un banco de minerales bajo estricta regulación hormonal que, junto a las articulaciones, forma las palancas necesarias para la traslación física.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Sistema muscular",
                content: `
                    <h3>Miología: La Teoría del Filamento Deslizante</h3>
                    <p>Constituyendo hasta el 50% de la masa corporal, el tejido muscular es el transductor anatómico universal: convierte la energía química intracelular (ATP) directamente en trabajo mecánico y tensión térmica.</p>

                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=Vglv3cGHn0o" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>

                    <details>
                        <summary>1. Clasificación del Tejido Muscular</summary>
                        <div style="padding-top: 10px;">
                            <table style="width: 100%; border-collapse: collapse; font-size: 0.95rem;">
                                <tr style="background: rgba(0,0,0,0.05);"><th style="padding: 8px;">Tejido</th><th style="padding: 8px;">Morfología</th><th style="padding: 8px;">Fisiología y Control</th></tr>
                                <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Esquelético</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">Cilindros largos multinucleados, estriados.</td><td style="padding: 8px; border-bottom: 1px solid #ddd;">Control somático voluntario. Alta potencia, se fatiga rápidamente. Conecta a huesos.</td></tr>
                                <tr><td style="padding: 8px; border-bottom: 1px solid #ddd;"><strong>Liso</strong></td><td style="padding: 8px; border-bottom: 1px solid #ddd;">Fusiforme, un solo núcleo, no estriado.</td><td style="padding: 8px; border-bottom: 1px solid #ddd;">Control autónomo involuntario. Contracción lenta y sostenida (peristalsis de vasos y vísceras).</td></tr>
                                <tr><td style="padding: 8px;"><strong>Cardíaco</strong></td><td style="padding: 8px;">Estriado, ramificado, con discos intercalares.</td><td style="padding: 8px;">Control autónomo e intrínseco. No sufre fatiga tetánica. Conforman el miocardio.</td></tr>
                            </table>
                        </div>
                    </details>
                    <details>
                        <summary>2. El Sarcómero y la Contracción Muscular</summary>
                        <div style="padding-top: 10px;">
                            <p>La contracción muscular esquelética se rige por interacciones proteicas microscópicas en la unidad funcional llamada <strong>sarcómero</strong>:</p>
                            <ol>
                                <li>Un impulso eléctrico libera el neurotransmisor Acetilcolina, despolarizando la fibra muscular.</li>
                                <li>El retículo sarcoplásmico libera masivamente iones de <strong>Calcio</strong>.</li>
                                <li>El calcio se une a la proteína troponina, desplazando a la tropomiosina y exponiendo los sitios de unión en el filamento delgado (<strong>Actina</strong>).</li>
                                <li>Las cabezas del filamento grueso (<strong>Miosina</strong>), energizadas por la hidrólisis de ATP, se enganchan a la actina y ejecutan un movimiento de "golpe de fuerza", deslizando los filamentos hacia el centro del sarcómero y acortando el músculo macroscópico.</li>
                            </ol>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Distrofia de Duchenne</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Distrofia Muscular:</strong> Trastorno genético hereditario (ligado al cromosoma X) que impide la síntesis de la proteína estructural <em>distrofina</em>. Sin ella, el sarcolema (membrana celular) se desgarra con cada contracción rutinaria, provocando necrosis celular, debilidad progresiva e incapacidad respiratoria.</p>
                            <p>🧠 <strong>Conclusión:</strong> El movimiento animal depende integralmente de la interacción microscópica entre proteínas contráctiles, regulada por señales de calcio y dependencia absoluta de energía ATP.</p>
                        </div>
                    </details>
                `
            }
        ]
    },
    autorregulacion: {
        title: "Autorregulación Homeostática",
        tabs: [
            {
                label: "Sistema nervioso",
                content: `
                    <h3>Neurofisiología: El Comando Eléctrico Primario</h3>
                    <p>La red maestra de control orgánico. Emplea señales electroquímicas instantáneas para integrar información sensorial entrante, procesarla en memorias/respuestas, y generar órdenes motoras centrífugas para preservar la estabilidad interna.</p>
                    <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?auto=format&fit=crop&w=1000&q=80" alt="Red neuronal abstracta" class="content-img" style="width: 100%; border-radius: 8px; margin: 15px 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                    <details>
                        <summary>1. Fisiología de la Neurona y Sinapsis</summary>
                        <div style="padding-top: 10px;">
                            <p>La unidad elemental es la neurona. La transmisión de información consta de dos fases biológicas:</p>
                            <ul>
                                <li><strong>Potencial de Acción (Fase Eléctrica):</strong> La neurona invierte temporalmente su carga eléctrica interna abriendo canales de sodio de forma explosiva. Esta onda eléctrica viaja rápidamente por el axón, aislada y acelerada por la Vaina de Mielina.</li>
                                <li><strong>Sinapsis Química:</strong> Al llegar al final del axón, la señal eléctrica no puede saltar físicamente a la siguiente neurona. Provoca la liberación de moléculas mensajeras (<em>neurotransmisores</em> como dopamina o serotonina) que cruzan la hendidura sináptica para unirse a receptores y excitar o inhibir la siguiente célula.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Estructura Anatómica: SNC y SNP</summary>
                        <div style="padding-top: 10px;">
                            <ul>
                                <li><strong>Sistema Nervioso Central (SNC):</strong> El Encéfalo (cerebro, cerebelo y tronco encefálico) aloja los centros de cognición superior, emociones y control vital inconsciente. La Médula Espinal es la autopista principal y el centro de integración de reflejos rápidos de supervivencia.</li>
                                <li><strong>Sistema Nervioso Periférico (SNP):</strong> Subdividido en <em>Somático</em> (control voluntario muscular) y <em>Autónomo</em>. El Autónomo, crucial para la homeostasis, tiene dos ramas antagónicas: la <strong>Simpática</strong> (prepara al cuerpo para estrés/lucha con adrenalina) y la <strong>Parasimpática</strong> (devuelve al cuerpo al estado basal y de digestión).</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Esclerosis Múltiple</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Enfermedades Desmielinizantes:</strong> En patologías como la Esclerosis Múltiple, el propio sistema inmunitario del paciente destruye la vaina de mielina del SNC. Esto genera cortocircuitos eléctricos y lentifica drásticamente el potencial de acción, causando pérdida de coordinación motriz, fatiga y alteraciones visuales severas.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Sistema endócrino",
                content: `
                    <h3>Endocrinología: Comunicación Química a Largo Plazo</h3>
                    <p>Mientras el sistema nervioso actúa en milisegundos sobre músculos específicos, el sistema endócrino regula procesos metabólicos generalizados (crecimiento, maduración sexual y uso de energía) a lo largo de horas, días o años mediante <em>hormonas</em> disueltas en sangre.</p>
                    <img src="https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1000&q=80" alt="Investigación endocrina" class="content-img" style="width: 100%; border-radius: 8px; margin: 15px 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">

                    <details>
                        <summary>1. Mecanismo de Acción Hormonal</summary>
                        <div style="padding-top: 10px;">
                            <p>Las hormonas circulan por todo el cuerpo, pero operan como una llave química: solo afectan a células diana que poseen el receptor estructuralmente exacto para esa hormona.</p>
                            <ul>
                                <li><strong>Hormonas Esteroideas (Liposolubles):</strong> Derivadas del colesterol (ej. testosterona, cortisol). Pueden atravesar fácilmente la pared celular de grasa y unirse al ADN directamente en el núcleo para alterar la síntesis de proteínas.</li>
                                <li><strong>Hormonas Peptídicas (Hidrosolubles):</strong> Proteínas (ej. insulina, hormona de crecimiento). No pueden cruzar la célula; se unen a un receptor externo en la membrana, el cual activa reacciones en cadena internas (segundos mensajeros) para lograr el cambio celular deseado.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. El Eje Hipotálamo-Hipofisario</summary>
                        <div style="padding-top: 10px;">
                            <p>Es el puente maestro entre el cerebro y el metabolismo. El <strong>Hipotálamo</strong> detecta desbalances y secreta neurohormonas. Estas viajan milímetros hacia la <strong>Hipófisis</strong> (glándula pituitaria), que actúa como el "comandante en jefe" endócrino. La hipófisis libera hormonas tróficas al cuerpo, ordenando a las demás glándulas (tiroides, gónadas, suprarrenales) que empiecen a secretar sus productos específicos.</p>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Diabetes Mellitus</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Diabetes Tipo 1 vs Tipo 2:</strong> En la Tipo 1, una falla autoinmune destruye las células beta del páncreas; hay ausencia total de insulina. En la Tipo 2 (asociada a dieta y obesidad), el páncreas produce insulina, pero las células diana desarrollan "resistencia" y sus receptores dejan de abrir las compuertas, dejando niveles tóxicos de glucosa circulando en la sangre.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Sistema inmunológico",
                content: `
                    <h3>Inmunología: Discriminación Molecular Biológica</h3>
                    <p>Una maquinaria defensiva celular y molecular encargada de escanear constantemente el interior orgánico para reconocer y destruir agentes patógenos invasores (bacterias, virus) y células endógenas mutadas (cáncer).</p>

                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=Ir_2MYRb8MM" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>

                    <details>
                        <summary>1. Inmunidad Innata (Inespecífica)</summary>
                        <div style="padding-top: 10px;">
                            <p>Línea de respuesta rápida y hereditaria. Responde siempre de la misma forma sin generar memoria.</p>
                            <ul>
                                <li><strong>Barreras Anatómicas:</strong> Piel intacta, mucosa, ácido estomacal.</li>
                                <li><strong>Defensa Celular:</strong> Células fagocíticas (Macrófagos y Neutrófilos) que engullen bacterias inespecíficamente mediante enzimas líticas. Las células <em>Natural Killer (NK)</em> inducen la apoptosis (suicidio celular programado) en células infectadas por virus.</li>
                                <li><strong>Inflamación:</strong> Vasodilatación mediada por histamina para permitir la llegada masiva de leucocitos al tejido lesionado (genera calor, rubor, tumor y dolor).</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Inmunidad Adaptativa (Específica y Memoria)</summary>
                        <div style="padding-top: 10px;">
                            <p>Respuesta lenta (días) pero quirúrgicamente precisa contra un antígeno determinado. Su pilar es la creación de memoria inmunológica.</p>
                            <ul>
                                <li><strong>Inmunidad Humoral (Linfocitos B):</strong> Maduran en la médula ósea. Al activarse, se transforman en "fábricas" que disparan millones de <strong>Anticuerpos (Inmunoglobulinas)</strong> al plasma. Los anticuerpos marcan y neutralizan físicamente a los patógenos antes de que entren a la célula.</li>
                                <li><strong>Inmunidad Celular (Linfocitos T):</strong> Maduran en el Timo. Los <em>T-Citotóxicos</em> destruyen de forma directa células corporales ya infectadas. Los <em>T-Cooperadores (Helper)</em> son los verdaderos orquestadores: secretan citocinas para activar tanto a los macrófagos como a los Linfocitos B.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Inmunodeficiencia (VIH)</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Mecanismo del VIH:</strong> El Virus de Inmunodeficiencia Humana es letal porque ataca y parasita específicamente al comandante del sistema: el Linfocito T Cooperador (CD4+). Al destruirlos, el paciente pierde la capacidad de coordinar tanto la inmunidad celular como la humoral, dejándolo a merced del Síndrome de Inmunodeficiencia Adquirida (SIDA).</p>
                        </div>
                    </details>
                `
            }
        ]
    },
    transporte: {
        title: "Intercambio y Transporte",
        tabs: [
            {
                label: "Aparato cardiovascular",
                content: `
                    <h3>Hemodinámica: La Logística Tisular</h3>
                    <p>Sistema circulatorio cerrado que opera bajo presiones hidrostáticas exactas para asegurar la perfusión celular universal: entrega de O2 y nutrientes, y extracción de toxicidad carbónica.</p>

                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=c-sRRoezENA" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>

                    <details>
                        <summary>1. El Ciclo Cardíaco y Anatomía Valvular</summary>
                        <div style="padding-top: 10px;">
                            <p>El corazón actúa como una doble bomba. La <strong>Sístole</strong> (fase de contracción muscular) genera presión para abrir las válvulas semilunares y expulsar la sangre. La <strong>Diástole</strong> (fase de relajación miocárdica) permite que las cavidades se llenen pasivamente provenientes de las aurículas.</p>
                            <p>Las cuatro válvulas cardíacas (Tricúspide, Mitral, Aórtica, Pulmonar) responden a presiones mecánicas puras para asegurar que la sangre fluya en un único sentido, previniendo reflujos fatales.</p>
                        </div>
                    </details>
                    <details>
                        <summary>2. Histología de los Vasos Sanguíneos</summary>
                        <div style="padding-top: 10px;">
                            <ul>
                                <li><strong>Arterias:</strong> Vías eferentes (sacan sangre). Poseen túnicas elásticas y musculares gruesas para absorber el impacto violento de la sístole cardiaca y mantener la presión arterial.</li>
                                <li><strong>Capilares:</strong> Red microscópica de una sola célula endotelial de espesor. Constituyen la verdadera razón de ser del sistema: es el único sitio anatómico donde las paredes son suficientemente finas para permitir la difusión e intercambio gaseoso y nutritivo.</li>
                                <li><strong>Venas:</strong> Vías aferentes (regresan sangre). Paredes musculares delgadas. Trabajan a muy baja presión en contra de la gravedad, valiéndose de válvulas internas en forma de nido de golondrina para evitar el retroceso venoso.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Aterosclerosis</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Infarto Agudo:</strong> La aterosclerosis es la acumulación inflamatoria de lípidos y macrófagos (placas de ateroma) bajo el endotelio de las arterias. Si esta placa se rompe en una <em>arteria coronaria</em> (las pequeñas arterias que nutren al propio músculo cardíaco), un coágulo bloqueará el flujo sanguíneo de inmediato, causando hipoxia tisular y muerte por necrosis (infarto) del tejido cardíaco subyacente.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Aparato respiratorio",
                content: `
                    <h3>Ventilación Mecánica y Hematosis</h3>
                    <p>Su rol vital es proporcionar el oxígeno necesario como aceptor final de electrones en la respiración celular mitocondrial, y desechar el CO2 celular para evitar la acidificación sanguínea letal.</p>
                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=JaISgsXU_a4&t=65s" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <details>
                        <summary>1. Mecánica Ventilatoria (Ley de Boyle)</summary>
                        <div style="padding-top: 10px;">
                            <p>La Ley de Boyle dicta que la presión de un gas es inversamente proporcional a su volumen. La ventilación utiliza esto a su favor:</p>
                            <ul>
                                <li><strong>Inspiración (Activa):</strong> El diafragma se contrae y desciende. El volumen de la caja torácica aumenta, la presión intrapulmonar cae y el aire atmosférico (a mayor presión) entra empujado hacia los pulmones.</li>
                                <li><strong>Espiración (Pasiva):</strong> El diafragma se relaja. Las propiedades elásticas del tejido pulmonar reducen el volumen de la cavidad torácica, aumentando la presión interna y forzando la salida del aire.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. La Membrana Alveolocapilar y Hematosis</summary>
                        <div style="padding-top: 10px;">
                            <p>Al final de los bronquiolos se agrupan millones de sacos aéreos llamados <strong>Alvéolos</strong>, rodeados de lechos capilares masivos. La difusión molecular (<strong>Hematosis</strong>) ocurre aquí pasivamente:</p>
                            <p>El aire alveolar tiene alta Presión Parcial de O2 y baja de CO2. La sangre venosa tiene alta Presión de CO2 y baja de O2. Los gases siempre cruzan las membranas desde el área de alta presión hacia la baja, resultando en que la hemoglobina se oxigene al 100% y expulse el carbono residual.</p>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Asma y EPOC</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Fisiopatología Respiratoria:</strong> En el Asma, un disparador ambiental causa el espasmo repentino (broncoconstricción) del músculo liso bronquial e hipersecreción de moco, estrechando dramáticamente las vías respiratorias. A diferencia del asma, en el EPOC (frecuentemente por tabaquismo), los delicados sacos alveolares sufren destrucción enzimática permanente (enfisema), perdiendo superficie de intercambio gaseoso.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Aparato digestivo",
                content: `
                    <h3>Biocatálisis Digestiva y Absorción Entérica</h3>
                    <p>Un reactor biológico muscular de más de 8 metros encargado de la digestión (hidrólisis enzimática celular de polímeros) y absorción sistémica de sustratos energéticos.</p>
                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=0KxRStoU0AE&t=22s" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <details>
                        <summary>1. Fisiología de la Digestión Química</summary>
                        <div style="padding-top: 10px;">
                            <ul>
                                <li><strong>Tracto Superior:</strong> La amilasa salival inicia la ruptura de carbohidratos. En el estómago, el ácido clorhídrico desnaturaliza las complejas estructuras 3D de las proteínas para que la enzima <em>pepsina</em> rompa sus enlaces con facilidad en un medio de extrema acidez (pH ~2).</li>
                                <li><strong>Tracto Medio (Duodeno):</strong> El "quimo" ácido entra al intestino delgado. El páncreas inyecta bicarbonato (para neutralizar el ácido) y un jugo cargado de poderosas enzimas (lipasas, proteasas). El hígado sintetiza bilis, almacenada en la vesícula, que se inyecta para emulsionar (descomponer) las grandes gotas de grasa y permitir el ataque de las enzimas.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Absorción y el Papel Hepático</summary>
                        <div style="padding-top: 10px;">
                            <p>La superficie absortiva del intestino delgado está maximizada por pliegues circulares, vellosidades y microvellosidades. Los nutrientes (aminoácidos, glucosa) pasan a los capilares venosos, que fluyen directamente hacia la vena porta hepática.</p>
                            <p>El <strong>Hígado</strong> es el laboratorio maestro: intercepta estos nutrientes recién digeridos, procesa las toxinas y el alcohol para volverlos inofensivos, almacena el exceso de glucosa como glucógeno, y empaca lípidos para su distribución venosa al resto del cuerpo.</p>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Enfermedad Celíaca</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Malabsorción Inmunológica:</strong> En la celiaquía, la ingesta de gluten desencadena una respuesta autoinmune aberrante en la mucosa intestinal. Los linfocitos atacan y atrofian las microvellosidades del intestino delgado. Sin esta superficie celular, el paciente es incapaz biológicamente de absorber vitaminas y macronutrientes, entrando en desnutrición clínica.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Sistema excretor",
                content: `
                    <h3>Osmorregulación y Filtración de Toxinas Nitrogenadas</h3>
                    <p>Los riñones dictan el destino a largo plazo de la homeostasis vascular: modulan la presión sanguínea, rigen el equilibrio del pH y purifican el plasma de los letales subproductos metabólicos endógenos.</p>

                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=IpwV40nLDDk" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>

                    <details>
                        <summary>1. La Nefrona: Unidad Funcional de Filtración</summary>
                        <div style="padding-top: 10px;">
                            <p>Cada riñón alberga un millón de nefronas. La producción de orina requiere una maquinaria compleja dividida en tres eventos vasculares y tubulares:</p>
                            <ol>
                                <li><strong>Filtración Glomerular:</strong> Ocurre en el corpúsculo renal. La elevada presión hidrostática capilar obliga a que el plasma (agua, glucosa, iones y urea celular) atraviese poros microscópicos hacia la cápsula de Bowman. Las proteínas plasmáticas y células de la sangre son demasiado voluminosas para filtrarse.</li>
                                <li><strong>Reabsorción Tubular:</strong> Es un proceso de rescate. Mientras el filtrado viaja por el sistema tubular (Túbulo proximal, Asa de Henle), células de las paredes tubulares transportan activamente la glucosa, aminoácidos y el 99% del agua de vuelta hacia los capilares sanguíneos que rodean la nefrona.</li>
                                <li><strong>Secreción Tubular:</strong> Movimiento activo en sentido contrario. Iones en exceso (potasio, hidrógeno para equilibrar pH ácido) y fármacos (como antibióticos o toxinas) se transportan desde la sangre hacia el túbulo terminal, conformando la estructura química final de la orina.</li>
                            </ol>
                        </div>
                    </details>
                    <details>
                        <summary>2. Correlación Clínica: Insuficiencia y Diálisis</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Insuficiencia Renal Crónica:</strong> Consecuencia terminal secundaria (frecuentemente por diabetes o hipertensión severa) donde la estructura de los delicados glomérulos se esclerosa (cicatriza) permanentemente. Al cesar la filtración glomerular, la urea y el potasio se acumulan letalmente en sangre (uremia), obligando a sustituir mecánicamente la función del órgano mediante hemodiálisis hospitalaria regular.</p>
                        </div>
                    </details>
                `
            }
        ]
    },
    reproduccion: {
        title: "Reproducción y Continuidad",
        tabs: [
            {
                label: "Aparato reproductor masculino y femenino",
                content: `
                    <h3>Dimorfismo Sexual y Anatomía Endocrina</h3>
                    <p>Mientras otros sistemas persiguen la supervivencia del individuo orgánico, el diseño anatómico divergente del aparato reproductor asegura un único fin biológico primario: la supervivencia transgeneracional del genoma humano.</p>
                     <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/mFrsphXEQAc" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <details>
                        <summary>1. Biología del Aparato Reproductor Masculino</summary>
                        <div style="padding-top: 10px;">
                            <p>Sistema biológico orquestado para la síntesis continua, maduración, conservación y eyaculación de gametos móviles, impulsado por el eje hipotálamo-hipófisis.</p>
                            <ul>
                                <li><strong>Testículos (Gónadas):</strong> Situados externamente en la bolsa escrotal (requieren 2-3°C menos que el calor corporal para la viabilidad espermática). Los <em>Túbulos Seminíferos</em> sintetizan espermatozoides en conjunto con células nodrizas (Sertoli). El tejido intersticial contiguo sintetiza testosterona mediante estimulación pituitaria (LH).</li>
                                <li><strong>Red de conductos y Glándulas Accesorias:</strong> El epidídimo dota de motilidad final al flagelo espermático. En el proceso eyaculatorio, las vesículas seminales proveen un medio alcalino rico en fructosa (combustible mitocondrial). La glándula prostática inyecta enzimas proteolíticas clave para la coagulación inicial y licuefacción posterior del semen.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Biología del Aparato Reproductor Femenino</summary>
                        <div style="padding-top: 10px;">
                            <p>Sistema profundamente cíclico condicionado para la ovulación singular y el sustento de la nidación y el desarrollo embrionario avanzado.</p>
                            <ul>
                                <li><strong>Ciclo Ovárico y Menstrual:</strong> Dirigido de forma pulsátil. Bajo influencia de la hormona FSH (Fase Folicular), maduran folículos en los ovarios secretando picos de estrógenos. Los estrógenos generan la proliferación del revestimiento uterino (Endometrio). El pico abrupto de LH induce la ruptura folicular y liberación del óvulo (Ovulación al día 14). El remanente folicular (cuerpo lúteo) secreta progesterona, adecuando y vascularizando el endometrio uterino de manera crítica para una posible gestación (Fase Lútea).</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Endometriosis</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>Patología Pélvica:</strong> Ocurre cuando parches de mucosa endometrial crecen ectópicamente (fuera de lugar, ej. trompas u ovarios). Este tejido anómalo responde a los mismos estímulos hormonales ováricos del ciclo: prolifera, y al finalizar la fase lútea, sangra internamente. Al no tener vía de escape, este sangrado interno causa severa respuesta inflamatoria, formación de tejido cicatricial (adherencias) e infertilidad dolorosa crónica.</p>
                        </div>
                    </details>
                `
            },
            {
                label: "Gametogénesis",
                content: `
                    <h3>Meiosis Genómica: El Origen de la Variabilidad</h3>
                    <p>La gametogénesis es el fundamento meiótico que previene la duplicación insostenible del genoma en cada generación, logrando la "haploidía" cromosómica a la par que inyecta diversidad genética a la especie humana mediante el sobrecruzamiento homologo.</p>
                    <div class="video-container" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin: 15px 0; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">
                        <iframe src="https://www.youtube.com/embed/v=KU7_mWBZg-g" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
                    </div>
                    <details>
                        <summary>1. Espermatogénesis (Mitosis y Meiosis Continua)</summary>
                        <div style="padding-top: 10px;">
                            <p>Proceso biológico dinámico con una duración de 64-72 días, de productividad diaria abismal iniciada durante la maduración puberal.</p>
                            <ul>
                                <li>Una célula diploide espermatogonia experimenta una división mitótica primaria. La célula resultante entra en meiosis I y posteriormente en meiosis II. El subproducto final simétrico son cuatro espermátidas (n=23). Estas sufren un complejo reordenamiento anatómico (Espermiogénesis) desprendiéndose del exceso de citoplasma, compactando material genético e ingeniando el complejo motor de la cola acromosómica.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>2. Ovogénesis (Asimetría y Detención Evolutiva)</summary>
                        <div style="padding-top: 10px;">
                            <p>Proceso celular asimétrico. A diferencia del hombre, la mujer nace con una reserva ovárica limitada y predefinida in útero.</p>
                            <ul>
                                <li>La división meiótica inicia antes del nacimiento de la mujer, deteniéndose dramáticamente en "Profase I". En la pubertad, estímulos hormonales reinician la meiosis en un óvulo seleccionado por ciclo. El resultado de las divisiones no son cuatro células equitativas, sino que ocurre una retención de citoplasma extrema para un solo <strong>Ovocito</strong> viable (para garantizar la nutrición embrionaria inicial), descartándose cromosomas en diminutos cuerpos polares no viables biológicamente.</li>
                            </ul>
                        </div>
                    </details>
                    <details>
                        <summary>3. Correlación Clínica: Errores Meióticos</summary>
                        <div style="padding-top: 10px;">
                            <p>🩺 <strong>No Disyunción Cromosómica:</strong> Fallo celular crítico durante la anafase de la meiosis (I o II), donde las cromátidas hermanas no se separan correctamente de sus polos opuestos hacia las células hijas. Esto resulta en espermatozoides u óvulos genéticamente "aneuploides" (con un cromosoma faltante o uno de más). La posterior fecundación de un gameto portador de este defecto (ej. en el par autosómico 21) genera viabilidad clínica sindrómica como la Trisomía 21 (Síndrome de Down).</p>
                        </div>
                    </details>
                `
            },
        {
                label: "Fecundación",
                content: `
                    <h3>Singamia Molecular: Restablecimiento de la Diploidía</h3>
                    <p>La fecundación es el evento biológico culminante de la reproducción sexual. Ocurre de manera natural en el tercio externo de las trompas de Falopio (la ampolla), tras un arduo recorrido anatómico donde millones de espermatozoides compiten por alcanzar al único óvulo maduro disponible. Es el momento genético cúspide donde se fusionan selectivamente barreras celulares altamente especializadas; este proceso no solo restablece la dotación humana de 46 cromosomas, sino que determina el sexo biológico y crea una identidad de ADN completamente nueva e irrepetible. Con esta unión culmina la etapa de los gametos individuales y se detona la "segmentación mitótica" ininterrumpida para formar el embrión preimplantatorio.</p>

                    <img src="https://www.reproduccionasistida.org/wp-content/uploads/2024/04/proceso-de-fecundacion-del-ovulo.png" alt="Proceso de fecundación" style="width: 100%; height: auto; border-radius: 8px; margin: 15px 0; box-shadow: 0 4px 6px rgba(0,0,0,0.1);">

                    <details>
                        <summary>1. Reacción Acrosómica</summary>
                        <div style="padding-top: 10px;">
                            <p>Tras atravesar las células externas (corona radiada), el espermatozoide entra en contacto con la <strong>Zona Pelúcida</strong>. Este contacto desencadena la <strong>Reacción Acrosómica</strong>: el acrosoma de la cabeza del espermatozoide libera violentamente exo-enzimas digestivas para degradar químicamente esta barrera protectora.</p>
                        </div>
                    </details>
                    <details>
                        <summary>2. Atravesar la Zona Pelúcida</summary>
                        <div style="padding-top: 10px;">
                            <p>Impulsado por el movimiento hiperactivo de su flagelo y auxiliado por el camino disuelto por las enzimas, el espermatozoide logra <strong>atravesar la zona pelúcida</strong> (la gruesa matriz de glicoproteínas que recubre al óvulo), abriendo un túnel físico hacia el interior celular.</p>
                        </div>
                    </details>
                    <details>
                        <summary>3. Fusión de Membranas y Bloqueo Cortical</summary>
                        <div style="padding-top: 10px;">
                            <p>Al ocurrir la <strong>fusión de las membranas</strong> plasmáticas del espermatozoide y el óvulo, el material intracelular masculino ingresa. Este contacto detona un evento crítico de supervivencia: el citoplasma del óvulo se despolariza y endurece la zona pelúcida al instante (bloqueo poliespérmico) para rechazar a los demás espermatozoides competidores.</p>
                        </div>
                    </details>
                    <details>
                        <summary>4. Fusión de Núcleos (Singamia)</summary>
                        <div style="padding-top: 10px;">
                            <p>El paso definitivo es la <strong>fusión de los núcleos</strong> (los pronúcleos haploides femenino y masculino, de 23 cromosomas cada uno). Este acople genético equitativo forma el Cigoto (célula totipotencial de 46 cromosomas), listo para comenzar su división geométrica y migrar hacia el endometrio para su implantación.</p>
                        </div>
                    </details>
                `
            }
        ]
    }
};

// --- 2. Funciones de Navegación Modal y Pestañas ---
function openWindow(category) {
    const modal = document.getElementById('infoWindow');
    const modalBody = document.getElementById('modalBody');
    const data = infoData[category];

    // Construcción de pestañas
    let tabsHeader = '<div class="tabs-header">';
    data.tabs.forEach((tab, index) => {
        tabsHeader += `<button class="tab-btn ${index === 0 ? 'active' : ''}" onclick="switchTab(${index})">${tab.label}</button>`;
    });
    tabsHeader += '</div>';

    // Construcción de contenido de pestañas
    let tabsBody = '<div class="tabs-body">';
    data.tabs.forEach((tab, index) => {
        tabsBody += `
            <div class="tab-content ${index === 0 ? 'active' : ''}" id="tab-content-${index}">
                ${tab.content}
            </div>
        `;
    });
    tabsBody += '</div>';

    // Manejo de video condicional
    let videoSection = '';
    if (data.video) {
        videoSection = `
            <div class="video-wrap" style="position: relative; padding-bottom: 56.25%; height: 0; overflow: hidden; margin-top: 15px; border-radius: 8px;">
                <iframe src="${data.video}" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; border: none;" allowfullscreen></iframe>
            </div>
        `;
    }

    // Renderización del DOM
    modalBody.innerHTML = `
        <div class="content-detail">
            <h2>${data.title}</h2>
            ${tabsHeader}
            ${tabsBody}
            ${videoSection}
        </div>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; 
}

function switchTab(index) {
    document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

    document.querySelectorAll('.tab-btn')[index].classList.add('active');
    document.getElementById(`tab-content-${index}`).classList.add('active');
}

function closeWindow() {
    const modal = document.getElementById('infoWindow');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; 
}

window.onclick = function(event) {
    const modal = document.getElementById('infoWindow');
    if (event.target == modal) {
        closeWindow();
    }
}

// --- 3. Motor Lógico del Carrusel 3D Coverflow ---
let currentIndex = 0;

function updateCarousel() {
    const cards = document.querySelectorAll('.cover-card');
    const totalCards = cards.length;

    cards.forEach((card, index) => {
        card.classList.remove('active', 'prev', 'next', 'prev-far', 'next-far');
        
        let relativeIndex = (index - currentIndex + totalCards) % totalCards;

        if (relativeIndex === 0) {
            card.classList.add('active');
        } else if (relativeIndex === 1) {
            card.classList.add('next');
        } else if (relativeIndex === totalCards - 1) {
            card.classList.add('prev');
        } else if (relativeIndex === 2) {
            card.classList.add('next-far');
        } else if (relativeIndex === totalCards - 2) {
            card.classList.add('prev-far');
        }
    });
}

function moveCarousel(step) {
    const cards = document.querySelectorAll('.cover-card');
    currentIndex = (currentIndex + step + cards.length) % cards.length;
    updateCarousel();
}

document.addEventListener('DOMContentLoaded', () => {
    updateCarousel();
});