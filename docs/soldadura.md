# Técnicas de Soldadura

En esta sección se documenta todo lo necesario para soldar los componentes de nuestras placas: las recomendaciones de seguridad, cómo preparar el espacio de trabajo y las herramientas y materiales que utilizamos para armar el robot siguelíneas.

---

## 1. Recomendaciones de Seguridad y Espacio de Trabajo

Soldar implica trabajar con temperaturas superiores a los 180 °C, con humos que se desprenden del flux al calentarse y, en el caso de las aleaciones con plomo, con metales que no deben inhalarse ni ingerirse. Por eso, antes de empezar, es importante preparar el lugar y protegerse.

!!! danger "Equipo de Protección Personal (EPP)"
    *   **Usar siempre cubrebocas** (de preferencia uno con válvula y filtro para humos, como el de la Figura 1.1) para no respirar los vapores del flux.
    *   **Lavarse las manos** al terminar, sobre todo si se usa soldadura con plomo (Sn63Pb37), y no comer ni beber mientras se suelda.
    *   **No tocar la punta del cautín** ni los componentes recién soldados; pueden seguir calientes varios segundos.

### 1.1. Cubrebocas

El humo que sale al soldar proviene principalmente de la resina del flux al evaporarse. Aunque parezca poco, respirarlo de forma constante irrita las vías respiratorias, por lo que siempre es recomendable usar un cubrebocas.

![Cubrebocas con válvula](img/soldadura/Imagen1.jpg){ width="300" }
*Figura 1.1: Cubrebocas con válvula de exhalación, recomendado para protegerse de los humos de soldadura.*

<br><br>

### 1.2. Lugar Bien Ventilado y Extractor de Humo

Lo ideal es soldar en un lugar bien ventilado, con ventanas abiertas o flujo de aire. Si, como en mi caso, se suelda dentro de un cuarto, es muy recomendable usar un **extractor de humo con filtro**. Este aparato tiene un ventilador que jala el humo hacia un filtro de carbón activado, el cual atrapa las partículas antes de que lleguen a la cara.

