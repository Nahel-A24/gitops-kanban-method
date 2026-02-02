# Reglas de Negocio - Kanban CI/CD

### Reglas de Negocio (Business Rules - BR)

• **BR-01 (WIP Limit)**: El sistema debe restringir el límite de trabajo en curso (Work in Progress) a un máximo de dos (2) tareas simultáneas en los estados "En Proceso" o "Sprint".

• **BR-02 (Criterio de Salida/Producción)**: Ninguna tarea podrá ser promovida al entorno de producción son validación satisfactoria de la totalidad de las pruebas definidas en el TDD (Test Driven Development).

• **BR-03 (Metodología)**: El flujo de gestión de estados debe adherirse estrictamente a los principios de la metodología kanban.

• **BR-04 (Modelo de Acceso)**: La app está definida como una herramienta de uso estrictamente personal y privado, prohibiéndose el acceso multiusuairo o público.

### Requerimientos Funcionales (Functional Requirements - FR):

• **FR-01 (Gestión de Cronómetro)**: El sistema debe permitir la configuración, inicio, pausa y reinicio de un temporizador asociado a las sesiones de trabajo (por defecto 120 minutos o 2 h).

• **FR-02**: El sistema debe permitir desde la interfaz gráfica de la app, la vinculación con repositorios de GitHub, facilitando la visualización del historial de cambios y la ejecución de commits mediante operaciones push.

• **FR-03 (Orquestación de Despliegue)**: El sistema debe proveer una interfaz para configurar webhooks destinados a plataformas de despliegue automatizado.

• **FR-04 (Interfaz Interactiva)**: El tablero debe permitir la actualización de estados de tareas mediante la interacción de "arrastrar y soltar" (Drag & Drop).

### Restricciones Técnicas (Technical Constraints - TC)

• **TC-01 (Stack Tecnológico)**: El desarrollo debe realizarse exclusivamente en JavaScript puro (Vanilla JS), sin el uso de frameworks de terceros.

• **TC-02 (Arquitectura de Persistencia)**: La app debe implementar una arquitectura de persistencia híbrida, permitiendo la conmutación entre almacenamiento en caché local (para operaciones offline) y el modelo GitOps.

### Requerimientos No Funcionales y Seguridad (NRF):

• **RNF-01 (Integridad de Datos)**: Todas las entradas de datos deben cumplir con estándares de sanitización para prevenir vulnerabilidades comunes.

• **RNF-02 (Visibilidad de Estado)**: La UI debe proporcionar indicadores visuales en tiempo real sobre el estado del hosting y el modo de persistencia activo.