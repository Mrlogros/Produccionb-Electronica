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

### 1.3. Tapete para Soldar y Orden

Si es posible, conviene adquirir un **tapete de silicón para soldar** ([link del tapete](https://es.aliexpress.com/item/1005011859450083.html)). Sus ventajas son:

*   **Resiste el calor:** Protege la mesa de quemaduras del cautín, de gotas de estaño y de la pistola de calor.
*   **Mantiene el orden:** Tiene compartimentos y divisiones para acomodar tornillos, componentes y herramientas, así no se mezclan ni se pierden.
*   **Zonas magnéticas:** Algunos tapetes tienen partes magnéticas que evitan que los componentes pequeños (como resistencias SMD o tornillos) rueden y se pierdan.

Mantener el área ordenada es tan importante como la técnica: los componentes SMD de nuestras placas son tan pequeños que un componente perdido puede detener todo el armado.

![Tapete de silicón para soldar](img/soldadura/Imagen2.jpg){ width="450" }
*Figura 1.3: Tapete de silicón con compartimentos para organizar herramientas y componentes.*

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