Una opción muy accesible es el extractor de la marca **YIHUA**, que se puede conseguir por AliExpress ([link del extractor](https://es.aliexpress.com/item/1005010519255402.html)). El modelo de la imagen además incluye dos brazos flexibles con caimanes que sirven como "tercera mano" para sostener la placa mientras se suelda, y trae filtros de repuesto.

![Extractor de humo YIHUA](img/soldadura/Imagen3.jpg){ width="450" }
*Figura 1.2: Extractor de humo YIHUA con filtro de carbón activado y brazos de sujeción.*

<br><br>

En mi espacio de trabajo uso el **YIHUA 948D-Q I**. Lo coloco justo enfrente del área donde sueldo, del lado contrario a mi cara, de forma que el humo se vaya directo al filtro y no pase por donde respiro.

![Extractor YIHUA 948D-Q I en mi espacio de trabajo](img/soldadura/Imagen15.jpg){ width="350" }
*Figura 1.2.1: Extractor YIHUA 948D-Q I posicionado frente al tapete para absorber el humo antes de que llegue a la cara.*

<br><br>

### 1.3. Tapete para Soldar y Orden

Si es posible, conviene adquirir un **tapete de silicón para soldar** ([link del tapete](https://es.aliexpress.com/item/1005011859450083.html)). Sus ventajas son:

*   **Resiste el calor:** Protege la mesa de quemaduras del cautín, de gotas de estaño y de la pistola de calor.
*   **Mantiene el orden:** Tiene compartimentos y divisiones para acomodar tornillos, componentes y herramientas, así no se mezclan ni se pierden.
*   **Zonas magnéticas:** Algunos tapetes tienen partes magnéticas que evitan que los componentes pequeños (como resistencias SMD o tornillos) rueden y se pierdan.

Mantener el área ordenada es tan importante como la técnica: los componentes SMD de nuestras placas son tan pequeños que un componente perdido puede detener todo el armado.

![Tapete de silicón para soldar](img/soldadura/Imagen2.jpg){ width="450" }
*Figura 1.3: Tapete de silicón con compartimentos para organizar herramientas y componentes.*

<br><br>

![Mi espacio de trabajo listo para soldar](img/soldadura/Imagen12.jpg){ width="700" }
*Figura 1.3.1: Mi espacio de trabajo listo para soldar: tapete de silicón limpio, pistola de calor en su lugar y el extractor de humo a un lado.*

<br><br>

---

## 2. Herramientas y Materiales

### 2.1. Pinzas

Unas buenas pinzas son indispensables para soldar componentes de montaje superficial (SMD). Lo más importante es que **las puntas cierren bien y queden alineadas**; si no cierran parejo, el componente se resbala o sale disparado.

En mi caso utilizo pinzas de **punta curva (tipo B)**. Gracias a su curvatura permiten tomar los componentes más chicos de forma sencilla y con buen agarre, y la mano queda fuera del área que se está soldando, por lo que se ve mejor el pad.

*   **Pinzas Mechanic Aax-17** ([link](https://es.aliexpress.com/item/1005007694303419.html)): Pinzas de acero inoxidable con punta curva y extra fina, resistentes a la corrosión y al calor. Vienen en un estuche metálico que protege las puntas.
*   **Pinzas de punta curva fina** ([link](https://es.aliexpress.com/item/1005008543922738.html)): Pinzas con mango moleteado que da un agarre firme, ideales para colocar resistencias y capacitores SMD pequeños.
*   **Pinzas largas de punta doblada:** Útiles para untar la pasta de estaño y para sujetar componentes más grandes.

| Pinzas Mechanic Aax-17 | Estuche |
| :---: | :---: |
| ![Pinzas Mechanic Aax-17](img/soldadura/Imagen4.jpg){ width="250" } | ![Estuche de las pinzas](img/soldadura/Imagen5.jpg){ width="250" } |

*Figura 2.1.1: Pinzas de punta curva Mechanic Aax-17 y su estuche metálico.*

<br><br>

![Pinzas de punta curva fina](img/soldadura/Imagen6.jpg){ width="600" }
*Figura 2.1.2: Pinzas de punta curva fina con mango moleteado para componentes SMD.*

<br><br>

### 2.2. Pasta de Estaño (Soldadura en Crema)

Para soldar los componentes SMD de las placas se eligió **pasta de estaño**, que tiene una consistencia parecida a una crema. Está formada por pequeñas esferas de aleación metálica mezcladas con flux. Se unta sobre los pads con ayuda de una pinza o un palillo, se coloca el componente encima y al calentarla (con cautín o con pistola de calor) las esferas se funden y forman la unión.

La pasta que utilizamos es la **Mechanic XGSP50** ([link](https://es.aliexpress.com/item/1005002679927893.html)), con las siguientes características impresas en el envase:

| Característica | Valor |
| :--- | :--- |
| **Aleación** | Sn63Pb37 (63 % estaño, 37 % plomo) |
| **Punto de fusión** | 183 °C |
| **Tamaño de partícula** | Tipo 3 |
| **Contenido** | 42 g |
| **Almacenamiento** | A baja temperatura |

La aleación Sn63Pb37 es **eutéctica**, lo que significa que pasa de sólido a líquido de golpe a una sola temperatura (183 °C), sin una etapa pastosa intermedia. Esto hace que la soldadura sea más fácil de trabajar y que las uniones queden brillantes y firmes.

!!! warning "Cuidado con el plomo"
    Esta pasta contiene plomo. Hay que lavarse bien las manos al terminar, no comer mientras se suelda y guardar el frasco cerrado (de preferencia en un lugar fresco, como indica el envase).

| Pinza y pasta de estaño | Frasco de pasta Mechanic XGSP50 |
| :---: | :---: |
| ![Pinza y pasta de estaño](img/soldadura/Imagen7.jpg){ width="250" } | ![Pasta de estaño Mechanic](img/soldadura/Imagen8.jpg){ width="250" } |

*Figura 2.2.1: Pinza larga de punta doblada usada para untar la pasta, y frasco de pasta de estaño Mechanic XGSP50 (Sn63Pb37).*

<br><br>

### 2.3. Flux

El **flux** es un compuesto químico que limpia la superficie del cobre y de las terminales al calentarse: elimina la capa de óxido y ayuda a que el estaño fluya y "moje" bien el pad. Sin flux, el estaño forma bolitas y no se adhiere.

Se eligió un flux semilíquido (tipo gel) **XINHUI GY RMA-223-ASM** ([link](https://es.aliexpress.com/item/1005012720942999.html)), libre de plomo y de halógenos (cumple RoHS). Para dosificarlo se pasó a una **jeringa con aguja**, lo que permite aplicar solo la cantidad necesaria en cada pad, optimizando su uso y evitando poner de más (el exceso de flux deja residuos pegajosos que después hay que limpiar).

![Flux en jeringa y frasco](img/soldadura/Imagen9.jpg){ width="350" }
*Figura 2.3.1: Flux RMA-223-ASM libre de plomo y halógenos, dosificado en jeringa para un uso preciso.*

<br><br>

### 2.4. Accesorios: Malla Desoldadora, Brocha y Soldadura en Alambre

Junto con el kit de flux vienen dos accesorios muy útiles:

*   **Malla desoldadora (tira de cobre trenzado):** Sirve para **quitar estaño** cuando hay exceso o cuando se forma un puente (unión no deseada) entre dos pines, algo muy común en integrados con pines muy juntos como el multiplexor 74HC4067. Se coloca la malla sobre el estaño sobrante y se presiona con la punta del cautín; el cobre absorbe el estaño por capilaridad.
*   **Brocha:** Sirve para **limpiar** los residuos de flux de la placa una vez soldada, junto con alcohol isopropílico.

Además se tiene a la mano un **cepillo de dientes** (para tallar los residuos más difíciles) y un tubo de **soldadura en alambre de estaño/plomo** para los componentes de agujero pasante (THT), como las tiras de pines y los conectores.

![Accesorios de soldadura](img/soldadura/Imagen10.jpg){ width="400" }
*Figura 2.4.1: De izquierda a derecha: cepillo de dientes, soldadura en alambre, brocha para limpiar flux y malla desoldadora de cobre trenzado.*

<br><br>

#### Cómo Usar la Malla Desoldadora

La malla que utilizo es una **Wick CP-2515** de **2.5 mm de ancho** y 1.5 m de largo, de bajo residuo y libre de plomo (RoHS). Para usarla correctamente:

1.  **Elegir una punta del ancho de la malla.** Si la punta es muy pequeña no calienta la malla lo suficiente; si es muy grande puede calentar y dañar las uniones vecinas. Lo ideal es una punta de cincel del mismo ancho que la malla.
2.  **Agregar un poco de flux** sobre el estaño que se quiere retirar (la malla trae flux, pero se agota rápido).
3.  **Colocar la malla sobre el estaño** y presionar encima con la punta del cautín durante 2 a 3 segundos. El estaño se funde y el cobre lo absorbe por capilaridad.
4.  **Retirar la malla y el cautín al mismo tiempo**, sin arrastrar, para que la malla no se quede pegada a la placa.
5.  **Cortar la parte usada.** La sección que ya absorbió estaño se pone plateada y ya no sirve; se corta con unas pinzas para la siguiente vez.

| Malla desoldadora Wick CP-2515 | Tamaño correcto de la punta |
| :---: | :---: |
| ![Malla desoldadora](img/soldadura/Imagen39.jpg){ width="250" } | ![Tamaño de la punta respecto a la malla](img/soldadura/Imagen38.jpg){ width="350" } |

*Figura 2.4.2: Malla desoldadora de 2.5 mm de ancho; se observa la punta ya usada con estaño absorbido (izquierda). Comparación del tamaño de la punta del cautín respecto al ancho de la malla (derecha).*

<br><br>

### 2.5. Limpieza: Alcohol Isopropílico

Una vez soldada la pieza, es muy importante **limpiar la placa** para quitar los residuos de flux. Estos residuos pueden ser pegajosos, atraer polvo y, con el tiempo, generar corrosión o pequeñas fugas de corriente entre pistas.

Para esto se usan dos productos de **Steren**:

*   **Alcohol isopropílico (LIM-ALH-LS):** En atomizador; se aplica sobre la placa y se talla con la brocha o el cepillo. Se evapora rápido y no deja residuos.
*   **Limpiador en aerosol (LIM-ALH):** Para limpieza general de la placa y superficies.

Son un poco caros, pero rinden mucho: el limpiador en aerosol lo he tenido por **2 años**.

![Productos de limpieza Steren](img/soldadura/Imagen11.jpg){ width="400" }
*Figura 2.5.1: Limpiador en aerosol y alcohol isopropílico de Steren para limpiar la placa después de soldar.*

<br><br>

---

## 3. Estación de Soldadura y Cuidado de la Punta

### 3.1. Estación de Soldadura YIHUA 902D IV

Afortunadamente cuento con una **estación de soldadura YIHUA 902D IV**, que es un equipo "2 en 1":

*   **Cautín (lado *Soldering*):** Con control digital de temperatura. En la foto se ve trabajando a **361 °C**, una temperatura adecuada para la soldadura Sn63Pb37 (que funde a 183 °C).
*   **Pistola de calor (lado *SMD Rework*):** Modelo R108Y. Sopla aire caliente a temperatura controlada y es la herramienta principal para soldar y desoldar componentes SMD con pasta de estaño. La perilla central regula el flujo de aire (1 a 8).
*   **Memorias CH1, CH2 y CH3:** Botones para guardar temperaturas predefinidas en cada herramienta y cambiar rápido entre ellas.

![Estación YIHUA 902D IV](img/soldadura/Imagen13.jpg){ width="550" }
*Figura 3.1.1: Estación de soldadura YIHUA 902D IV con pistola de calor R108Y (izquierda) y cautín ajustado a 361 °C (derecha).*

<br><br>

### 3.2. Puntas del Cautín

La estación utiliza puntas como las de la Figura 3.2.1 (tipo T12). En este tipo de puntas, el elemento calefactor y el sensor de temperatura van integrados dentro de la misma punta, por lo que **se calientan muy rápido** y el tiempo de espera es mínimo. Además, recuperan la temperatura casi al instante después de cada unión. A mi parecer son las mejores.

Existen diferentes formas de punta: cónicas finas para componentes SMD pequeños, de cincel (planas) para pads grandes o conectores, y de bisel para arrastrar soldadura sobre varios pines.

![Puntas tipo T12](img/soldadura/Imagen14.jpg){ width="400" }
*Figura 3.2.1: Juego de puntas tipo T12 con diferentes formas para cada tipo de trabajo.*

<br><br>

### 3.3. Base del Cautín: Esponja y Fibra Metálica

La base del cautín incluye dos elementos para limpiar la punta mientras se trabaja:

*   **Esponja de celulosa:** Se usa **húmeda, no empapada**. Al pasar la punta caliente por la esponja se retiran los restos de estaño y flux quemado.
*   **Fibra metálica (de latón):** Limpia la punta sin enfriarla, a diferencia de la esponja húmeda, que provoca un pequeño choque térmico. Es la opción más recomendable para el uso continuo.

| Base del cautín con esponja y fibra metálica | Limpiador de fibra metálica |
| :---: | :---: |
| ![Base del cautín](img/soldadura/Imagen16.jpg){ width="250" } | ![Limpiador de fibra de latón](img/soldadura/Imagen17.jpg){ width="250" } |

*Figura 3.3.1: Base del cautín con esponja de celulosa y fibra metálica (izquierda) y un limpiador de fibra de latón independiente (derecha).*

<br><br>

### 3.4. Regenerador de Puntas

Otro artículo muy útil es el **regenerador de puntas** (también llamado *tip tinner*). Yo no cuento con uno, pero lo he utilizado y la verdad es de mucha utilidad y muy accesible. Es una pasta que combina estaño con un agente limpiador; sirve para recuperar puntas que se pusieron **negras u oxidadas**, que ya no aceptan el estaño.

**Cómo usarlo:**

1.  Calentar la punta entre 300 y 360 °C.
2.  Introducir la punta en la pasta y frotarla girándola unos 3 segundos.
3.  Limpiar la punta en la esponja húmeda o en la fibra metálica.
4.  Repetir si es necesario, hasta que la punta quede brillante y plateada.

| Regenerador de puntas (antes y después) | Pasos para regenerar la punta |
| :---: | :---: |
| ![Regenerador de puntas](img/soldadura/Imagen18.jpg){ width="300" } | ![Pasos de regeneración](img/soldadura/Imagen19.jpg){ width="300" } |

*Figura 3.4.1: Regenerador de puntas y el procedimiento para recuperar una punta oxidada.*

<br><br>

### 3.5. Lo que NO se Debe Hacer

!!! failure "No meter el cautín en el frasco de flux"
    Es un error muy común sumergir la punta del cautín directamente en el frasco de flux. No se debe hacer por varias razones:

    *   **Se contamina el flux:** La punta arrastra restos de estaño, óxido y suciedad que se quedan en el frasco y arruinan todo el flux.
    *   **El flux se quema:** A más de 300 °C el flux se carboniza al instante. Genera mucho humo y deja una costra negra en la punta en lugar de limpiarla.
    *   **Se desperdicia:** El calor degrada el flux que rodea la punta aunque no se use.

    **Lo correcto:** Aplicar el flux **sobre el pad o el componente** (con la jeringa) y después calentar con el cautín o la pistola de calor.

**Otros consejos importantes:**

*   **No llevar el estaño "cargado" en la punta hasta la unión.** El flux del estaño se evapora en el camino y la unión queda fría y opaca. Lo correcto es calentar el pad y la terminal, y acercar el estaño a la unión.
*   **No subir la temperatura de más.** Una temperatura excesiva oxida rápido la punta, quema el flux antes de que actúe y puede despegar los pads de cobre de la placa.
*   **No dejar la punta sucia ni seca al guardar el cautín.** Antes de apagarlo hay que dejarle una capa de estaño en la punta; esto la protege de la oxidación.
*   **No limar ni lijar la punta.** Las puntas tienen un recubrimiento de hierro que, si se raspa, hace que la punta se desgaste en poco tiempo.
*   **No hacer palanca ni presionar fuerte con la punta.** El calor es lo que suelda, no la presión; presionar solo daña la punta y los pads.
*   **No soplar la unión para enfriarla** ni mover el componente mientras el estaño se solidifica, porque se forma una unión fría.

<br><br>

---

## 4. Fundamentos: Cómo Hacer una Buena Soldadura (Through-Hole)

Antes de pasar a los componentes SMD, es importante dominar la técnica básica con componentes de **agujero pasante (through-hole, THT)**, como las tiras de pines y los conectores de nuestras placas. Los componentes SMD se sueldan de forma diferente (con pasta de estaño y aire caliente), pero los fundamentos son los mismos: **calentar bien las dos superficies, usar la cantidad justa de estaño y dejar enfriar sin mover nada.**

### 4.1. Pasos Básicos

1.  **Calentar el pad y la terminal:** Apoyar la punta del cautín de forma que toque al mismo tiempo el pad de cobre y la terminal del componente, durante 2 a 3 segundos.
2.  **Añadir el estaño:** Acercar el alambre de soldadura al punto de unión (del lado contrario a la punta), no directamente al cautín. El estaño debe fundirse por el calor del pad y la terminal.
3.  **Seguir calentando:** Mantener la punta 1 a 2 segundos más para que el estaño se distribuya y "moje" todo el pad. Después retirar primero el estaño y luego el cautín.
4.  **Dejar enfriar:** No soplar ni mover el componente hasta que el estaño se solidifique.

| Posición del cautín y el estaño | Pasos básicos para soldar |
| :---: | :---: |
| ![Posición correcta](img/soldadura/Imagen22.jpg){ width="250" } | ![Pasos básicos](img/soldadura/Imagen21.jpg){ width="300" } |

*Figura 4.1.1: Posición correcta del cautín (tocando pad y terminal) y del alambre de soldadura, junto con los cuatro pasos básicos.*

<br><br>

### 4.2. Cómo Identificar una Buena Soldadura

Una buena unión tiene forma de **volcán o cono pequeño**, con superficie **brillante y lisa**, que cubre todo el pad y sube por la terminal. Los defectos más comunes son:

| Defecto | Cómo se ve | Causa |
| :--- | :--- | :--- |
| **Exceso de estaño** | Una bola grande que tapa la terminal | Se aplicó demasiado alambre |
| **Falta de estaño** | El pad no queda cubierto por completo | Se retiró el estaño demasiado pronto |
| **Unión fría** | Opaca, granulada, sin adherirse bien | El pad no se calentó lo suficiente o se movió al enfriar |
| **Exceso de calor** | Pad oscuro, flux quemado, pad despegado | Demasiada temperatura o tiempo |
| **Puente (corto)** | El estaño une dos pads vecinos | Exceso de estaño; se corrige con la malla desoldadora |

![Cómo soldar y defectos comunes](img/soldadura/Imagen20.jpg){ width="400" }
*Figura 4.2.1: Procedimiento de soldadura through-hole y comparación entre una unión perfecta y los defectos más comunes.*

<br><br>

---

## 5. Protocolo de Soldadura SMD

Los componentes de montaje superficial (SMD) no atraviesan la placa: se apoyan directamente sobre los pads de cobre. Son mucho más pequeños, por lo que la técnica cambia, pero los fundamentos de la sección 4 siguen aplicando. A continuación se describe el protocolo que yo sigo para soldar cada componente de las placas del siguelíneas.

![Placas listas para soldar](img/soldadura/Imagen23.jpg){ width="700" }
*Figura 5.1: Barra de sensores y módulo principal sobre el tapete, listos para comenzar a soldar.*

<br><br>

### 5.1. Paso 1: Sacar Solo el Componente que se va a Soldar

Saco **única y exclusivamente** el componente que voy a soldar. Muchos componentes SMD tienen el mismo tamaño y el mismo aspecto aunque tengan valores diferentes: por ejemplo, una resistencia de 330 Ω y una de 4.7 kΩ en encapsulado 0402, o capacitores de 100 nF, 470 nF y 10 µF, que además **no traen ningún valor impreso**. Si se sacan varios a la vez es muy fácil confundirlos. Por eso es indispensable trabajar en un lugar ordenado y abrir una bolsa o tira de componentes a la vez.

### 5.2. Paso 2: Verificar el Esquemático y el PCB

Antes de soldar, reviso el **esquemático** y el **PCB** en Altium para confirmar qué componente va en cada huella y con qué valor. Por ejemplo, en la barra de sensores las resistencias impares (R1, R3, R5…) son de 330 Ω para los LED emisores y las pares (R2, R4, R6…) son de 4.7 kΩ para los fototransistores. Si se intercambian, el sensor no funciona.

| Esquemático del módulo principal | PCB del módulo principal |
| :---: | :---: |
| ![Esquemático módulo principal](img/soldadura/Imagen25.jpg){ width="350" } | ![PCB módulo principal](img/soldadura/Imagen26.jpg){ width="350" } |

*Figura 5.2.1: Esquemático y PCB del módulo principal en Altium. Al pasar el cursor sobre un componente, Altium muestra su designador, su valor y su huella (en este caso, C6 de 220 µF).*

<br><br>

| Esquemático de la barra de sensores | PCB de la barra de sensores |
| :---: | :---: |
| ![Esquemático barra de sensores](img/soldadura/Imagen28.jpg){ width="350" } | ![PCB barra de sensores](img/soldadura/Imagen27.jpg){ width="350" } |

*Figura 5.2.2: Esquemático y PCB de la barra de sensores, usados para verificar la posición y el valor de cada resistencia y sensor.*

<br><br>

### 5.3. Paso 3: Revisar la Orientación del Componente

!!! danger "Revisar la orientación es obligatorio"
    Muchos componentes tienen **polaridad u orientación**: sensores, circuitos integrados, diodos, LED y capacitores electrolíticos. Si se sueldan al revés pueden provocar un **corto circuito**, dañarse o simplemente no funcionar.

Tanto la huella en la placa como el componente físico tienen una **marca** que indica cómo se debe colocar. En el caso de los sensores QRE1113 de la barra:

*   **En la huella:** Hay una **bolita blanca** en la serigrafía junto al pad del pin 1.
*   **En el componente físico:** El encapsulado tiene un pequeño **chaflán** (esquina recortada) que señala el pin 1.

Al soldar, el chaflán del sensor debe quedar del mismo lado que la bolita blanca de la huella.

| Marca de orientación en la huella | Pin 1 en el datasheet (chaflán) |
| :---: | :---: |
| ![Bolita blanca en la huella](img/soldadura/Imagen29.jpg){ width="250" } | ![Datasheet QRE1113](img/soldadura/Imagen30.jpg){ width="350" } |

*Figura 5.3.1: Bolita blanca de la serigrafía que marca el pin 1 en la huella de U16 (izquierda) y el diagrama del datasheet del QRE1113GR, donde se observa el chaflán junto al pin 1 (derecha).*

<br><br>

También se puede verificar la orientación en el **modelo 3D de la placa en Altium** (vista 3D con la tecla `3`), donde el chaflán del modelo debe coincidir con la marca de la huella. Aun así, **es mejor ir a la segura y revisar el datasheet** del fabricante, porque el modelo 3D puede estar mal colocado si la librería tiene un error.

![Vista 3D de U16 en Altium](img/soldadura/Imagen31.jpg){ width="400" }
*Figura 5.3.2: Modelo 3D del sensor U16 en Altium. El chaflán del encapsulado (esquina inferior izquierda) coincide con la bolita de la serigrafía que marca el pin 1.*

<br><br>

**Marcas de orientación más comunes:**

| Componente | Marca en el componente | Marca en la huella |
| :--- | :--- | :--- |
| **Circuito integrado (SOIC, TSSOP)** | Punto grabado o muesca en un extremo | Punto o línea junto al pin 1 |
| **Sensor QRE1113** | Chaflán en una esquina | Bolita blanca junto al pin 1 |
| **Diodo / LED SMD** | Línea en el cátodo (o marca verde en LED) | Línea o símbolo en el lado del cátodo |
| **Capacitor electrolítico** | Franja negra en el lado negativo (−) | Media luna sombreada o signo "+" |
| **Capacitor cerámico / resistencia** | No tienen polaridad | — |

#### Ejemplo 1: LED SMD

Los LED solo encienden cuando la corriente circula del **ánodo (+)** al **cátodo (−)**. Si se sueldan al revés simplemente no encienden. En el componente, el cátodo se identifica con una **marca verde** (o una línea) en el cuerpo, y en la huella de la PCB con una **línea en la serigrafía** junto al pad del cátodo, como la que se ve junto a DS1 y DS2 en el módulo principal.

| Marca del cátodo en LED SMD | Huellas de DS1 y DS2 en Altium |
| :---: | :---: |
| ![Polaridad de LED SMD](img/soldadura/Imagen36.jpg){ width="380" } | ![LED DS1 y DS2 en Altium](img/soldadura/Imagen32.jpg){ width="280" } |

*Figura 5.3.3: Marcas del cátodo en distintos encapsulados de LED SMD (izquierda) y huellas de los LED DS1 y DS2 en el módulo principal, con la línea de serigrafía que indica el lado del cátodo (derecha).*

<br><br>

#### Ejemplo 2: Capacitores Electrolíticos

Los capacitores electrolíticos, como los de **220 µF / 35 V** del módulo principal, son **polarizados** y es en los que más cuidado hay que tener:

*   **En el componente:** El lado **negativo (−)** se marca con una franja de color en el cuerpo (en los SMD, la parte superior de la tapa tiene media luna oscura del lado negativo).
*   **En la huella:** La serigrafía indica la polaridad con un signo **"+"** o con una zona sombreada. Hay que revisar en la huella de Altium y en el datasheet cuál de los dos lados marca, porque la convención cambia entre librerías.
*   **¿Qué pasa si se pone al revés?** El dieléctrico interno se degrada, el capacitor se **calienta**, se **infla** y puede llegar a **reventar** o tener fugas de electrolito, sobre todo con los 12 V de la batería del robot. Además, el circuito pierde el filtrado y los drivers de los motores quedan expuestos a picos de voltaje.

#### Comprobar la Polaridad con el Multímetro

Si hay duda sobre la orientación de un LED o un diodo, se puede comprobar **antes y después de soldar** con el multímetro en la **función de diodo/continuidad** (en mi caso, un multímetro DT9205A+):

1.  **Verificar que el multímetro funcione:** Al unir las puntas, la pantalla marca un valor cercano a cero (**.001**) y suena el zumbador; con las puntas separadas marca **"1."**, que significa circuito abierto.
2.  **Medir el LED:** Se coloca la punta **roja en el ánodo** y la **negra en el cátodo**. Si está bien orientado, el LED **enciende ligeramente** y el multímetro muestra su voltaje de encendido. Si se invierten las puntas, no enciende y la pantalla marca "1.".

En la Figura 5.3.5 se comprueba el LED DS1 ya soldado en el módulo principal: al colocar las puntas en la orientación correcta, el LED enciende en azul.

| Puntas unidas: continuidad | Puntas separadas: circuito abierto |
| :---: | :---: |
| ![Multímetro marcando continuidad](img/soldadura/Imagen34.jpg){ width="250" } | ![Multímetro marcando circuito abierto](img/soldadura/Imagen35.jpg){ width="250" } |

*Figura 5.3.4: Multímetro DT9205A+ en la función de diodo/continuidad. Con las puntas unidas marca .001 (continuidad) y con las puntas separadas marca "1." (circuito abierto).*

<br><br>

![Prueba del LED DS1 con el multímetro](img/soldadura/Imagen33.jpg){ width="350" }
*Figura 5.3.5: Comprobación del LED DS1 en el módulo principal con el multímetro en modo diodo: con la punta roja en el ánodo y la negra en el cátodo, el LED enciende, confirmando que se soldó con la orientación correcta.*

<br><br>

#### Dónde Consultar Datasheets

El **datasheet** es el documento oficial del fabricante con las dimensiones, el pinout, la marca del pin 1 y la temperatura máxima de soldadura de cada componente. Algunos sitios confiables para descargarlos son:

*   **[Mouser](https://www.mouser.mx)** y **[Digi-Key](https://www.digikey.com.mx)**: Distribuidores oficiales; cada componente tiene su datasheet en la página del producto.
*   **[LCSC](https://www.lcsc.com)**: Distribuidor asociado a JLCPCB, útil si las placas se mandan a fabricar ahí.
*   **[Octopart](https://octopart.com)**: Buscador que compara distribuidores y enlaza los datasheets.
*   **[AllDatasheet](https://www.alldatasheet.com)**: Archivo con datasheets de componentes antiguos o descontinuados.
*   **Sitio del fabricante:** Por ejemplo, [onsemi](https://www.onsemi.com) para el QRE1113 (Fairchild ahora es parte de onsemi), [Infineon](https://www.infineon.com) para el BTN9960LV y [Texas Instruments](https://www.ti.com) para el CD74HC4067.

### 5.4. Paso 4: Aplicar Flux

Tomo la jeringa y dosifico una **pequeña cantidad de flux** sobre los pads, solo lo suficiente para cubrirlos. Con poco flux basta; el exceso solo deja más residuos que limpiar.

![Aplicando flux con jeringa](img/soldadura/Imagen24.jpg){ width="400" }
*Figura 5.4.1: Aplicación de flux con la jeringa sobre los pads de la barra de sensores, junto a un sensor QRE1113 ya colocado en U16.*

<br><br>

### 5.5. Paso 5: Estañar un Pad y Fijar el Componente

1.  **Estañar la punta y un pad:** Pongo un poco de estaño en la punta del cautín y lo aplico sobre **uno solo** de los pads de la huella.
2.  **Posicionar:** Con la **mano izquierda** tomo el componente con las pinzas y lo coloco alineado con sus pads (revisando la orientación). Con la **mano derecha** sostengo el cautín.
3.  **Fijar un lado:** Toco con el cautín el pad estañado y la terminal del componente al mismo tiempo. El estaño se funde y el componente queda fijo de ese lado. Retiro el cautín sin mover las pinzas hasta que el estaño solidifique.
4.  **Comprobar:** Con las pinzas reviso suavemente que el componente haya quedado firme.

!!! tip "Calma y paciencia"
    Hay que estar tranquilo, no temblar y tener paciencia ante todo. **Evitar calentar de más el pad o el componente:** si se calienta demasiado tiempo, el pad de cobre se puede **levantar** de la placa o el componente se puede **dañar**. Si algo no sale, es mejor retirar el cautín, dejar enfriar unos segundos y volver a intentar.

!!! example "Error real: pad levantado por exceso de calor"
    En una de mis placas mantuve el cautín demasiado tiempo sobre un pad de la huella U5 (el ESC de la turbina) y **el pad se despegó** de la placa. El pad de cobre está pegado a la fibra de vidrio con un adhesivo que se debilita con el calor; si se calienta de más o se hace palanca con la punta, el cobre se levanta y puede romper la pista que lo conecta.

    Cuando esto pasa, la reparación es complicada: hay que raspar la máscara de la pista más cercana y unirla con un pequeño puente de alambre, o reemplazar la placa. Por eso es mejor aplicar calor en intervalos cortos y usar suficiente flux para que el estaño fluya rápido.

    ![Pad levantado por exceso de calor](img/soldadura/Imagen37.jpg){ width="300" }

    *Figura 5.5.1: Pad de la huella U5 dañado por exceso de calor. Se compara con el pad de al lado, que quedó en buen estado.*

### 5.6. Paso 6: Soldar el Otro Lado y Corregir

1.  **Corregir la posición:** Si el componente quedó chueco, se vuelve a calentar el pad ya soldado y, manteniendo el cautín, se mueve **delicadamente** con las pinzas hasta que quede alineado.
2.  **Soldar el otro lado:** Una vez alineado, se sueldan las terminales restantes, tocando con el cautín el pad y la terminal y añadiendo un poco de estaño.
3.  **Revisar:** Verificar que no haya puentes entre pines; si los hay, se retiran con la malla desoldadora y un poco de flux.

### 5.7. Paso 7: Limpiar

Con todas las terminales soldadas, aplico **alcohol isopropílico** sobre la zona, tallo con el **cepillo o la brocha** para disolver los residuos de flux, limpio con un **paño** y dejo secar. ¡Listo, el componente queda soldado!

### 5.8. Consejos Adicionales

*   **Soldar de los componentes más bajos a los más altos:** Primero resistencias, capacitores y circuitos integrados; al final conectores, tiras de pines y capacitores electrolíticos. Así los componentes altos no estorban.
*   **Integrados con muchos pines (como el multiplexor 74HC4067):** Se fijan primero **dos pines en esquinas opuestas** para que quede alineado; después se sueldan los demás. Si se forman puentes, se agrega flux y se retiran con la malla desoldadora.
*   **Componentes con pad térmico debajo (como el BTN9960LV):** El pad central no se alcanza con el cautín, por lo que es mejor usar **pasta de estaño y la pistola de calor**: se unta la pasta en los pads, se coloca el componente y se calienta con aire de forma pareja hasta que la pasta se funda.
*   **Revisar con lupa o con la cámara del celular:** Las uniones SMD son tan pequeñas que a simple vista es difícil detectar puentes o uniones frías.
*   **Probar continuidad con el multímetro antes de energizar:** Verificar que no haya corto entre VCC y GND. Esto evita dañar componentes al conectar la batería por primera vez.

<br><br>

---

## 6. Videos de Demostración

En los siguientes videos se muestra el proceso de soldadura aplicando el protocolo anterior. En el primero se explica el protocolo paso a paso, y en los demás se aplica en la práctica soldando los sensores QRE1113 y las resistencias 0402 de la barra de sensores.

### 6.1. Explicación del Protocolo: Soldando un Capacitor Electrolítico

En este video explico con palabras cada paso del protocolo mientras sueldo un capacitor electrolítico en el módulo principal.

<div style="position:relative;padding-bottom:177.78%;height:0;overflow:hidden;max-width:360px;">
<iframe src="https://www.youtube.com/embed/WakzYnV31ps" title="Explicación del protocolo de soldadura" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<br>

### 6.2. Demostración 1: Sensores QRE1113 en la Barra de Sensores

En este video se sueldan los sensores QRE1113 de la barra. Se muestra:

*   El **chaflán** del encapsulado que indica el pin 1 y la **marca en la PCB** (bolita blanca) que indica de qué lado debe quedar.
*   Cómo **estañar la punta** del cautín y la **temperatura adecuada** para soldar.
*   Cómo **aplicar el flux** con la jeringa.
*   Cómo **limpiar** la zona después de soldar.

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:800px;">
<iframe src="https://www.youtube.com/embed/Ms96rZHcziI" title="Demostración de soldadura 1" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<br>

### 6.3. Demostración 2: Resistencias 0402 en la Barra de Sensores

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:800px;">
<iframe src="https://www.youtube.com/embed/VPBE4bHYbAw" title="Demostración de soldadura 2" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<br>

### 6.4. Demostración 3: Resistencias 0402 en la Barra de Sensores

<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden;max-width:800px;">
<iframe src="https://www.youtube.com/embed/_inb8aToVH4" title="Demostración de soldadura 3" style="position:absolute;top:0;left:0;width:100%;height:100%;" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
</div>

<br>
