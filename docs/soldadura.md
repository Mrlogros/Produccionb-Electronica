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
