// materiales.js — datos de cada SEMANA.

const MATERIALES_BASE = {
  1: [
    {
      titulo: 'Semana 1',
      subtitulo: 'Introducción a las bases de datos',
      descripcion: 'Conceptos básicos: qué es una base de datos, qué es un SGBD y por qué son importantes.',
      temas: ['Definición de BD', 'Sistemas Gestores de BD (SGBD)', 'Ventajas y funciones'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Arquitectura Centralizada',        ruta: 'assets/pdfs/arquitectura_centralizada.pdf' },
            { nombre: 'Arquitectura Cliente',             ruta: 'assets/pdfs/arquitectura_cliente.pdf' },
            { nombre: 'Arquitectura Distribuida',         ruta: 'assets/pdfs/arquitectura_distribuida.pdf' },
            { nombre: 'Arquitectura Nube Multitenencia',  ruta: 'assets/pdfs/arquitectura_nube_multitenencia.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Arquitecturas BD',              ruta: 'assets/pdfs/arquitecturas_bd.pdf' },
            { nombre: 'Características BD',            ruta: 'assets/pdfs/caracteristicas_bd.pdf' },
            { nombre: 'Características DBMS',          ruta: 'assets/pdfs/caracteristicas_dbms.pdf' },
            { nombre: 'Desarrollo Tecnología BD',      ruta: 'assets/pdfs/desarrollo_tecnologia_bd_mercado.pdf' },
            { nombre: 'Impactos Organizacionales BD',  ruta: 'assets/pdfs/impactos_organizacionales_bd.pdf' }
          ]
        }
      ]
    },
    {
      titulo: 'Semana 2',
      subtitulo: 'Tipos y arquitecturas de BD',
      descripcion: 'Clasificación de los SGBD y los distintos modelos de arquitectura.',
      temas: ['Tipos de SGBD', 'Arquitectura centralizada', 'Cliente-Servidor', 'Distribuida', 'Nube'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Manual SQL Server', ruta: 'assets/pdfs/manual-sql-server.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Cap 1: Disposiciones Generales', ruta: 'assets/html/cap1_disposiciones_generales.html' },
            { nombre: 'Cap 2: Condición de Egresado',   ruta: 'assets/html/cap2_condicion_de_egresado.html' },
            { nombre: 'Cap 3: Grado de Bachiller',      ruta: 'assets/html/cap3_grado_de_bachiller.html' },
            { nombre: 'Cap 4: Título Profesional',      ruta: 'assets/html/cap4_titulo_profesional.html' },
            { nombre: 'Cap 5: Plan y Desarrollo Tesis', ruta: 'assets/html/cap5_plan_y_desarrollo_de_tesis.html' },
            { nombre: 'Cap 6: Trabajo Suficiencia',     ruta: 'assets/html/cap6_trabajo_suficiencia_profesional.html' },
            { nombre: 'Cap 7: Del Asesor',              ruta: 'assets/html/cap7_del_asesor.html' }
          ]
        },
        {
          nombre: 'Actividad 3',
          archivos: [
            { nombre: 'Motor: MongoDB',         ruta: 'assets/pdfs/mongo-db.pdf' },
            { nombre: 'Motor: MySQL',           ruta: 'assets/pdfs/my-sql.pdf' },
            { nombre: 'Motor: Oracle Database', ruta: 'assets/pdfs/oracle-data-base.pdf' },
            { nombre: 'Motor: PostgreSQL',      ruta: 'assets/pdfs/postgre-sql.pdf' },
            { nombre: 'Motor: SQL Server',      ruta: 'assets/pdfs/sql-server.pdf' }
          ]
        }
      ]
    },
    {
      titulo: 'Semana 3',
      subtitulo: 'Características, impacto y motores de BD',
      descripcion: 'Características de las BD y los DBMS, impacto organizacional y motores del mercado.',
      temas: ['Características de BD', 'Impacto organizacional', 'Motores'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Arquitectura de Base de Datos', ruta: 'assets/pdfs/arquitectura-de-base-de-datos.pdf' },
            { nombre: 'Funciones Principales de SGBD', ruta: 'assets/pdfs/funciones-principales-de-sgbd.pdf' },
            { nombre: 'Introducción a los SGBD',       ruta: 'assets/pdfs/introduccion-a-los-sgbd.pdf' },
            { nombre: 'Tipos de SGBD',                 ruta: 'assets/pdfs/tipos-de-sgbd.pdf' },
            { nombre: 'Ventajas de SGBD',              ruta: 'assets/pdfs/ventajas-de-sgbd.pdf' },
            { nombre: 'Referencias',                   ruta: 'assets/pdfs/referencias.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Ejercicio: Cadena Editorial', ruta: 'assets/sql/cadenaeditorial.sql' },
            { nombre: 'Ejercicio: Empresa Material', ruta: 'assets/sql/empresamaterialinformatico.sql' },
            { nombre: 'Ejercicio: Grados y Títulos', ruta: 'assets/sql/gradostitulos_corregido.sql' }
          ]
        }
      ]
    },
    {
      titulo: 'Semana 4',
      subtitulo: 'Manual práctico y proyecto',
      descripcion: 'Manual de SQL Server, ejercicios prácticos SQL y capítulos del proyecto/tesis.',
      temas: ['Manual de SQL Server', 'Ejercicios SQL', 'Capítulos del proyecto'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Cadena Editorial (SQL)', ruta: 'assets/sql/cadena_editorial.sql' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Cadena Editorial - Preguntas', ruta: 'assets/pdfs/cadena_editorial_preguntas.pdf' }
          ]
        },
        {
          nombre: 'Actividad 3',
          archivos: [
            { nombre: 'Pregunta 1',  ruta: 'assets/img/pregunta_1.png' },
            { nombre: 'Pregunta 2',  ruta: 'assets/img/pregunta_2.png' },
            { nombre: 'Pregunta 3',  ruta: 'assets/img/pregunta_3.png' },
            { nombre: 'Pregunta 4',  ruta: 'assets/img/pregunta_4.png' },
            { nombre: 'Pregunta 5',  ruta: 'assets/img/pregunta_5.png' },
            { nombre: 'Pregunta 6',  ruta: 'assets/img/pregunta_6.png' },
            { nombre: 'Pregunta 7',  ruta: 'assets/img/pregunta_7.png' },
            { nombre: 'Pregunta 8',  ruta: 'assets/img/pregunta_8.png' },
            { nombre: 'Pregunta 9',  ruta: 'assets/img/pregunta_9.png' },
            { nombre: 'Pregunta 10', ruta: 'assets/img/pregunta_10.png' },
            { nombre: 'Pregunta 11', ruta: 'assets/img/pregunta_11.png' },
            { nombre: 'Pregunta 12', ruta: 'assets/img/pregunta_12.png' },
            { nombre: 'Pregunta 13', ruta: 'assets/img/pregunta_13.png' },
            { nombre: 'Pregunta 14', ruta: 'assets/img/pregunta_14.png' },
            { nombre: 'Pregunta 15', ruta: 'assets/img/pregunta_15.png' },
            { nombre: 'Pregunta 16', ruta: 'assets/img/pregunta_16.png' },
            { nombre: 'Pregunta 17', ruta: 'assets/img/pregunta_17.png' },
            { nombre: 'Pregunta 18', ruta: 'assets/img/pregunta_18.png' },
            { nombre: 'Pregunta 19', ruta: 'assets/img/pregunta_19.png' },
            { nombre: 'Pregunta 20', ruta: 'assets/img/pregunta_20.png' }
          ]
        }
      ]
    }
  ],
  2: [
    {
      titulo: 'Semana 5',
      subtitulo: 'Administración en Azure',
      descripcion: 'Gestión de bases de datos en la nube con Microsoft Azure.',
      temas: ['Creación de cuenta Azure', 'Azure SQL Database', 'Conexión SSMS'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Manual: Creación de cuenta en Azure', ruta: 'assets/pdfs/manual_creacion_cuenta_azure.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Manual: Creación de BD Grados y Títulos', ruta: 'assets/pdfs/manual_creacion_bd_grados_titulos.pdf' }
          ]
        },
        {
          nombre: 'Actividad 3',
          archivos: [
            { nombre: 'Código SQL: Grados y Títulos', ruta: 'assets/sql/codigo_grados_titulos.sql' },
            { nombre: 'Creación de Tablas en Azure', ruta: 'assets/pdfs/creacion_tablas_azure.pdf' }
          ]
        },
        {
          nombre: 'Actividad 4',
          archivos: [
            { nombre: 'Manual: Entrar a Azure desde SSMS', ruta: 'assets/pdfs/manual_entre_azure_ssms.pdf' }
          ]
        }
      ]
    },
    {
      titulo: 'Semana 6',
      subtitulo: 'Dependencias funcionales',
      descripcion: 'Portafolio de ejercicios, scripts y desarrollo de infografías.',
      temas: ['Dependencias funcionales', 'Ejercicios prácticos', 'Infografías'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Portafolio de Ejercicios', ruta: 'assets/pdfs/portafolio_ejercicios.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Script de Ejecución y Resultado', ruta: 'assets/pdfs/script_ejecucion_resultado.pdf' }
          ]
        },
        {
          nombre: 'Actividad 3',
          archivos: [
            { nombre: 'Infografía 01', ruta: 'assets/img/infografia_01.png' },
            { nombre: 'Infografía 02', ruta: 'assets/img/infografia_02.png' },
            { nombre: 'Infografía 03', ruta: 'assets/img/infografia_03.png' },
            { nombre: 'Infografía 04', ruta: 'assets/img/infografia_04.png' },
            { nombre: 'Infografía 05', ruta: 'assets/img/infografia_05.png' },
            { nombre: 'Infografía 06', ruta: 'assets/img/infografia_06.png' },
            { nombre: 'Infografía 07', ruta: 'assets/img/infografia_07.png' },
            { nombre: 'Infografía 08', ruta: 'assets/img/infografia_08.png' },
            { nombre: 'Infografía 09', ruta: 'assets/img/infografia_09.png' },
            { nombre: 'Infografía 10', ruta: 'assets/img/infografia_10.png' }
          ]
        }
      ]
    },
    {
      titulo: 'Semana 7',
      subtitulo: 'Primera Forma Normal (1FN)',
      descripcion: 'Informe de laboratorio y desarrollo de infografías.',
      temas: ['Informe', 'Infografías', 'Casos prácticos'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Informe de Laboratorio', ruta: 'assets/pdfs/informe_laboratorio.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Infografía 1', ruta: 'assets/img/infografia_1.png' },
            { nombre: 'Infografía 2', ruta: 'assets/img/infografia_2.png' },
            { nombre: 'Infografía 3', ruta: 'assets/img/infografia_3.png' },
            { nombre: 'Infografía 4', ruta: 'assets/img/infografia_4.png' }
          ]
        }
      ]
    },
    {
      titulo: 'Semana 8',
      subtitulo: 'Tercera Forma Normal (3FN)',
      descripcion: 'Esquemas, índices en Azure SQL y desarrollo de infografías.',
      temas: ['Esquemas SQL', 'Índices', 'Infografías'],
      actividades: [
        {
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'Esquemas e Índices en Azure SQL', ruta: 'assets/pdfs/esquemas_indices_azure_sql.pdf' }
          ]
        },
        {
          nombre: 'Actividad 2',
          archivos: [
            { nombre: 'Infografía 01', ruta: 'assets/img/infografia01.png' },
            { nombre: 'Infografía 02', ruta: 'assets/img/infografia02.png' },
            { nombre: 'Infografía 03', ruta: 'assets/img/infografia03.png' },
            { nombre: 'Infografía 04', ruta: 'assets/img/infografia04.png' },
            { nombre: 'Infografía 05', ruta: 'assets/img/infografia05.png' },
            { nombre: 'Infografía 06', ruta: 'assets/img/infografia06.png' },
            { nombre: 'Infografía 07', ruta: 'assets/img/infografia07.png' }
          ]
        }
      ]
    }
  ],
  3: [
    {
      titulo: 'Semana 9',
      subtitulo: 'Subconsultas',
      descripcion: 'Consultas anidadas.',
      temas: ['Subconsultas'],
      actividades: [
        { 
          nombre: 'Actividad 1', 
          archivos: [
        { nombre: 'Modulo1', ruta: 'assets/pdfs/modulo1.pdf' },
        { nombre: 'Modulo2', ruta: 'assets/pdfs/modulo2.pdf' },
        { nombre: 'Modulo3', ruta: 'assets/pdfs/modulo3.pdf' }

      ] 
    }
  ]
    },
    {
      titulo: 'Semana 10',
      subtitulo: 'JOIN avanzados',
      descripcion: 'Múltiples tablas.',
      temas: ['JOIN'],
      actividades: [
        { 
          nombre: 'Actividad 1', 
          archivos: [
            { nombre: 'Modulo 1', ruta: 'assets/pdfs/modulo_1.pdf' },
            { nombre: 'Modulo 2', ruta: 'assets/pdfs/modulo_2.pdf' },
            { nombre: 'Modulo 3', ruta: 'assets/pdfs/modulo_3.pdf' },
            { nombre: 'Modulo 4', ruta: 'assets/pdfs/modulo_4.pdf' }
          ] 
        }
      ]
    },
    {
      titulo: 'Semana 11',
      subtitulo: 'Funciones agregadas',
      descripcion: 'COUNT, SUM.',
      temas: ['Agregadas'],
      actividades: [
        { 
          nombre: 'Actividad 1', 
          archivos: [
                        { nombre: 'Leccion 1', ruta: 'assets/pdfs/leccion_1.pdf' },
            { nombre: 'Leccion 2', ruta: 'assets/pdfs/leccion_2.pdf' },
            { nombre: 'Leccion 3', ruta: 'assets/pdfs/leccion_3.pdf' },
            { nombre: 'Leccion 4', ruta: 'assets/pdfs/leccion_4.pdf' }
          ] 
        }
      ]
    },
    {
      titulo: 'Semana 12',
      subtitulo: 'Vistas e índices',
      descripcion: 'Optimización.',
      temas: ['Vistas'],
      actividades: [
        { 
          nombre: 'Actividad 1', 
          archivos: [
            { nombre: 'Leccion1', ruta: 'assets/pdfs/leccion1.pdf' },
            { nombre: 'Leccion2', ruta: 'assets/pdfs/leccion2.pdf' },
            { nombre: 'Leccion3', ruta: 'assets/pdfs/leccion3.pdf' },
            { nombre: 'Proyecto 1', ruta: 'assets/pdfs/proyecto_1.pdf'},
            { nombre: 'Proyecto 2', ruta: 'assets/pdfs/proyecto_2.pdf' },
            { nombre: 'Proyecto 3', ruta: 'assets/pdfs/proyecto_3.pdf' },
            { nombre: 'Proyecto 4', ruta: 'assets/pdfs/proyecto_4.pdf' }

      
          ] 
        }
      ]
    }
  ],
  4: [
    {
      titulo: 'Semana 13',
      subtitulo: 'Propiedades ACID',
      descripcion: 'Atomicidad.',
      temas: ['ACID'],
      actividades: [
        { 
          nombre: 'Actividad 1',
          archivos: [
            { nombre: 'TEMA 1: MONITOREO Y DIAGNOSTICO DE CONSULTAS EN SQL SERVER', ruta: 'assets/pdfs/monitoreo_diagnostico.pdf' },
            { nombre: 'TEMA 2: ESTADISTICAS E INDICES', ruta: 'assets/pdfs/estadisticas_indices.pdf' },
            { nombre: 'TEMA 3: TRANSACCIONES Y BLOQUEOS ', ruta: 'assets/pdfs/transacciones_bloqueos.pdf' },
            { nombre: 'TEMA 4: ANALISIS DE PLANES DE EJECUCION', ruta: 'assets/pdfs/analisis_de_planes_de_ejecucion.pdf' },
            { nombre: 'TEMA 5: OPTIMIZACION DE CONSULTAS T-SQL', ruta: 'assets/pdfs/optimizacion_de_consultas.pdf' },
            { nombre: 'TEMA 6: CONTROL DE RECURSOS CON RESOURCE GOVERNOR ', ruta: 'assets/pdfs/control_de_recursos_con_Resource_Governor.pdf' }
          ] 
        }
      ]
    },
    {
      titulo: 'Semana 14',
      subtitulo: 'Control de concurrencia',
      descripcion: 'Bloqueos.',
      temas: ['Concurrencia'],
      actividades: [
        { 
          nombre: 'Actividad 1',
           archivos: [
            { nombre: 'INFORME', ruta: 'assets/pdfs/Informe_Profesional_Leccion_1.1_Tuning.pdf' },
            { nombre: 'INFORME', ruta: 'assets/pdfs/Informe_Profesional_Leccion_1.2_Procesamiento_SQL.pdf' },
            { nombre: 'INFORME', ruta: 'assets/pdfs/Informe_Profesional_Leccion_1.3_Rendimiento_SQL.pdf' },
            { nombre: 'SINTESIS', ruta: 'assets/pdfs/Sintesis_Profesional_Infografia_Leccion_1.1_Illidan.pdf' },
            { nombre: 'SINTESIS', ruta: 'assets/pdfs/Sintesis_Profesional_Infografia_Leccion_1.2_Frostmourne.pdf' },
            { nombre: 'SINTESIS', ruta: 'assets/pdfs/Sintesis_Profesional_Infografia_Leccion_1.3_Azzinoth.pdf' }
          ] 
        }
      ]
    },
    {
      titulo: 'Semana 15',
      subtitulo: 'Procedimientos',
      descripcion: 'Funciones.',
      temas: ['SP'],
      actividades: [{ nombre: 'Actividad 1', archivos: [{ nombre: 'Teoría', ruta: 'assets/pdfs/u4-s3-teoria.pdf' }] }]
    },
    {
      titulo: 'Semana 16',
      subtitulo: 'Triggers',
      descripcion: 'Automatización.',
      temas: ['Triggers'],
      actividades: [
        { 
          nombre: 'Actividad 1',
           archivos: [
            { nombre: 'TEMA 1', ruta: 'assets/pdfs/Tema_01_Fundamentos_de_bases_de_datos_NoSQL_y_MongoDB.pdf' },
            { nombre: 'TEMA 2', ruta: 'assets/pdfs/Tema_02_Modelado_de_documentos_JSON_y_BSON.pdf' },
            { nombre: 'TEMA 3', ruta: 'assets/pdfs/Tema_03_Operaciones_CRUD_en_MongoDB.pdf' },
            { nombre: 'TEMA 4', ruta: 'assets/pdfs/Tema_04_Consultas_filtros_y_operadores.pdf' },
            { nombre: 'TEMA 5', ruta: 'assets/pdfs/Tema_05_Diseno_de_esquemas_de_datos.pdf' },
            { nombre: 'TEMA 6', ruta: 'assets/pdfs/Tema_06_Indices_y_optimizacion_de_consultas.pdf' },
            { nombre: 'TEMA 7', ruta: 'assets/pdfs/Tema_07_Fundamentos_de_agregacion_en_MongoDB.pdf' },
            { nombre: 'TEMA 8', ruta: 'assets/pdfs/Tema_08_Agregaciones_avanzadas_y_verificacion_de_resultados.pdf' },
            { nombre: 'TEMA 9', ruta: 'assets/pdfs/Tema_09_Fundamentos_de_integracion_Backend_y_MongoDB.pdf' },
            { nombre: 'TEMA 10', ruta: 'assets/pdfs/Tema_10_Desarrollo_de_servicios_web_y_operaciones_CRUD.pdf' },
            
            { nombre: 'INFOGRAFIA 1_1', ruta: 'assets/pdfs/Infografia_1_1_Fundamentos_del_monitoreo_y_SQL_Server_Profil.pdf' },
            { nombre: 'INFOGRAFIA 1_2', ruta: 'assets/pdfs/Infografia_1_2_Extended_Events_y_diagnostico_de_consultas.pdf' },
            { nombre: 'INFOGRAFIA 2_1', ruta: 'assets/pdfs/Infografia_2_1_Fundamentos_de_estadisticas_y_creacion_de_ind.pdf' },
            { nombre: 'INFOGRAFIA 2_2', ruta: 'assets/pdfs/Infografia_2_2_Fragmentacion_y_mantenimiento_de_indices.pdf' },
            { nombre: 'INFOGRAFIA 3_1', ruta: 'assets/pdfs/Infografia_3_1_Transacciones_y_propiedades_ACID.pdf' },
            { nombre: 'INFOGRAFIA 3_2', ruta: 'assets/pdfs/Infografia_3_2_Bloqueos_concurrencia_y_diagnostico_de_sesion.pdf' },
            { nombre: 'INFOGRAFIA 4_1', ruta: 'assets/pdfs/Infografia_4_1_Plan_de_ejecucion_estimado_y_real.pdf' },
            { nombre: 'INFOGRAFIA 5_1', ruta: 'assets/pdfs/Infografia_5_1_Tecnicas_de_optimizacion_de_consultas.pdf' },
            { nombre: 'INFOGRAFIA 6_1', ruta: 'assets/pdfs/Infografia_6_1_Fundamentos_de_Resource_Governor.pdf' }

            
          ] 
        }
      ]
    }
  ]
};